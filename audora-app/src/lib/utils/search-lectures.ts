import { getLectures } from "@/lib/actions/lecture/getLectures";
import { Lecture } from "@/lib/models/Lecture";
import Fuse from "fuse.js";
import { fetchTranscriptText } from "./fetch-lecture-text";

interface LectureWithText extends Lecture {
  textContent?: string;
}

const searchLectures = async (query: string) => {
  if (!query.trim()) {
    return [];
  }

  const res = await getLectures();
  const all_lectures = res.data || [];

  // Fetch text content for lectures that have textUrl
  const lecturesWithText: LectureWithText[] = await Promise.all(
    all_lectures.map(async (lecture: Lecture) => {
      let textContent = "";
      if (lecture.textUrl) {
        textContent = (await fetchTranscriptText(lecture.textUrl)) ?? "";
      }
      return {
        ...lecture,
        textContent,
      };
    })
  );

  console.log("Lectures with text content:", lecturesWithText);

  // Configure Fuse.js for fuzzy searching
  const fuseOptions = {
    keys: [
      {
        name: "topic",
        weight: 0.7, // Higher weight for topic matches
      },
      {
        name: "textContent",
        weight: 0.3, // Lower weight for text content matches
      },
    ],
    threshold: 0.4, // Lower threshold = more strict matching (0 = exact, 1 = match anything)
    distance: 100, // Maximum distance characters can be from each other
    minMatchCharLength: 2, // Minimum character length for a match
    includeScore: true,
    includeMatches: true,
    ignoreLocation: true, // Don't care about where in the text the match occurs
  };

  const fuse = new Fuse(lecturesWithText, fuseOptions);
  const fuseResults = fuse.search(query);

  // Extract the actual lecture objects and sort by score (lower score = better match)
  const results = fuseResults
    .map((result) => ({
      ...result.item,
      score: result.score,
      matches: result.matches,
    }))
    .sort((a, b) => (a.score || 0) - (b.score || 0));

  return results;
};

export default searchLectures;
