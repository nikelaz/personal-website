import rockstorm from "./series/rockstorm";
import videos from "./videos";

export type ResolvedSeriesEntry = SeriesEntry & {
  slug: string;
  date: string;
  video: Video;
};

const series: Series[] = [
  rockstorm,
];

export const seriesTracks: SeriesTrack[] = ["episode", "design-session", "development-session"];

export const trackLabels: Record<SeriesTrack, { singular: string; plural: string; short: string; description: string }> = {
  "episode": {
    singular: "Main Series",
    plural: "Main Series",
    short: "Ep",
    description: "Short dev logs with motion graphics that summarize the progress.",
  },
  "design-session": {
    singular: "Design Session",
    plural: "Design Sessions",
    short: "Design",
    description: "Long-form sessions drawing and designing assets with a tablet in Figma and other design software.",
  },
  "development-session": {
    singular: "Development Session",
    plural: "Development Sessions",
    short: "Dev",
    description: "Long-form sessions writing the game's code.",
  },
};

export const getSeries = (slug: string) => {
  return series.find((item) => item.slug === slug);
};

export const getEpisodeLabel = (entry: SeriesEntry) => {
  return `Episode ${entry.number}`;
};

export const getEntryLabel = (entry: SeriesEntry) => {
  return `${trackLabels[entry.track].singular} · ${getEpisodeLabel(entry)}`;
};

// Entries joined with their videos, sorted chronologically. Throws at build
// time when an entry points to a missing or undated video.
export const getSeriesEntries = (item: Series): ResolvedSeriesEntry[] => {
  const resolved = item.entries.map((entry) => {
    const video = videos.find((candidate) => candidate.id === entry.videoId);
    if (!video) {
      throw new Error(`Series "${item.slug}": no video with id "${entry.videoId}" in src/data/videos.ts`);
    }
    if (!video.date) {
      throw new Error(`Series "${item.slug}": video "${entry.videoId}" has no date`);
    }
    return {
      ...entry,
      slug: `${entry.track}-${entry.number}`,
      date: video.date,
      video,
    };
  });

  return resolved.sort((a, b) => {
    if (a.date !== b.date) {
      return a.date < b.date ? -1 : 1;
    }
    if (a.track !== b.track) {
      return seriesTracks.indexOf(a.track) - seriesTracks.indexOf(b.track);
    }
    return a.number - b.number;
  });
};

export default series;
