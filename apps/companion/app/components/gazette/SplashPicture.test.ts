import { describe, expect, it, vi } from "vitest";
import type { PublishedStory } from "@epl/core";

vi.mock("./Drawing", () => ({ default: function Drawing() {} }));
vi.mock("./StoryFace", () => ({
  default: function StoryFace() {},
  hasPicture: (story: PublishedStory) => story.face !== null,
}));

import SplashPicture from "./SplashPicture";

/** A man a story is about. */
const MAN = { code: 1, name: "X", clubId: 1, position: "M" };

/** A lead with or without a drawing and a face of its own. */
const story = (image: string | null, face: PublishedStory["face"]) => ({ image, face }) as PublishedStory;

/** The component a lead's picture draws, or null. */
const drawn = (lead: PublishedStory) => (SplashPicture({ story: lead, clubs: new Map() }) as { type: { name: string } } | null)?.type.name ?? null;

describe("the lead's picture", () => {
  it("prints its drawing first", () => {
    expect(drawn(story("art.png", MAN))).toBe("Drawing");
  });

  it("prints the man it is about", () => {
    expect(drawn(story(null, MAN))).toBe("StoryFace");
  });

  // Craig, 30 Nov 2026: Brentford's Kayode stood over "Everton and Liverpool drew 1-1", borrowed from the desk's lead.
  it("prints nothing rather than another story's man", () => {
    expect(drawn(story(null, null))).toBeNull();
  });
});
