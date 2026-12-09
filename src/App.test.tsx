import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import App from "@/App";

// The browser looks for the URL's #fragment while the HTML loads, before React
// has drawn the sections, and never looks again. The app has to scroll to it
// itself once the sections exist.
describe("<App /> section links", () => {
  const scrollIntoView = vi.fn();

  beforeEach(() => {
    scrollIntoView.mockClear();
    Element.prototype.scrollIntoView = scrollIntoView;
  });

  afterEach(() => {
    window.history.replaceState(null, "", "/");
  });

  const open = (hash: string) => {
    window.history.replaceState(null, "", `/${hash}`);
    render(<App />);
  };

  it("scrolls straight to the section named in the URL hash", () => {
    open("#education");
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("education"));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "instant", block: "start" });
  });

  it("decodes a percent-encoded hash", () => {
    open("#%65ducation");
    expect(scrollIntoView.mock.contexts[0]).toBe(document.getElementById("education"));
  });

  it("stays at the top for an unknown, malformed or missing hash", () => {
    open("#nope");
    open("#%E0%A4%A");
    open("");
    expect(scrollIntoView).not.toHaveBeenCalled();
  });
});
