import type { Club, PublishedStory } from "@epl/core";
import Drawing from "./Drawing";
import StoryFace, { hasPicture } from "./StoryFace";

// The filed lead's picture: its drawing, else its own man or columnist, else none. Never another story's man
// (Craig, 30 Nov 2026: Brentford's Kayode stood over Everton and Liverpool's draw).

export default function SplashPicture({ story, clubs }: { story: PublishedStory; clubs: Map<number, Club> }) {
  if (story.image !== null) return <Drawing story={story} />;
  return hasPicture(story) ? <StoryFace story={story} clubs={clubs} rank="splash" /> : null;
}
