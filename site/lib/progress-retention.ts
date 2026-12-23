import { createAdminClient } from "@/lib/supabase/admin";
import { sendPortulgizaEmail } from "@/lib/trial-email";
import { retentionAction, type RetentionSubscriber } from "@/lib/progress-retention-policy";

type Subscriber = RetentionSubscriber & { user_id: string; email: string; full_name: string | null };
type Record = { inactive_since: string; delete_after: string; notice_sent_at: string | null; final_notice_sent_at: string | null; purged_at: string | null };
export async function processProgressRetention(now = new Date()) {
  // Explicitly disabled until the migration, test database and mail transport are verified.
  if (process.env.PORTULGIZA_RETENTION_ENABLED !== "true") return { enabled: false, notified: 0, purged: 0, errors: 0 };
  const admin = createAdminClient();
  let notified=0, purged=0, errors=0, offset=0;
  while (true) {
    const { data, error } = await admin.from("subscribers")
      .select("user_id,email,full_name,subscription_status,trial_ends_at,current_period_ends_at,stripe_subscription_id")
      .in("subscription_status", ["expired", "canceled"]).order("user_id").range(offset, offset+199);
    if (error) throw error;
    for (const subscriber of (data ?? []) as Subscriber[]) {
      try {
        const recordResult = await admin.from("progress_retention").select("inactive_since,delete_after,notice_sent_at,final_notice_sent_at,purged_at")
          .eq("user_id", subscriber.user_id).maybeSingle();
        if(recordResult.error) throw recordResult.error;
        let record = recordResult.data as Record | null;
        let action = retentionAction(subscriber,record,now.getTime());
        if (action.kind === "create") {
          record = {inactive_since: action.inactiveSince,delete_after: action.deleteAfter,notice_sent_at:null,final_notice_sent_at:null,purged_at:null};
          const { error: createError } = await admin.from("progress_retention").upsert({user_id:subscriber.user_id,...record}, {onConflict:"user_id"});
          if(createError) throw createError;
          action=retentionAction(subscriber,record,now.getTime());
        }
        if (action.kind === "warn" || action.kind === "final") {
          if (!record || !subscriber.email) throw new Error("Missing retention notice recipient");
          const when = new Intl.DateTimeFormat("en-GB",{dateStyle:"long",timeZone:"Europe/London"}).format(new Date(action.deleteAfter));
          const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://portulgiza.co.uk").replace(/\/$/,"");
          await sendPortulgizaEmail({
            to: subscriber.email, subject: "Your Portulgiza learning progress is due for deletion",
            heading: action.kind === "final" ? "Final reminder: keep your learning progress" : "Your learning progress is due for deletion",
            paragraphs: ["Hello "+(subscriber.full_name||"Learner")+",", "Your trial or subscription has ended. Your saved lesson and arcade progress is due to be deleted on "+when+". Subscribe before then to keep your progress. Your account and billing records are not deleted by this process."],
            actionLabel:"Continue learning",actionUrl:site+"/sign-in",
            idempotencyKey:"progress-"+subscriber.user_id+"-"+Date.parse(record.inactive_since)+"-"+action.kind
          });
          const field=action.kind==="warn"?"notice_sent_at":"final_notice_sent_at";
          const {error: updateError}=await admin.from("progress_retention").update({[field]:now.toISOString(),delete_after:action.deleteAfter})
            .eq("user_id",subscriber.user_id).eq("inactive_since",record.inactive_since).is(field,null);
          if(updateError)throw updateError;
          notified++;
        } else if(action.kind==="purge" && record && process.env.PORTULGIZA_PROGRESS_PURGE_ENABLED==="true") {
          const {data: removed,error: purgeError}=await admin.rpc("purge_portulgiza_progress",{p_user_id:subscriber.user_id,p_inactive_since:record.inactive_since});
          if(purgeError)throw purgeError;
          if(removed===true)purged++;
        }
      } catch (error) { errors++; console.error("Progress retention task failed",error instanceof Error?error.message:"database error"); }
    }
    if ((data?.length ?? 0)<200) break;
    offset+=200;
  }
  return {enabled:true,notified,purged,errors};
}
