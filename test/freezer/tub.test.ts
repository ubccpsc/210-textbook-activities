import { assertOk, checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { makeTub, serveFromTub, type Tub, tubLevel, tubsNeeded } from "../../src/freezer/tub";

/** A tub that is half full. */
const vanilla: Tub = assertOk(makeTub("Vanilla", 40));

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

test(
	"80 scoops need 1 tub",
	checkExpect(() => tubsNeeded(80), 1),
);

test(
	"no scoops need no tubs",
	checkExpect(() => tubsNeeded(0), 0),
);

test(
	"1 scoop needs 1 tub",
	checkExpect(() => tubsNeeded(1), 1),
);

test(
	"81 scoops need 2 tubs",
	checkExpect(() => tubsNeeded(81), 2),
);

test(
	"160 scoops need 2 tubs",
	checkExpect(() => tubsNeeded(160), 2),
);

test(
	"serving 2 of 10 scoops leaves 8",
	checkExpect(() => serveFromTub(10, 2), { ok: true, value: 8 }),
);

test(
	"serving every scoop left empties the tub",
	checkExpect(() => serveFromTub(5, 5), { ok: true, value: 0 }),
);

test(
	"serving one more scoop than is left is refused",
	checkExpect(() => serveFromTub(5, 6), { ok: false, error: "only 5 scoops left" }),
);

test(
	"a tub with 81 scoops is refused",
	checkExpect(() => makeTub("Vanilla", 81), { ok: false, error: "a tub holds a whole number of scoops from 0 to 80" }),
);

test(
	"a tub with 2.5 scoops is refused",
	checkExpect(() => makeTub("Vanilla", 2.5), { ok: false, error: "a tub holds a whole number of scoops from 0 to 80" }),
);

test(
	"a tub with -1 scoops is refused",
	checkExpect(() => makeTub("Vanilla", -1), { ok: false, error: "a tub holds a whole number of scoops from 0 to 80" }),
);

test(
	"an empty tub can be made",
	checkExpect(() => assertOk(makeTub("Vanilla", 0)).getScoops(), 0),
);

test(
	"a full tub can be made",
	checkExpect(() => assertOk(makeTub("Vanilla", 80)).getScoops(), 80),
);

test(
	"a tub made with 40 scoops has 40 left",
	checkExpect(() => vanilla.getScoops(), 40),
);

test(
	"a tub knows its flavour",
	checkExpect(() => vanilla.getFlavour(), "Vanilla"),
);

test(
	"a half-full tub's level is ok",
	checkExpect(() => vanilla.getLevel(), "ok"),
);

test(
	"a tub made with 80 scoops is full",
	checkExpect(() => assertOk(makeTub("Mint Chip", 80)).getLevel(), "full"),
);

test(
	"serving 2 scoops from 40 leaves 38",
	checkExpect(() => assertOk(vanilla.serve(2)).getScoops(), 38),
);

test(
	"serving every scoop from a tub leaves it empty",
	checkExpect(() => assertOk(vanilla.serve(40)).getLevel(), "empty"),
);

test(
	"a tub refuses to serve one more scoop than it has",
	checkExpect(() => vanilla.serve(41), { ok: false, error: "only 40 scoops left" }),
);

/** The tub left after serving 2 scoops from vanilla. */
const served: Tub = assertOk(vanilla.serve(2));

test(
	"serving leaves the original tub unchanged",
	checkExpect(() => vanilla.getScoops(), 40),
);

test(
	"the served tub is a different tub with fewer scoops",
	checkExpect(() => served.getScoops(), 38),
);

test(
	"serving 1.5 scoops is refused",
	checkExpect(() => vanilla.serve(1.5), { ok: false, error: "a tub holds a whole number of scoops from 0 to 80" }),
);

test(
	"restocking 10 scoops into a tub of 40 leaves 50",
	checkExpect(() => assertOk(vanilla.restock(10)).getScoops(), 50),
);

test(
	"restocking a tub to exactly 80 scoops fills it",
	checkExpect(() => assertOk(vanilla.restock(40)).getLevel(), "full"),
);

test(
	"restocking more scoops than fit is refused",
	checkExpect(() => vanilla.restock(41), { ok: false, error: "a tub holds a whole number of scoops from 0 to 80" }),
);
