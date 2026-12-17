import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { conePriceCents } from "../src/prices";

test(
	"a one-scoop cone costs $4.50",
	checkExpect(() => conePriceCents(1), 450),
);

test(
	"a two-scoop cone costs $6.50",
	checkExpect(() => conePriceCents(2), 650),
);
