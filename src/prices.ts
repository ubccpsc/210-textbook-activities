/**
 * Computes the price of a cone from how many scoops it holds.
 *
 * One scoop costs $4.50, two scoops cost $6.50, and three scoops cost $8.00.
 *
 * Precondition: scoops is a whole number from 1 to 3.
 *
 * @param {number} scoops how many scoops the cone holds.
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

/** The kinds of cone the shop sells. */
export type Cone = "cake" | "sugar" | "waffle";

/**
 * Computes the extra charge for the kind of cone a customer chooses.
 *
 * A cake cone costs nothing extra, a sugar cone adds $0.50, and a waffle cone adds $1.25.
 *
 * @param {Cone} cone the kind of cone.
 * @returns {number} the extra charge in cents.
 */
export function coneSurchargeCents(cone: Cone): number {
	if (cone === "cake") {
		return 0;
	} else if (cone === "sugar") {
		return 50;
	} else {
		return 125;
	}
}
