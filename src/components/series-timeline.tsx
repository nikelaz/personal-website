import { Fragment } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { seriesTracks, trackLabels, type ResolvedSeriesEntry } from "@/data/series";

type SeriesTimelineProps = Readonly<{
  seriesSlug: string;
  entries: ResolvedSeriesEntry[];
  activeSlug?: string;
}>;

const trackNodeClasses: Record<SeriesTrack, string> = {
  "episode": "bg-blue-600 text-white hover:bg-blue-500",
  "design-session": "bg-amber-500 text-neutral-950 hover:bg-amber-400",
  "development-session": "bg-green-600 text-white hover:bg-green-500",
};

const formatShortDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
};

// One horizontal lane per track; each column is a publish date, so entries
// released on the same day line up vertically across lanes.
const SeriesTimeline = (props: SeriesTimelineProps) => {
  const dates = Array.from(new Set(props.entries.map((entry) => entry.date)));
  const columnCount = Math.max(dates.length, 1);

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-700/50 bg-neutral-100 dark:bg-neutral-900 p-4">
      <div
        className="grid gap-x-2 gap-y-4 min-w-max"
        style={{ gridTemplateColumns: `10rem repeat(${columnCount}, minmax(5.5rem, 1fr))` }}
      >
        <div style={{ gridRow: 1, gridColumn: 1 }} />
        {dates.map((date, dateIndex) => (
          <div
            key={date}
            style={{ gridRow: 1, gridColumn: dateIndex + 2 }}
            className="text-xs text-center text-neutral-600 dark:text-neutral-400"
          >
            {formatShortDate(date)}
          </div>
        ))}

        {seriesTracks.map((track, trackIndex) => {
          const row = trackIndex + 2;
          const trackEntries = props.entries.filter((entry) => entry.track === track);

          return (
            <Fragment key={track}>
              <div style={{ gridRow: row, gridColumn: 1 }} className="flex items-center text-sm font-medium">
                {trackLabels[track].plural}
              </div>
              <div
                aria-hidden="true"
                style={{ gridRow: row, gridColumn: `2 / span ${columnCount}` }}
                className="self-center h-px bg-neutral-300 dark:bg-neutral-700"
              />
              {trackEntries.length === 0 ? (
                <div
                  style={{ gridRow: row, gridColumn: 2 }}
                  className="relative self-center justify-self-start text-xs text-neutral-500 bg-neutral-100 dark:bg-neutral-900 pr-2"
                >
                  Coming soon
                </div>
              ) : null}
              {dates.map((date, dateIndex) => {
                const cellEntries = trackEntries.filter((entry) => entry.date === date);
                if (cellEntries.length === 0) {
                  return null;
                }
                return (
                  <div
                    key={date}
                    style={{ gridRow: row, gridColumn: dateIndex + 2 }}
                    className="relative flex flex-col items-center justify-center gap-1"
                  >
                    {cellEntries.map((entry) => (
                      <Link
                        key={entry.slug}
                        href={`/series/${props.seriesSlug}/${entry.slug}`}
                        title={entry.title}
                        aria-current={entry.slug === props.activeSlug ? "page" : undefined}
                        className={clsx(
                          "rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors",
                          trackNodeClasses[track],
                          entry.slug === props.activeSlug && "ring-2 ring-offset-2 ring-neutral-900 dark:ring-white ring-offset-neutral-100 dark:ring-offset-neutral-900",
                        )}
                      >
                        {trackLabels[track].short} {entry.number}
                      </Link>
                    ))}
                  </div>
                );
              })}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default SeriesTimeline;
