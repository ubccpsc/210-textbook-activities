import { type Tub } from "./freezer/tub";

/**
 * Orders two pieces of text alphabetically.
 *
 * @param {string} a the first text.
 * @param {string} b the second text.
 * @returns {number} negative if a comes first, positive if b comes first, and zero if they are equal.
 */
function alphabetical(a: string, b: string): number {
	if (a < b) {
		return -1;
	}
	if (a > b) {
		return 1;
	}
	return 0;
}

/**
 * Lists the flavours for the menu board: every flavour with scoops left, in alphabetical order.
 *
 * @param {Tub[]} tubs the tubs in the freezer.
 * @returns {string[]} the flavours of the tubs that are not empty, in alphabetical order.
 */
export function menuFlavours(tubs: Tub[]): string[] {
	return tubs
		.filter((tub: Tub) => tub.getScoops() > 0)
		.map((tub: Tub) => tub.getFlavour())
		.toSorted(alphabetical);
}
