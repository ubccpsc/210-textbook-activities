/** An order with no lines. */
export type EmptyOrder = {
	/** Tells an empty order apart from one with lines. */
	kind: "empty";
};

// TODO: define NonEmptyOrder: an order line followed by the rest of the order.

/** A customer's order: empty, or a line followed by the rest of the order. */
export type Order = EmptyOrder; // TODO: add NonEmptyOrder

/**
 * Computes the total price of an order.
 *
 * @param {Order} order the order to total.
 * @returns {number} the sum of the prices of the order's lines, in cents.
 */
export function orderTotalCents(order: Order): number {
	return -1; // stub
}

/**
 * Counts the scoops in an order's cones and cups. Pints are not counted.
 *
 * @param {Order} order the order to count.
 * @returns {number} the number of scoops.
 */
export function scoopCount(order: Order): number {
	return -1; // stub
}
