/**
 * Describes how full a tub of ice cream is, as a word staff can read at a glance.
 *
 * A full tub holds 80 scoops. The level is "empty" with no scoops left, "low" below 10 scoops,
 * "ok" below 80 scoops, and "full" at 80 scoops.
 *
 * @param {number} scoopsLeft how many scoops are left in the tub, from 0 to 80.
 * @returns {string} "empty", "low", "ok", or "full".
 */
export function tubLevel(scoopsLeft: number): string {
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
