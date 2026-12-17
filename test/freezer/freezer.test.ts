import { assertOk, checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { restockList } from "../../src/freezer/freezer";
import { makeTub, type Tub } from "../../src/freezer/tub";

/** A freezer late on a busy day. */
const lateFreezer: Tub[] = [
	assertOk(makeTub("Vanilla", 40)),
	assertOk(makeTub("Mint Chip", 0)),
	assertOk(makeTub("Strawberry", 9)),
	assertOk(makeTub("Butter Pecan", 80)),
	assertOk(makeTub("Chocolate", 3)),
	assertOk(makeTub("Mango", 5)),
];

test(
	"the 3 most urgent tubs are listed, fewest scoops first",
	checkExpect(() => restockList(lateFreezer, 3), ["Mint Chip", "Chocolate", "Mango"]),
);

test(
	"every empty or low tub is listed when there are fewer than count",
	checkExpect(() => restockList(lateFreezer, 10), ["Mint Chip", "Chocolate", "Mango", "Strawberry"]),
);

test(
	"a freezer with no low tubs needs nothing restocked",
	checkExpect(() => restockList([assertOk(makeTub("Vanilla", 40))], 3), []),
);
