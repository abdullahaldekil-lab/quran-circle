import { describe, it, expect } from "vitest";
import { escapeCsvCell, safeHttpUrl } from "./safeUrl";

describe("safeHttpUrl", () => {
  it("accepts valid http and https URLs", () => {
    expect(safeHttpUrl("https://quran-circle.enter.com.sa/docs/1")).toBe(
      "https://quran-circle.enter.com.sa/docs/1",
    );
    expect(safeHttpUrl("  http://example.com/file.pdf  ")).toBe(
      "http://example.com/file.pdf",
    );
  });

  it("rejects javascript:, data:, vbscript:, and invalid URLs", () => {
    expect(safeHttpUrl("javascript:alert(1)")).toBeNull();
    expect(safeHttpUrl("JAVASCRIPT:alert(document.cookie)")).toBeNull();
    expect(safeHttpUrl("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(safeHttpUrl("vbscript:msgbox(1)")).toBeNull();
    expect(safeHttpUrl("not-a-url")).toBeNull();
    expect(safeHttpUrl("")).toBeNull();
    expect(safeHttpUrl(null)).toBeNull();
  });
});

describe("escapeCsvCell", () => {
  it("neutralizes spreadsheet formula prefixes", () => {
    expect(escapeCsvCell("=CMD|' /C calc'!A0")).toBe("\"'=CMD|' /C calc'!A0\"");
    expect(escapeCsvCell("+1+1")).toBe("\"'+1+1\"");
    expect(escapeCsvCell("-2+3")).toBe("\"'-2+3\"");
    expect(escapeCsvCell("@SUM(A1:A10)")).toBe("\"'@SUM(A1:A10)\"");
    expect(escapeCsvCell("\t=1")).toBe("\"'\t=1\"");
  });

  it("escapes quotes and preserves normal Arabic/English values", () => {
    expect(escapeCsvCell('طالب "متميز"')).toBe('"طالب ""متميز"""');
    expect(escapeCsvCell("محمد أحمد")).toBe('"محمد أحمد"');
    expect(escapeCsvCell(null)).toBe('""');
    expect(escapeCsvCell(42)).toBe('"42"');
  });
});
