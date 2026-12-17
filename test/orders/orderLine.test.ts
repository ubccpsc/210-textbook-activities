import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { linePriceCents, type OrderLine } from "../../src/orders/orderLine";

const mintPint: OrderLine = { kind: "pint", flavour: "Mint Chip" };

test(
	"a pint costs $9.00",
	checkExpect(() => linePriceCents(mintPint), 900),
);
