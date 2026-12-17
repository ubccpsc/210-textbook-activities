import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { isHappyHour } from "../../src/promotions/happyHour";

test(
	"2 PM is happy hour",
	checkExpect(() => isHappyHour(14), true),
);
