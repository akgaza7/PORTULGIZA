import type { AppProgress, SubscriptionStatus } from "@/lib/storage";
import { journeyLevelPassed, type HigherAccess } from "@/lib/progression-rules";

export type LearningAccess = {
  isPaidSubscriber: boolean;
  isTrialActive: boolean;
  startPassed: boolean;
  canAccessStart: boolean;
  canAccessSmooth: boolean;
  canAccessSturdy: boolean;
};

export function getLearningAccess(
  progress: AppProgress,
  subscriptionStatus: SubscriptionStatus,
  trialEndsAt: string | null,
  now = new Date(),
  higherAccess: HigherAccess = {smooth:false,sturdy:false},
  ownerAccess = false
): LearningAccess {
  const isPaidSubscriber = subscriptionStatus === "active";
  const isTrialActive = subscriptionStatus === "trialing"
    && Boolean(trialEndsAt)
    && Date.parse(trialEndsAt ?? "") > now.getTime();
  const startPassed = journeyLevelPassed(progress,"start");
  const canAccessStart = ownerAccess || isPaidSubscriber || isTrialActive;


  return {
    isPaidSubscriber,
    isTrialActive,
    startPassed,
    canAccessStart,
    canAccessSmooth: ownerAccess || (isPaidSubscriber && higherAccess.smooth),
    canAccessSturdy: ownerAccess || (isPaidSubscriber && higherAccess.sturdy)
  };
}
