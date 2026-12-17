import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { conePriceAtHourCents, isHappyHour } from "../../src/promotions/happyHour";

test(
	"1 PM is before happy hour",
	checkExpect(() => isHappyHour(13), false),
);

test(
	"2 PM is happy hour",
	checkExpect(() => isHappyHour(14), true),
);

test(
	"3 PM is happy hour",
	checkExpect(() => isHappyHour(15), true),
);

test(
	"4 PM is after happy hour",
	checkExpect(() => isHappyHour(16), false),
);

test(
	"a two-scoop cone costs $5.50 at 3 PM",
	checkExpect(() => conePriceAtHourCents(2, 15), 550),
);

test(
	"a two-scoop cone costs $6.50 at 5 PM",
	checkExpect(() => conePriceAtHourCents(2, 17), 650),
);
