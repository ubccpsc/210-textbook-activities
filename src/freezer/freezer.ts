import { type Tub } from "./tub";

/**
 * Lists the tubs to restock first: those whose level is "empty" or "low", fewest scoops first.
 *
 * @param {Tub[]} tubs the tubs in the freezer.
 * @param {number} count the most flavours to list.
 * @returns {string[]} the flavours of up to count empty or low tubs, fewest scoops first.
 */
export function restockList(tubs: Tub[], count: number): string[] {
	return tubs
		.filter((tub: Tub) => tub.getLevel() === "empty" || tub.getLevel() === "low")
		.toSorted((a: Tub, b: Tub) => a.getScoops() - b.getScoops())
		.slice(0, count)
		.map((tub: Tub) => tub.getFlavour());
}

/**
 * Says whether two tubs in the freezer hold the same flavour.
 *
 * @param {Tub[]} tubs the tubs in the freezer.
 * @returns {boolean} true if two different tubs have the same flavour, and false otherwise.
 */
export function hasDuplicateFlavour(tubs: Tub[]): boolean {
	for (const first of tubs) {
		for (const second of tubs) {
			if (tubs.indexOf(first) !== tubs.indexOf(second)) {
				if (first.getFlavour() === second.getFlavour()) {
					return true;
				}
			}
		}
	}
	return false;
}
