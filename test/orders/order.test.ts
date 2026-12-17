import { checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { type Order, orderTotalCents } from "../../src/orders/order";

const noOrder: Order = { kind: "empty" };

test(
	"an empty order costs nothing",
	checkExpect(() => orderTotalCents(noOrder), 0),
);
