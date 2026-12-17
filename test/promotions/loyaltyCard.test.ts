import { assertOk, checkExpect, test } from "@ubccpsc/210-toolkit/testing";
import { makeLoyaltyCard } from "../../src/promotions/loyaltyCard";

test(
	"a new card has no stamps",
	checkExpect(() => assertOk(makeLoyaltyCard(0)).getStamps(), 0),
);
