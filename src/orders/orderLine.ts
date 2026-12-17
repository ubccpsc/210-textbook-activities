import { type Cone, conePriceCents, coneSurchargeCents } from "../prices";

/** The price of a take-home pint, in cents. */
export const pintPriceCents: number = 900;

/** A cone with one to three scoops. */
export type ConeLine = {
	/** Tells a cone line apart from the other kinds of line. */
	kind: "cone";
	/** How many scoops the cone holds: a whole number from 1 to 3. */
	scoops: number;
	/** The kind of cone. */
	cone: Cone;
};

/** A cup with one to three scoops. */
export type CupLine = {
	/** Tells a cup line apart from the other kinds of line. */
	kind: "cup";
	/** How many scoops the cup holds: a whole number from 1 to 3. */
	scoops: number;
};

/** A take-home pint of one flavour. */
export type PintLine = {
	/** Tells a pint line apart from the other kinds of line. */
	kind: "pint";
	/** The flavour in the pint. */
	flavour: string;
};

/** One line of an order: a cone, a cup, or a pint. */
export type OrderLine = ConeLine | CupLine | PintLine;

/**
 * Computes the price of one line of an order.
 *
 * A cone costs the price of its scoops plus its cone's surcharge, a cup costs the price of its
 * scoops, and a pint costs pintPriceCents.
 *
 * @param {OrderLine} line the line to price.
 * @returns {number} the price of the line in cents.
 */
export function linePriceCents(line: OrderLine): number {
	if (line.kind === "cone") {
		return conePriceCents(line.scoops) + coneSurchargeCents(line.cone);
	} else if (line.kind === "cup") {
		return conePriceCents(line.scoops);
	} else {
		return pintPriceCents;
	}
}
