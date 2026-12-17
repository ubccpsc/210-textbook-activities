import { linePriceCents, type OrderLine } from "./orderLine";

/** A customer's order: its lines, in the order the customer asked for them. */
export type Order = OrderLine[];

/**
 * Computes the total price of an order.
 *
 * @param {Order} order the order to total.
 * @returns {number} the sum of the prices of the order's lines, in cents.
 */
export function orderTotalCents(order: Order): number {
	return order.reduce((total: number, line: OrderLine) => total + linePriceCents(line), 0);
}

/**
 * Counts the scoops in an order's cones and cups. Pints are not counted.
 *
 * @param {Order} order the order to count.
 * @returns {number} the number of scoops.
 */
export function scoopCount(order: Order): number {
	return 0; // stub: rewritten in activity 2
}

/**
 * Picks out the take-home part of an order: its pints.
 *
 * @param {Order} order the order to search.
 * @returns {Order} a new order with only the order's pints, in the same order.
 */
export function takeHome(order: Order): Order {
	return order.filter((line: OrderLine) => line.kind === "pint");
}

/**
 * Finds the flavour of the first pint in an order.
 *
 * @param {Order} order the order to search.
 * @returns {string | null} the flavour of the order's first pint, or null if it has no pints.
 */
export function firstPintFlavour(order: Order): string | null {
	return null; // stub: rewritten in activity 2
}
