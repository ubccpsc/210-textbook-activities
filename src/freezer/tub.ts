import { type Result } from "@ubccpsc/210-toolkit";

/** How full a tub is, as tubLevel reports it. */
export type TubLevel = "empty" | "low" | "ok" | "full";

/**
 * Describes how full a tub of ice cream is, as a word staff can read at a glance.
 *
 * A full tub holds 80 scoops. The level is "empty" with no scoops left, "low" below 10 scoops,
 * "ok" below 80 scoops, and "full" at 80 scoops.
 *
 * Precondition: scoopsLeft is a whole number from 0 to 80.
 *
 * @param {number} scoopsLeft how many scoops are left in the tub.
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

/**
 * Serves scoops from a tub, if it has enough left.
 *
 * Running out is an erroneous outcome: a busy tub often has fewer scoops left than an order needs.
 *
 * Precondition: scoopsLeft is a whole number from 0 to 80, and scoopsOrdered is a whole number of
 * at least 1.
 * Postcondition: if scoopsOrdered <= scoopsLeft, returns ok: true with the scoops left after
 * serving; otherwise returns ok: false with an error saying how many scoops are left.
 *
 * @param {number} scoopsLeft how many scoops are in the tub before serving.
 * @param {number} scoopsOrdered how many scoops to serve.
 * @returns {Result<number, string>} the scoops left after serving, or an error if the tub has too few.
 */
export function serveFromTub(scoopsLeft: number, scoopsOrdered: number): Result<number, string> {
	if (scoopsOrdered > scoopsLeft) {
		return { ok: false, error: "only " + scoopsLeft + " scoops left" };
	}
	return { ok: true, value: scoopsLeft - scoopsOrdered };
}

/**
 * A tub of one flavour of ice cream in the freezer.
 *
 * A tub never changes: serving from it or restocking it gives a new tub.
 *
 * Invariant: the tub holds a whole number of scoops from 0 to 80.
 */
export type Tub = {
	/**
	 * Gives the flavour in the tub.
	 *
	 * @returns {string} the flavour.
	 */
	getFlavour(): string;
	/**
	 * Gives how many scoops are left in the tub.
	 *
	 * @returns {number} the scoops left, a whole number from 0 to 80.
	 */
	getScoops(): number;
	/**
	 * Describes how full the tub is, as tubLevel does.
	 *
	 * @returns {TubLevel} "empty", "low", "ok", or "full".
	 */
	getLevel(): TubLevel;
	/**
	 * Serves scoops from the tub.
	 *
	 * @param {number} scoopsOrdered how many scoops to serve.
	 * @returns {Result<Tub, string>} ok: true with a tub holding the scoops left after serving, or
	 * ok: false when scoopsOrdered is less than 1 or more than the scoops left.
	 */
	serve(scoopsOrdered: number): Result<Tub, string>;
	/**
	 * Adds scoops from a delivery to the tub.
	 *
	 * @param {number} scoopsAdded how many scoops to add.
	 * @returns {Result<Tub, string>} ok: true with a tub holding the added scoops, or ok: false when
	 * scoopsAdded is less than 1 or the scoops would not fit.
	 */
	restock(scoopsAdded: number): Result<Tub, string>;
};

/**
 * Creates a tub of ice cream.
 *
 * @param {string} flavour the flavour in the tub.
 * @param {number} scoops how many scoops are in the tub.
 * @returns {Result<Tub, string>} ok: true with a new tub, or ok: false when scoops is not a whole
 * number from 0 to 80.
 */
export function makeTub(flavour: string, scoops: number): Result<Tub, string> {
	if (scoops % 1 !== 0 || scoops < 0 || scoops > 80) {
		return { ok: false, error: "a tub holds a whole number of scoops from 0 to 80" };
	}

	// The operations below form a closure over flavour and scoops: they can use them
	// after makeTub returns, and no other code can reach them.
	return {
		ok: true,
		value: {
			getFlavour(): string {
				return flavour;
			},
			getScoops(): number {
				return scoops;
			},
			getLevel(): TubLevel {
				return tubLevel(scoops);
			},
			serve(scoopsOrdered: number): Result<Tub, string> {
				if (scoopsOrdered < 1) {
					return { ok: false, error: "serve at least 1 scoop" };
				}
				if (scoopsOrdered > scoops) {
					return { ok: false, error: "only " + scoops + " scoops left" };
				}
				return makeTub(flavour, scoops - scoopsOrdered);
			},
			restock(scoopsAdded: number): Result<Tub, string> {
				if (scoopsAdded < 1) {
					return { ok: false, error: "add at least 1 scoop" };
				}
				return makeTub(flavour, scoops + scoopsAdded);
			},
		},
	};
}
