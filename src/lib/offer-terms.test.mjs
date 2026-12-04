import { expect, test } from "bun:test";
import { offerTerms } from "./offer-terms.ts";

test("custom support lasts six months", () => {
  expect(offerTerms.supportMonths).toBe(6);
});
test("pitch prices are per person", () => {
  expect(offerTerms.pitch.priceUnit).toBe("person");
  expect(offerTerms.pitch.halfDay).toBe(350);
  expect(offerTerms.pitch.fullDay).toBe(450);
});
test("conference price stays at 990 euros", () => {
  expect(offerTerms.conferencePrice).toBe(990);
});