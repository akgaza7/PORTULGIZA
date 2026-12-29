import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SubscriptionActions } from "@/components/subscription-actions";
export const dynamic = "force-dynamic";
export default async function SubscribePage() {
  const supabase = isSupabaseConfigured()?await createClient():null;
  const user = supabase?(await supabase.auth.getUser()).data.user:null;
  const subscriber = user&&supabase?(await supabase.from("subscribers").select("subscription_status,stripe_subscription_id").eq("user_id", user.id).maybeSingle()).data:null;
  const active = Boolean(subscriber?.stripe_subscription_id && ["active","past_due"].includes(subscriber.subscription_status));
  return <main className="page-shell py-6"><section className="card-surface mx-auto max-w-xl p-6 text-center sm:p-9">
    <h1 className="font-display text-3xl font-bold">{active?"YOUR SUBSCRIPTION":"SUBSCRIBE TO PORTULGIZA"}</h1>
    <p className="mt-4 text-3xl font-bold text-ink">£4.99 <span className="text-base font-normal">/ month</span></p>
    <p className="mt-4 text-base leading-relaxed">Keep learning. Pass Games and Study at each level to unlock the next. Cancel through Stripe at any time.</p>
    {user?<SubscriptionActions hasBillingProfile={active} hasSubscription={active}/>:<div className="mt-5 grid gap-3">
     <Link className="pg-start-action inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 font-bold" href="/sign-in?subscribe=1">LOG IN TO SUBSCRIBE</Link>
     <Link className="inline-flex min-h-12 items-center justify-center rounded-xl border border-ocean/30 px-5 py-3 font-bold" href="/sign-up?subscribe=1">CREATE AN ACCOUNT</Link>
     <p className="text-sm">Verify your email, then go to Stripe checkout. You will only be charged if you confirm payment.</p>
    </div>}
    <Link className="mt-4 inline-block text-sm font-bold underline" href="/">HOME</Link>
  </section></main>
}
