/**
 * Computes the price of a cone from how many scoops it holds.
 *
 * One scoop costs $4.50, two scoops cost $6.50, and three scoops cost $8.00.
 *
 * @param {number} scoops how many scoops the cone holds, from 1 to 3.
 * @returns {number} the price of the cone in cents.
 */
export function conePriceCents(scoops: number): number {
	if (scoops === 1) {
		return 450;
	} else if (scoops === 2) {
		return 650;
	} else {
		return 800;
	}
}
