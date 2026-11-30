import assert from "node:assert/strict";
import test from "node:test";

test("CSP retains static hydration and assets without production eval or external connections", async () => {
  const original = process.env.NODE_ENV;
  try {
    for (const mode of ["production", "development"]) {
      process.env.NODE_ENV = mode;
      const { default: config } = await import(`../next.config.mjs?security-test=${mode}`);
      const rules = await config.headers();
      const headers = rules.find(rule => rule.source === "/:path*").headers;
      const policy = headers.find(header => header.key === "Content-Security-Policy").value;
      const directives = new Map(policy.split("; ").map(value => {
        const [name, ...sources] = value.split(" ");
        return [name, sources];
      }));
      assert.deepEqual(directives.get("object-src"), ["'none'"]);
      for (const key of ["base-uri", "form-action", "frame-ancestors", "default-src"]) {
        assert.deepEqual(directives.get(key), ["'self'"]);
      }
      assert.deepEqual(directives.get("img-src"), ["'self'", "data:", "blob:"]);
      assert(directives.get("script-src").includes("'unsafe-inline'"), "Next static hydration is supported");
      assert.equal(policy.includes("'unsafe-eval'"), mode === "development");
      assert.deepEqual(directives.get("connect-src"), mode === "development" ? ["'self'", "ws:", "wss:"] : ["'self'"]);
    }
  } finally {
    if (original === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = original;
  }
});
