import { describe, it, expect } from "vitest";
import { words } from "./words";
import { kebabCase } from "./kebab-case";
import { snakeCase } from "./snake-case";

describe("Unicode letters in words, kebabCase and snakeCase", () => {
  it("keeps accented and non-Latin letters inside words", () => {
    expect(words("mañana déjà vu")).toEqual(["mañana", "déjà", "vu"]);
    expect(words("Москва")).toEqual(["Москва"]);
    expect(words("日本語")).toEqual(["日本語"]);
    expect(words("Ünïcödé")).toEqual(["Ünïcödé"]);
  });

  it("splits camelCase boundaries between Unicode letters", () => {
    expect(words("caféRésumé")).toEqual(["café", "Résumé"]);
    expect(words("écoleÉlève")).toEqual(["école", "Élève"]);
    expect(words("CAFÉLatte")).toEqual(["CAFÉ", "Latte"]);
  });

  it("keeps combining marks attached to their letter", () => {
    expect(words("e\u0301cole")).toEqual(["e\u0301cole"]);
  });

  it("keeps Unicode letters in kebabCase", () => {
    expect(kebabCase("Crème Brûlée")).toBe("crème-brûlée");
    expect(kebabCase("straße")).toBe("straße");
    expect(kebabCase("caféRésumé")).toBe("café-résumé");
    expect(kebabCase("CAFÉLatte")).toBe("café-latte");
  });

  it("keeps Unicode letters in snakeCase", () => {
    expect(snakeCase("caféRésumé")).toBe("café_résumé");
    expect(snakeCase("Crème Brûlée")).toBe("crème_brûlée");
    expect(snakeCase("Москва Test")).toBe("москва_test");
  });

  it("keeps the existing ASCII splitting behaviour", () => {
    expect(words("XMLHttpRequest")).toEqual(["XML", "Http", "Request"]);
    expect(words("fooBar123Baz")).toEqual(["foo", "Bar", "123", "Baz"]);
    expect(kebabCase("fooBar123Baz")).toBe("foo-bar123-baz");
    expect(kebabCase("HTML5Parser")).toBe("html-5-parser");
    expect(snakeCase("1a")).toBe("1_a");
    expect(kebabCase("it's")).toBe("it-s");
  });
});
