import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import {
	addLine,
	clearOrder,
	firstPintFlavour,
	type Order,
	orderTotalCents,
	removeLastLine,
	repeatOrder,
	scoopCount,
	takeHome,
} from "../../src/orders/order";

const noOrder: Order = [];

const pintOnly: Order = [{ kind: "pint", flavour: "Mint Chip" }];

const family: Order = [
	{ kind: "cone", scoops: 2, cone: "waffle" },
	{ kind: "pint", flavour: "Vanilla" },
	{ kind: "cup", scoops: 1 },
];

const coneAndCup: Order = [
	{ kind: "cone", scoops: 1, cone: "sugar" },
	{ kind: "cup", scoops: 3 },
];

const twoPints: Order = [
	{ kind: "pint", flavour: "Mint Chip" },
	{ kind: "pint", flavour: "Vanilla" },
];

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
	"a sugar cone and a three-scoop cup cost $13.00",
	checkExpect(() => orderTotalCents(coneAndCup), 1300),
);

test(
	"only the pint in a mixed order goes home",
	checkExpect(() => takeHome(family), [{ kind: "pint", flavour: "Vanilla" }]),
);

test(
	"an order of cones and cups has nothing to take home",
	checkExpect(() => takeHome(coneAndCup), []),
);

test(
	"an order of pints all goes home",
	checkExpect(() => takeHome(twoPints), twoPints),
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
	"a one-scoop cone and a three-scoop cup make 4 scoops",
	checkExpect(() => scoopCount(coneAndCup), 4),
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

test(
	"an empty order has no pint flavour",
	checkExpect(() => firstPintFlavour(noOrder), null),
);

test(
	"adding a line puts it at the end of the order",
	checkExpect(() => {
		const order: Order = [{ kind: "cup", scoops: 1 }];
		addLine(order, { kind: "pint", flavour: "Vanilla" });
		return order;
	}, [
		{ kind: "cup", scoops: 1 },
		{ kind: "pint", flavour: "Vanilla" },
	]),
);

test(
	"removing the last line gives that line back",
	checkExpect(
		() => {
			const order: Order = [
				{ kind: "cup", scoops: 1 },
				{ kind: "pint", flavour: "Vanilla" },
			];
			return removeLastLine(order);
		},
		{ kind: "pint", flavour: "Vanilla" },
	),
);

test(
	"removing the last line leaves the lines before it",
	checkExpect(() => {
		const order: Order = [
			{ kind: "cup", scoops: 1 },
			{ kind: "pint", flavour: "Vanilla" },
		];
		removeLastLine(order);
		return order;
	}, [{ kind: "cup", scoops: 1 }]),
);

test(
	"removing from an empty order gives undefined",
	checkExpect(() => removeLastLine([]), undefined),
);

test(
	"adding to a repeated order leaves the earlier order alone",
	checkExpect(() => {
		const earlier: Order = [{ kind: "cup", scoops: 2 }];
		const again: Order = repeatOrder(earlier);
		addLine(again, { kind: "pint", flavour: "Vanilla" });
		return earlier;
	}, [{ kind: "cup", scoops: 2 }]),
);

test(
	"a repeated order is a different array",
	checkExpect(() => {
		const earlier: Order = [{ kind: "cup", scoops: 2 }];
		return repeatOrder(earlier) === earlier;
	}, false),
);

test(
	"a repeated order shares its lines with the earlier order",
	checkExpect(() => {
		const earlier: Order = [{ kind: "cup", scoops: 2 }];
		const again: Order = repeatOrder(earlier);
		return again[0] === earlier[0];
	}, true),
);

test(
	"clearing an order removes every line",
	checkExpect(() => {
		const order: Order = [
			{ kind: "cup", scoops: 1 },
			{ kind: "pint", flavour: "Vanilla" },
		];
		clearOrder(order);
		return order;
	}, []),
);

test(
	"clearing an empty order leaves it empty",
	checkExpect(() => {
		const order: Order = [];
		clearOrder(order);
		return order;
	}, []),
);
