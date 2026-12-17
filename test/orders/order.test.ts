import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { firstPintFlavour, type Order, orderTotalCents, scoopCount, takeHome } from "../../src/orders/order";

const noOrder: Order = { kind: "empty" };

const pintOnly: Order = { kind: "lines", first: { kind: "pint", flavour: "Mint Chip" }, rest: noOrder };

const family: Order = {
	kind: "lines",
	first: { kind: "cone", scoops: 2, cone: "waffle" },
	rest: {
		kind: "lines",
		first: { kind: "pint", flavour: "Vanilla" },
		rest: { kind: "lines", first: { kind: "cup", scoops: 1 }, rest: noOrder },
	},
};

const coneAndCup: Order = {
	kind: "lines",
	first: { kind: "cone", scoops: 1, cone: "sugar" },
	rest: { kind: "lines", first: { kind: "cup", scoops: 3 }, rest: noOrder },
};

const twoPints: Order = {
	kind: "lines",
	first: { kind: "pint", flavour: "Mint Chip" },
	rest: { kind: "lines", first: { kind: "pint", flavour: "Vanilla" }, rest: noOrder },
};

test(
	"an empty order costs nothing",
	checkExpect(() => orderTotalCents(noOrder), 0),
);

test(
	"an order of one pint costs $9.00",
	checkExpect(() => orderTotalCents(pintOnly), 900),
);

test(
	"a cone, a pint, and a cup cost $21.25",
	checkExpect(() => orderTotalCents(family), 2125),
);

test(
	"an empty order has no scoops",
	checkExpect(() => scoopCount(noOrder), 0),
);

test(
	"a pint has no scoops to count",
	checkExpect(() => scoopCount(pintOnly), 0),
);

test(
	"a two-scoop cone and a one-scoop cup make 3 scoops",
	checkExpect(() => scoopCount(family), 3),
);

test(
	"only the pint in a mixed order goes home",
	checkExpect(() => takeHome(family), { kind: "lines", first: { kind: "pint", flavour: "Vanilla" }, rest: noOrder }),
);

test(
	"an order of cones and cups has nothing to take home",
	checkExpect(() => takeHome(coneAndCup), noOrder),
);

test(
	"an order of pints all goes home",
	checkExpect(() => takeHome(twoPints), twoPints),
);

test(
	"the first pint in a mixed order is Vanilla",
	checkExpect(() => firstPintFlavour(family), "Vanilla"),
);

test(
	"an order that starts with a pint gives its flavour",
	checkExpect(() => firstPintFlavour(twoPints), "Mint Chip"),
);

test(
	"an order with no pints has no pint flavour",
	checkExpect(() => firstPintFlavour(coneAndCup), null),
);
