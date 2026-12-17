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
	return 0; // stub
}
