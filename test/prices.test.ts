import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { conePriceCents, coneSurchargeCents } from "../src/prices";

test(
	"a one-scoop cone costs $4.50",
	checkExpect(() => conePriceCents(1), 450),
);

test(
	"a two-scoop cone costs $6.50",
	checkExpect(() => conePriceCents(2), 650),
);

test(
	"a three-scoop cone costs $8.00",
	checkExpect(() => conePriceCents(3), 800),
);

test(
	"a cake cone costs nothing extra",
	checkExpect(() => coneSurchargeCents("cake"), 0),
);

test(
	"a sugar cone adds $0.50",
	checkExpect(() => coneSurchargeCents("sugar"), 50),
);

test(
	"a waffle cone adds $1.25",
	checkExpect(() => coneSurchargeCents("waffle"), 125),
);
