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
