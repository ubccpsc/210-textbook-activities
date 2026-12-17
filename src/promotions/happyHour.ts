import { conePriceCents } from "../prices";

/**
 * Says whether an hour falls in happy hour, which runs from 2 PM until 4 PM.
 *
 * @param {number} hour the hour of the day on a 24-hour clock, such as 14 for 2 PM.
 * @returns {boolean} true from 14 up to, but not including, 16, and false otherwise.
 */
export function isHappyHour(hour: number): boolean {
	return hour >= 14 && hour < 16;
}

/**
 * Computes the price of a cone bought at a given hour: $1.00 less during happy hour.
 *
 * @param {number} scoops how many scoops the cone holds, from 1 to 3.
 * @param {number} hour the hour of the day on a 24-hour clock.
 * @returns {number} the price of the cone in cents.
 */
export function conePriceAtHourCents(scoops: number, hour: number): number {
	if (isHappyHour(hour)) {
		return conePriceCents(scoops) - 100;
	} else {
		return conePriceCents(scoops);
	}
}
