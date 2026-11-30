import { describe, expect, it, vi } from "vitest";

vi.mock("../../squad/SignIn", () => ({ default: function SignIn() {} }));
vi.mock("../../components/shell/PageHeader", () => ({ default: function PageHeader() {} }));

import SignInPage from "./page";
import { SCOUT } from "../../titles";

/** The page's elements by component name, for a query. */
async function drawn(next?: string): Promise<Record<string, Record<string, unknown>>> {
  const page = (await SignInPage({ searchParams: Promise.resolve({ next }) })) as { props: { children: unknown[] } };
  return Object.fromEntries(
    page.props.children.map((child) => {
      const element = child as { type: { name: string }; props: Record<string, unknown> };
      return [element.type.name, element.props];
    }),
  );
}

describe("Data's sign-in", () => {
  it("wears Data's name and carries the page asked for", async () => {
    const page = await drawn("/players/stats");
    expect(page.PageHeader.title).toBe(SCOUT);
    expect(page.SignIn.next).toBe("/players/stats");
  });

  it("drops a `next` outside the player section", async () => {
    expect((await drawn("https://evil.example")).SignIn.next).toBeUndefined();
  });
});
