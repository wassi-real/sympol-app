import { STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET } from '$app/env/private';
import Stripe from 'stripe';

/** Why live checkout cannot start, or null when the live key and webhook are set. */
export function billingBlocker(): string | null {
	const secret = STRIPE_SECRET_KEY?.trim() ?? '';
	const webhook = STRIPE_WEBHOOK_SECRET?.trim() ?? '';
	if (!secret) return 'Add STRIPE_SECRET_KEY. Premium checkout uses a live secret key (sk_live_…).';
	if (!secret.startsWith('sk_live_')) {
		return 'STRIPE_SECRET_KEY must be a live key (sk_live_…). Test keys are not used for premium checkout.';
	}
	if (!webhook) {
		return 'Add STRIPE_WEBHOOK_SECRET from the live webhook endpoint pointed at /api/stripe/webhook.';
	}
	return null;
}

export function stripeClient(): Stripe | null {
	const secret = STRIPE_SECRET_KEY?.trim() ?? '';
	if (!secret.startsWith('sk_live_')) return null;
	return new Stripe(secret);
}

export function webhookSecret(): string | null {
	return STRIPE_WEBHOOK_SECRET ?? null;
}

/** Stripe moved the period end onto the subscription item. Either place is accepted. */
export function periodEnd(subscription: Stripe.Subscription): string | null {
	const item = subscription.items?.data?.[0] as { current_period_end?: number } | undefined;
	const unix =
		item?.current_period_end ??
		(subscription as { current_period_end?: number }).current_period_end;
	return typeof unix === 'number' ? new Date(unix * 1000).toISOString() : null;
}
