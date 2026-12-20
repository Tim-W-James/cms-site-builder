import { describe, expect, it } from "vitest";
import { toErrorDetails } from "@/lib/errorDetails";

describe("toErrorDetails", () => {
  it("reads the name, message and stack of an Error", () => {
    const error = new TypeError("boom");

    const details = toErrorDetails(error);

    expect(details).toStrictEqual({
      message: "TypeError: boom",
      digest: undefined,
      stack: error.stack,
    });
  });

  it("reads the digest Next.js attaches to server errors", () => {
    const error = Object.assign(new Error("redacted"), { digest: "123456" });

    expect(toErrorDetails(error).digest).toBe("123456");
  });

  it.each([
    ["a string", "oops", "Non-error value thrown: oops"],
    ["null", null, "Non-error value thrown: null"],
    ["an object", { code: 1 }, "Non-error value thrown: [object Object]"],
  ])("describes %s thrown as a non-Error", (_, thrown, message) => {
    expect(toErrorDetails(thrown)).toStrictEqual({ message });
  });
});
