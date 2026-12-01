import { useState } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import StripGallery from "@/components/StripGallery";

const items = [{ slug: "education", title: "Education", category: "Foundations" }, { slug: "skills", title: "Skills", category: "Tools" }];
function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);
  return <><button>Outside gallery</button><StripGallery items={items} label="My story" selectedSlug={selected} onSelect={(item) => setSelected(item.slug)} onClose={() => setSelected(null)} renderPoster={(item) => <button onClick={() => setSelected(item.slug)}>{item.title}</button>} renderCaption={(item) => item.category} renderDetail={(item) => <a href="/projects">Explore {item.title}</a>} /></>;
}
afterEach(cleanup);
describe("shared strip gallery accessibility", () => {
  it("opens, keeps keyboard focus inside the gallery, switches chapters and restores the trigger on Escape", async () => {
    render(<Gallery />);
    const trigger = screen.getByRole("button", { name: "Education" });
    trigger.focus();
    fireEvent.click(trigger);
    const close = await screen.findByRole("button", { name: "Close chapter" });
    expect(close).toHaveFocus();
    screen.getByRole("button", { name: "Outside gallery" }).focus();
    expect(close).toHaveFocus();
    fireEvent.click(screen.getByRole("button", { name: "Skills" }));
    expect(await screen.findByRole("link", { name: "Explore Skills" })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();
  });
});
