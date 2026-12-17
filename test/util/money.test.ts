import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { dollars } from "../../src/util/money";

test(
	"450 cents is $4.50",
	checkExpect(() => dollars(450), "$4.50"),
);

test(
	"1205 cents is $12.05",
	checkExpect(() => dollars(1205), "$12.05"),
);

test(
	"300 cents is $3.00",
	checkExpect(() => dollars(300), "$3.00"),
);

test(
	"75 cents is $0.75",
	checkExpect(() => dollars(75), "$0.75"),
);
