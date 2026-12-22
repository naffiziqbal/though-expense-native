import type { User } from './types';

export function premiumPlansSubtitle(user: User | null | undefined): string {
  if (!user?.isPremium) return 'See what Premium adds';
  return user.subscription?.summaryLine ?? 'You have Premium';
}
