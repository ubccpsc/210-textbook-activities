import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { familyPackCents, onlineFamilyPackCents } from "../../src/promotions/familyPack";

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

test(
	"three pints are the last at the full price",
	checkExpect(() => familyPackCents(3), 2700),
);

test(
	"the fourth pint is the first at the discount",
	checkExpect(() => familyPackCents(4), 3400),
);

test(
	"seven pints are the most that cost less than the maximum",
	checkExpect(() => familyPackCents(7), 5500),
);

test(
	"eight pints reach the maximum",
	checkExpect(() => familyPackCents(8), 6000),
);

test(
	"five pints ordered online cost $41.00",
	checkExpect(() => onlineFamilyPackCents(5), { ok: true, value: 4100 }),
);

test(
	"an online order for no pints is an erroneous outcome",
	checkExpect(() => onlineFamilyPackCents(0), { ok: false, error: "pints must be at least 1" }),
);

test(
	"an online order for a negative number of pints is an erroneous outcome",
	checkExpect(() => onlineFamilyPackCents(-2), { ok: false, error: "pints must be at least 1" }),
);

test(
	"an online order for a fraction of a pint is an erroneous outcome",
	checkExpect(() => onlineFamilyPackCents(2.5), { ok: false, error: "pints must be a whole number" }),
);
