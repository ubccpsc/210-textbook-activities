import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { familyPackCents } from "../../src/promotions/familyPack";

test(
	"one pint costs the full $9.00",
	checkExpect(() => familyPackCents(1), 900),
);
