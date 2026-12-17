import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { longestWaitMinutes, type Sale } from "../../src/till/sales";

/** A quiet morning's sales. */
const morning: Sale[] = [
	{ minute: 5, cents: 450 },
	{ minute: 12, cents: 900 },
	{ minute: 40, cents: 650 },
	{ minute: 41, cents: 450 },
	{ minute: 90, cents: 1300 },
	{ minute: 95, cents: 800 },
];

test(
	"the longest wait in the morning is 49 minutes",
	checkExpect(() => longestWaitMinutes(morning), 49),
);

test(
	"a day with no sales has no wait",
	checkExpect(() => longestWaitMinutes([]), 0),
);

test(
	"the wait for the first sale counts from opening",
	checkExpect(() => longestWaitMinutes([{ minute: 30, cents: 450 }]), 30),
);

test(
	"a long wait before the first sale is the longest",
	checkExpect(
		() =>
			longestWaitMinutes([
				{ minute: 60, cents: 450 },
				{ minute: 70, cents: 450 },
			]),
		60,
	),
);
