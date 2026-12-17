import { linePriceCents, type OrderLine } from "./orderLine";

/** An order with no lines. */
export type EmptyOrder = {
	/** Tells an empty order apart from one with lines. */
	kind: "empty";
};

/** An order with at least one line. */
export type NonEmptyOrder = {
	/** Tells an order with lines apart from an empty one. */
	kind: "lines";
	/** The order's first line. */
	first: OrderLine;
	/** The rest of the order, after its first line. */
	rest: Order;
};

/** A customer's order: empty, or a line followed by the rest of the order. */
export type Order = EmptyOrder | NonEmptyOrder;

/**
 * Computes the total price of an order.
 *
 * @param {Order} order the order to total.
 * @returns {number} the sum of the prices of the order's lines, in cents.
 */
export function orderTotalCents(order: Order): number {
	if (order.kind === "empty") {
		return 0;
	} else {
		return linePriceCents(order.first) + orderTotalCents(order.rest);
	}
}

/**
 * Counts the scoops in an order's cones and cups. Pints are not counted.
 *
 * @param {Order} order the order to count.
 * @returns {number} the number of scoops.
 */
export function scoopCount(order: Order): number {
	if (order.kind === "empty") {
		return 0;
	} else if (order.first.kind === "pint") {
		return scoopCount(order.rest);
	} else {
		return order.first.scoops + scoopCount(order.rest);
	}
}

/**
 * Picks out the take-home part of an order: its pints.
 *
 * @param {Order} order the order to search.
 * @returns {Order} a new order with only the order's pints, in the same order.
 */
export function takeHome(order: Order): Order {
	if (order.kind === "empty") {
		return { kind: "empty" };
	} else if (order.first.kind === "pint") {
		return { kind: "lines", first: order.first, rest: takeHome(order.rest) };
	} else {
		return takeHome(order.rest);
	}
}

/**
 * Finds the flavour of the first pint in an order.
 *
 * @param {Order} order the order to search.
 * @returns {string | null} the flavour of the order's first pint, or null if it has no pints.
 */
export function firstPintFlavour(order: Order): string | null {
	if (order.kind === "empty") {
		return null;
	} else if (order.first.kind === "pint") {
		return order.first.flavour;
	} else {
		return firstPintFlavour(order.rest);
	}
}
