import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const configPath = path.resolve(process.cwd(), "public/staticwebapp.config.json");

const config = JSON.parse(readFileSync(configPath, "utf8"));

describe("staticwebapp.config.json", () => {
  it("serves index.html for unknown routes so /pacto does not 404", () => {
    expect(config.navigationFallback.rewrite).toBe("/index.html");
  });

  it("keeps built assets out of the fallback rewrite", () => {
    expect(config.navigationFallback.exclude).toContain("/assets/*");
  });
});
