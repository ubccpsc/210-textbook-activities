import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { tubLevel } from "../../src/freezer/tub";

test(
	"a tub with 80 scoops is full",
	checkExpect(() => tubLevel(80), "full"),
);
