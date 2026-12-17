import { type Result } from "@ubccpsc/210-toolkit";
import { pintPriceCents } from "../orders/orderLine";

/** The price of each pint after the third, in cents. */
const discountedPintCents: number = 700;

/** The most a family pack costs, in cents. */
const familyPackMaxCents: number = 6000;

/**
 * Computes the price of a family pack of pints.
 *
 * Each of the first 3 pints costs $9.00, and every pint after the third costs $7.00.
 * The total never exceeds $60.00.
 *
 * Precondition: pints is a whole number and pints >= 1.
 * Postcondition: the result is between 900 and 6000.
 *
 * @param {number} pints how many pints are in the pack.
 * @returns {number} the price of the pack in cents, between 900 and 6000.
 */
export function familyPackCents(pints: number): number {
	if (pints <= 3) {
		return pints * pintPriceCents;
	}
	const total: number = 3 * pintPriceCents + (pints - 3) * discountedPintCents;
	if (total > familyPackMaxCents) {
		return familyPackMaxCents;
	}
	return total;
}

// TODO: write the contract for onlineFamilyPackCents.
export function onlineFamilyPackCents(pints: number): Result<number, string> {
	return { ok: true, value: -1 }; // stub
}
