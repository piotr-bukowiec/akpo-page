import { describe, expect, test } from "bun:test";
import { parseDomainLocaleMap } from "./domains";

describe("parseDomainLocaleMap", () => {
  test("empty or unset disables domain detection", () => {
    expect(parseDomainLocaleMap(undefined)).toEqual({});
    expect(parseDomainLocaleMap("")).toEqual({});
  });

  test("parses entries, normalising case, www. and ports", () => {
    expect(parseDomainLocaleMap(" Example.PL=pl , www.example.fr:443=FR ")).toEqual({
      "example.pl": "pl",
      "example.fr": "fr",
    });
  });

  test("skips invalid entries", () => {
    expect(parseDomainLocaleMap("example.es=es,=pl,example.de,example.de=de")).toEqual({ "example.de": "de" });
  });
});
