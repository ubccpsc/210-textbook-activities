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
 * Adds the scoops in one line of an order to a running count. Pints add no scoops.
 *
 * @param {number} total the scoops counted so far.
 * @param {OrderLine} line the line to count.
 * @returns {number} total plus the line's scoops.
 */
function addScoops(total: number, line: OrderLine): number {
	if (line.kind === "pint") {
		return total;
	}
	return total + line.scoops;
}

/**
 * Counts the scoops in an order's cones and cups. Pints are not counted.
 *
 * @param {Order} order the order to count.
 * @returns {number} the number of scoops.
 */
export function scoopCount(order: Order): number {
	return order.reduce(addScoops, 0);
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
	for (const line of order) {
		if (line.kind === "pint") {
			return line.flavour;
		}
	}
	return null;
}

/**
 * Adds a line to the end of an order. Modifies the order in place.
 *
 * @param {Order} order the order to add to; changed in place.
 * @param {OrderLine} line the line to add.
 */
export function addLine(order: Order, line: OrderLine): void {
	order.push(line);
}

/**
 * Removes the last line of an order, when a customer changes their mind. Modifies the order in place.
 *
 * @param {Order} order the order to remove from; changed in place.
 * @returns {OrderLine | undefined} the line removed, or undefined if the order was empty.
 */
export function removeLastLine(order: Order): OrderLine | undefined {
	return order.pop();
}

/**
 * Starts a new order with the same lines as an earlier one, for a customer who wants the same again.
 *
 * @param {Order} order the earlier order.
 * @returns {Order} a new order with the same lines, in the same order.
 */
export function repeatOrder(order: Order): Order {
	return order.slice();
}

/**
 * Removes every line from an order, when a customer cancels it. Modifies the order in place.
 *
 * @param {Order} order the order to clear; changed in place.
 */
export function clearOrder(order: Order): void {
	order.splice(0, order.length);
}
