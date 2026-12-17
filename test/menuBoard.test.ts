import { assertOk, checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { makeTub, type Tub } from "../src/freezer/tub";
import { menuFlavours } from "../src/menuBoard";

/** The freezer at the start of a day: one tub of each flavour, one of them sold out. */
const freezer: Tub[] = [
	assertOk(makeTub("Vanilla", 40)),
	assertOk(makeTub("Mint Chip", 0)),
	assertOk(makeTub("Chocolate", 12)),
	assertOk(makeTub("Butter Pecan", 80)),
];

test(
	"the menu lists the flavours with scoops left, alphabetically",
	checkExpect(() => menuFlavours(freezer), ["Butter Pecan", "Chocolate", "Vanilla"]),
);

test(
	"an empty freezer gives an empty menu",
	checkExpect(() => menuFlavours([]), []),
);

test(
	"a freezer of empty tubs gives an empty menu",
	checkExpect(() => menuFlavours([assertOk(makeTub("Mango", 0)), assertOk(makeTub("Lemon", 0))]), []),
);
