import { describe, expect, it, vi } from "vitest";

const reads = vi.hoisted(() => ({ signedIn: vi.fn() }));
vi.mock("../session", () => ({ signedIn: reads.signedIn }));
vi.mock("next/navigation", () => ({
  redirect: (to: string) => {
    throw new Error(`redirect ${to}`);
  },
}));
vi.mock("./SquadIndex", () => ({ default: function SquadIndex() {} }));
vi.mock("../league/SectionNav", () => ({ default: () => null }));

import SquadsPage from "./page";
import SquadIndex from "./SquadIndex";
import { signInFor } from "../playersGate";

/** The page's props for a query. */
const props = (query: { next?: string }) => ({ searchParams: Promise.resolve(query) });


// 17 Nov 2026: crawlers followed the player gate to /squad and paid a Fantrax read each.
describe("the player gate's landing", () => {
  // 30 Nov 2026: signing in here lit Draft on the rail, so the gate signs in under Data; old links follow it there.
  it("forwards a signed-out reader the gate sent to Data's sign-in, reading no league", async () => {
    reads.signedIn.mockResolvedValue(false);
    await expect(SquadsPage(props({ next: "/players/stats" }))).rejects.toThrow(`redirect ${signInFor("/players/stats")}`);
  });

  it("draws the squads for a signed-in reader, even with a page to return to", async () => {
    reads.signedIn.mockResolvedValue(true);
    expect(((await SquadsPage(props({ next: "/players" }))) as { type: unknown }).type).toBe(SquadIndex);
  });

  it("draws the squads for a plain visit, signed out or not", async () => {
    reads.signedIn.mockResolvedValue(false);
    expect(((await SquadsPage(props({}))) as { type: unknown }).type).toBe(SquadIndex);
  });

  it("draws the squads when `next` points anywhere but the player section", async () => {
    reads.signedIn.mockResolvedValue(false);
    expect(((await SquadsPage(props({ next: "https://evil.example" }))) as { type: unknown }).type).toBe(SquadIndex);
  });
});
