import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { longestRush, longestWaitMinutes, type Sale } from "../../src/till/sales";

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

/** An afternoon with a rush of 4 sales. */
const afternoon: Sale[] = [
	{ minute: 0, cents: 450 },
	{ minute: 3, cents: 650 },
	{ minute: 8, cents: 450 },
	{ minute: 10, cents: 900 },
	{ minute: 30, cents: 450 },
	{ minute: 32, cents: 800 },
];

test(
	"the afternoon's longest rush is 4 sales",
	checkExpect(() => longestRush(afternoon), 4),
);

test(
	"a day with no sales has no rush",
	checkExpect(() => longestRush([]), 0),
);

test(
	"one sale is a rush of 1",
	checkExpect(() => longestRush([{ minute: 30, cents: 450 }]), 1),
);

test(
	"the morning's sales are never more than 2 in a rush",
	checkExpect(() => longestRush(morning), 2),
);

test(
	"sales exactly 5 minutes apart are in the same rush",
	checkExpect(
		() =>
			longestRush([
				{ minute: 0, cents: 450 },
				{ minute: 5, cents: 450 },
			]),
		2,
	),
);

test(
	"sales 6 minutes apart are in different rushes",
	checkExpect(
		() =>
			longestRush([
				{ minute: 0, cents: 450 },
				{ minute: 6, cents: 450 },
			]),
		1,
	),
);
