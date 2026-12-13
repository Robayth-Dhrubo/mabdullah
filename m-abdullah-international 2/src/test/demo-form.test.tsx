import { renderToString } from "react-dom/server";
import { cleanup, render, screen, fireEvent } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DemoForm } from "@/components/site/demo-form";
import { submitExample } from "@/api/public";

vi.mock("@/api/public", () => ({ submitExample: vi.fn() }));
vi.mock("@/components/site/site-link", () => ({
  SiteLink: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  vi.clearAllMocks();
});

it.each(["application", "candidate", "employer"] as const)(
  "waits for hydration before accepting a %s demo click",
  (kind) => {
    const container = document.createElement("div");
    document.body.append(container);
    const form = <DemoForm kind={kind} />;
    container.innerHTML = renderToString(form);
    const button = container.querySelector("button")!;
    expect(button.disabled).toBe(true);
    button.click();
    expect(submitExample).not.toHaveBeenCalled();
    render(form, { container, hydrate: true });
    expect(button.disabled).toBe(false);
    expect(container.querySelector("input,textarea")).toBeNull();
  },
);

it("passes only the demo kind to the server and keeps the sample reference out of the status URL", async () => {
  const reference = "MAI-2026-ACDEF349HJKT";
  vi.mocked(submitExample).mockResolvedValueOnce({ ok: true, reference });
  render(<DemoForm kind="application" />);
  fireEvent.click(screen.getByRole("button", { name: "Submit demo" }));
  expect(
    (
      await screen.findByRole("link", { name: "Check application status" })
    ).getAttribute("href"),
  ).toBe("/status");
  expect(submitExample).toHaveBeenCalledWith({ data: { kind: "application" } });
  expect(sessionStorage.getItem("mai_demo_ref")).toBe(reference);
});
