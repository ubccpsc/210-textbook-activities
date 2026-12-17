import { assertOk, checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { makeLoyaltyCard } from "../../src/promotions/loyaltyCard";

test(
	"a new card has no stamps",
	checkExpect(() => assertOk(makeLoyaltyCard(0)).getStamps(), 0),
);

test(
	"a card with 11 stamps is refused",
	checkExpect(() => makeLoyaltyCard(11), { ok: false, error: "a card holds a whole number of stamps from 0 to 10" }),
);

test(
	"stamping a card adds a stamp",
	checkExpect(() => assertOk(assertOk(makeLoyaltyCard(3)).stamp()).getStamps(), 4),
);

test(
	"a full card cannot be stamped",
	checkExpect(() => assertOk(makeLoyaltyCard(10)).stamp(), {
		ok: false,
		error: "a card holds a whole number of stamps from 0 to 10",
	}),
);

test(
	"redeeming a full card empties it",
	checkExpect(() => assertOk(assertOk(makeLoyaltyCard(10)).redeem()).getStamps(), 0),
);

test(
	"a card that is not full cannot be redeemed",
	checkExpect(() => assertOk(makeLoyaltyCard(9)).redeem(), { ok: false, error: "a free cone needs 10 stamps" }),
);
