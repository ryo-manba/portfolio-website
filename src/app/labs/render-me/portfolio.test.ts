import { describe, expect, it } from "vitest";
import { promptFor, readCSS, render, yaml } from "./portfolio";
import { themes } from "./themes";

describe("Render Me", () => {
  it("shares the public portfolio with both rendering paths", () => {
    expect(promptFor("newspaper")).toContain(yaml);
    expect(promptFor("newspaper")).toContain("newspaper");
    expect(yaml).toContain("stylelint-plugin-use-baseline");
  });
  it("renders the same project list in every preset", () => {
    for (const [, , css] of themes) {
      const html = render(css);
      expect(html.match(/<article>/g)).toHaveLength(4);
      expect(html).toContain("default-src 'none'");
      expect(html).toContain("stylelint-plugin-use-baseline");
    }
  });
  it("accepts fenced styles", () => {
    expect(readCSS("```css\nmain{justify-content:center}\n```")).toBe("main{justify-content:center}");
  });
  it.each([
    "body{}</style><script>alert(1)</script>body{}",
    "@import 'x';body{}",
    "main{background:url(https://example.org)}",
    "p:before{content:'x'}",
    "",
  ])("rejects unsafe or empty styles %s", (css) => {
    expect(() => render(css)).toThrow();
  });
});
