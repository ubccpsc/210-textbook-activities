import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { dollars } from "../../src/util/money";

test(
	"450 cents is $4.50",
	checkExpect(() => dollars(450), "$4.50"),
);
