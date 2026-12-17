/** One sale at the till. */
export type Sale = {
	/** When the sale happened, in minutes after the shop opened: a whole number of at least 0. */
	minute: number;
	/** The amount of the sale, in cents. */
	cents: number;
};

/**
 * Finds the longest the shop went without a sale, counting from when it opened.
 *
 * @param {Sale[]} sales the day's sales, in the order they happened.
 * @returns {number} the most minutes from opening to the first sale, or from one sale to the next.
 */
export function longestWaitMinutes(sales: Sale[]): number {
	let longest: number = 0; // the longest wait so far
	let previousMinute: number = 0; // when the last sale happened, or opening time

	for (const sale of sales) {
		const wait: number = sale.minute - previousMinute;
		if (wait > longest) {
			longest = wait;
		}
		previousMinute = sale.minute;
	}
	return longest;
}

/** The most minutes between two sales in the same rush. */
const rushGapMinutes: number = 5;

/**
 * Finds the longest rush: the most sales in a row, each no more than 5 minutes after the one before.
 *
 * @param {Sale[]} sales the day's sales, in the order they happened.
 * @returns {number} the number of sales in the longest rush, or 0 if there are no sales.
 */
export function longestRush(sales: Sale[]): number {
	return 0; // stub
}
