import { describe, expect, it } from "vitest";
import {
  createSessionToken,
  decodeSessionToken,
  hashPassword,
  verifyPassword
} from "@/lib/auth";

describe("auth helpers", () => {
  it("hashes and verifies a password", async () => {
    const hash = await hashPassword("ChangeMe123!");

    expect(hash).not.toBe("ChangeMe123!");
    await expect(verifyPassword("ChangeMe123!", hash)).resolves.toBe(true);
  });

  it("rejects the wrong password", async () => {
    const hash = await hashPassword("ChangeMe123!");

    await expect(verifyPassword("wrong-password", hash)).resolves.toBe(false);
  });

  it("creates and decodes a session token", async () => {
    const token = await createSessionToken("parent_123");
    const session = await decodeSessionToken(token);

    expect(session).toEqual({ parentUserId: "parent_123" });
  });

  it("returns null for a missing session token", async () => {
    await expect(decodeSessionToken(null)).resolves.toBeNull();
  });
});
