/**
 * Formats an amount of money in cents as dollars and cents, as the menu board shows it.
 *
 * For example, 450 cents is "$4.50" and 1205 cents is "$12.05".
 *
 * @param {number} cents the amount in cents, a whole number of at least 0.
 * @returns {string} a dollar sign, the whole dollars, a point, and two digits of cents.
 */
export function dollars(cents: number): string {
	if (cents % 100 < 10) {
		return "$" + (cents - (cents % 100)) / 100 + ".0" + (cents % 100);
	} else {
		return "$" + (cents - (cents % 100)) / 100 + "." + (cents % 100);
	}
}
