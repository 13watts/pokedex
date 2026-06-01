import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("stores and retrieves a value", () => {
    const cache = new Cache(1000);

    cache.add("test-key", {
      name: "pikachu",
    });

    const actual = cache.get<{ name: string }>("test-key");

    expect(actual).toBeDefined();
    expect(actual?.name).toBe("pikachu");

    cache.stopReapLoop();
  });

  test("returns undefined for a missing key", () => {
    const cache = new Cache(1000);

    const actual = cache.get("missing-key");

    expect(actual).toBeUndefined();

    cache.stopReapLoop();
  });
});
