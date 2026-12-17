import { type Result } from "@ubccpsc/210-toolkit";

/** How full a tub is, as tubLevel reports it. */
export type TubLevel = "empty" | "low" | "ok" | "full";

/**
 * Describes how full a tub of ice cream is, as a word staff can read at a glance.
 *
 * A full tub holds 80 scoops. The level is "empty" with no scoops left, "low" below 10 scoops,
 * "ok" below 80 scoops, and "full" at 80 scoops.
 *
 * @param {number} scoopsLeft how many scoops are left in the tub, from 0 to 80.
 * @returns {TubLevel} "empty", "low", "ok", or "full".
 */
export function tubLevel(scoopsLeft: number): TubLevel {
	if (scoopsLeft === 0) {
		return "empty";
	} else if (scoopsLeft < 10) {
		return "low";
	} else if (scoopsLeft < 80) {
		return "ok";
	} else {
		return "full";
	}
}

/**
 * Computes how many full tubs it takes to serve a number of scoops.
 *
 * A tub holds 80 scoops, so 80 scoops need 1 tub and 81 scoops need 2.
 *
 * @param {number} scoops how many scoops to serve, a whole number of at least 0.
 * @returns {number} the fewest full tubs that hold that many scoops.
 */
export function tubsNeeded(scoops: number): number {
	if (scoops % 80 === 0) {
		return scoops / 80;
	} else {
		return (scoops - (scoops % 80)) / 80 + 1;
	}
}

// TODO: write the contract for serveFromTub, including when it returns ok: false.
export function serveFromTub(scoopsLeft: number, scoopsOrdered: number): Result<number, string> {
	return { ok: true, value: -1 }; // stub
}
