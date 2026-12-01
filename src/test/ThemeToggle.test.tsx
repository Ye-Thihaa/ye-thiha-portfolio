import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "next-themes";
import { afterEach, describe, expect, it } from "vitest";
import ThemeToggle from "@/components/ThemeToggle";

afterEach(() => { cleanup(); localStorage.clear(); document.documentElement.className = ""; });
describe("theme switch fallback", () => {
  it("persists a user choice and applies the corresponding root theme without View Transitions", async () => {
    render(<ThemeProvider attribute="class" defaultTheme="system" enableSystem><ThemeToggle /></ThemeProvider>);
    const control = screen.getByRole("switch", { name: "Toggle dark mode" });
    expect(control.tagName).toBe("BUTTON");
    fireEvent.click(control);
    await waitFor(() => expect(control).toHaveAttribute("aria-checked", "true"));
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");
    fireEvent.click(control);
    await waitFor(() => expect(control).toHaveAttribute("aria-checked", "false"));
    expect(localStorage.getItem("theme")).toBe("light");
    expect(document.documentElement).not.toHaveClass("dark");
  });
});
