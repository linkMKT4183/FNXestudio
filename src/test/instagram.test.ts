import { describe, expect, it } from "vitest";
import { INSTAGRAM_ACCOUNTS, buildInstagramLink } from "@/config/site";

describe("Instagram links", () => {
  it("has one account per area", () => {
    expect(Object.keys(INSTAGRAM_ACCOUNTS)).toEqual([
      "estudio",
      "consultoria",
      "salud",
      "noticias",
    ]);
  });
  it("shows Consultoría as coming soon, without a link", () => {
    expect(buildInstagramLink("consultoria")).toBeNull();
  });
  it("returns no link while the handle is empty", () => {
    expect(buildInstagramLink("estudio", "")).toBeNull();
  });
  it("links to the real profiles", () => {
    expect(buildInstagramLink("estudio")).toBe("https://www.instagram.com/fnx.estudio/");
    expect(buildInstagramLink("salud")).toBe("https://www.instagram.com/fnx.salud/");
  });
  it("builds the profile link and strips the @", () => {
    expect(buildInstagramLink("salud", "@fnxsalud")).toBe("https://www.instagram.com/fnxsalud/");
  });
});
