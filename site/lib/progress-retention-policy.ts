export const DAY = 86400000;
export type RetentionSubscriber = {
  subscription_status: string; trial_ends_at: string | null; current_period_ends_at: string | null;
  stripe_subscription_id: string | null;
};
type RetentionRecord = { inactive_since: string; delete_after: string; notice_sent_at: string | null; final_notice_sent_at: string | null; purged_at: string | null };
export function inactiveSince(s: RetentionSubscriber, now = Date.now()): string | null {
  if (!["expired", "canceled"].includes(s.subscription_status)) return null;
  const anchor = s.current_period_ends_at ?? (s.subscription_status === "expired" && !s.stripe_subscription_id ? s.trial_ends_at : null);
  const ms = Date.parse(anchor ?? "");
  return Number.isFinite(ms) && ms <= now ? new Date(ms).toISOString() : null;
}
export function retentionAction(s: RetentionSubscriber, record: RetentionRecord | null, now = Date.now()):
 { kind: "none" } | { kind: "create"; inactiveSince: string; deleteAfter: string } |
 { kind: "warn" | "final"; deleteAfter: string } | { kind: "purge" } {
  const anchor = inactiveSince(s, now);
  if (!anchor) return { kind: "none" };
  if (!record || Date.parse(record.inactive_since) !== Date.parse(anchor)) {
    return { kind: "create", inactiveSince: anchor, deleteAfter: new Date(Date.parse(anchor) + 90*DAY).toISOString() };
  }
  if (record.purged_at) return { kind: "none" };
  const due = Date.parse(record.delete_after);
  if (!Number.isFinite(due)) return { kind: "none" };
  if (!record.notice_sent_at && now >= due - 7*DAY) {
    return { kind: "warn", deleteAfter: new Date(Math.max(due, now+7*DAY)).toISOString() };
  }
  if (record.notice_sent_at && !record.final_notice_sent_at && now >= due - DAY) {
    return { kind: "final", deleteAfter: new Date(Math.max(due, now+DAY, Date.parse(record.notice_sent_at)+7*DAY)).toISOString() };
  }
  if (record.notice_sent_at && record.final_notice_sent_at && now >= due
    && now >= Date.parse(record.notice_sent_at)+7*DAY && now >= Date.parse(record.final_notice_sent_at)+DAY) return { kind: "purge" };
  return { kind: "none" };
}
