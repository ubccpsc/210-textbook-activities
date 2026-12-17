import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { familyPackCents } from "../../src/promotions/familyPack";

test(
	"one pint costs the full $9.00",
	checkExpect(() => familyPackCents(1), 900),
);

test(
	"five pints get two at the discount",
	checkExpect(() => familyPackCents(5), 4100),
);

test(
	"twelve pints cost the $60.00 maximum",
	checkExpect(() => familyPackCents(12), 6000),
);
