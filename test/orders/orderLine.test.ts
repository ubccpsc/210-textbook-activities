import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { linePriceCents, type OrderLine } from "../../src/orders/orderLine";

const mintPint: OrderLine = { kind: "pint", flavour: "Mint Chip" };

test(
	"a pint costs $9.00",
	checkExpect(() => linePriceCents(mintPint), 900),
);

const doubleWaffle: OrderLine = { kind: "cone", scoops: 2, cone: "waffle" };

test(
	"a two-scoop waffle cone costs $7.75",
	checkExpect(() => linePriceCents(doubleWaffle), 775),
);

const singleCup: OrderLine = { kind: "cup", scoops: 1 };

test(
	"a one-scoop cup costs $4.50",
	checkExpect(() => linePriceCents(singleCup), 450),
);
