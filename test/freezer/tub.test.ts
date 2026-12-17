import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { tubLevel } from "../../src/freezer/tub";

test(
	"a tub with 80 scoops is full",
	checkExpect(() => tubLevel(80), "full"),
);

test(
	"a tub with no scoops is empty",
	checkExpect(() => tubLevel(0), "empty"),
);

test(
	"a tub with 5 scoops is low",
	checkExpect(() => tubLevel(5), "low"),
);

test(
	"a tub with 40 scoops is ok",
	checkExpect(() => tubLevel(40), "ok"),
);
