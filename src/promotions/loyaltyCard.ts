import { type Result } from "@ubccpsc/210-toolkit";

/** How many stamps fill a card and earn a free cone. */
const stampsForFreeCone: number = 10;

/**
 * A customer's loyalty card. Each cone bought earns a stamp, and a full card earns a free cone.
 *
 * Invariant: the card holds a whole number of stamps from 0 to 10.
 */
export type LoyaltyCard = {
	/**
	 * Adds a stamp for a cone bought.
	 *
	 * @returns {Result<LoyaltyCard, string>} ok: true with a card holding one more stamp, or ok: false
	 * when the card is full.
	 */
	stamp(): Result<LoyaltyCard, string>;
	/**
	 * Trades a full card for a free cone.
	 *
	 * @returns {Result<LoyaltyCard, string>} ok: true with an empty card, or ok: false when the card is
	 * not full.
	 */
	redeem(): Result<LoyaltyCard, string>;
	/**
	 * Gives how many stamps are on the card.
	 *
	 * @returns {number} the stamps, a whole number from 0 to 10.
	 */
	getStamps(): number;
};

/**
 * Creates a loyalty card.
 *
 * @param {number} stamps how many stamps are on the card.
 * @returns {Result<LoyaltyCard, string>} ok: true with a new card, or ok: false when stamps is not a
 * whole number from 0 to 10.
 */
export function makeLoyaltyCard(stamps: number): Result<LoyaltyCard, string> {
	if (stamps % 1 !== 0 || stamps < 0 || stamps > stampsForFreeCone) {
		return { ok: false, error: "a card holds a whole number of stamps from 0 to " + stampsForFreeCone };
	}

	// The operations below form a closure over stamps.
	return {
		ok: true,
		value: {
			stamp(): Result<LoyaltyCard, string> {
				return makeLoyaltyCard(stamps + 1);
			},
			redeem(): Result<LoyaltyCard, string> {
				if (stamps < stampsForFreeCone) {
					return { ok: false, error: "a free cone needs " + stampsForFreeCone + " stamps" };
				}
				return makeLoyaltyCard(0);
			},
			getStamps(): number {
				return stamps;
			},
		},
	};
}
