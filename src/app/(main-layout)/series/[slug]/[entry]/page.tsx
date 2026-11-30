import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/container";
import Breadcrumbs from "@/components/breadcrumbs";
import Button from "@/components/button";
import Tag from "@/components/tag";
import SeriesTimeline from "@/components/series-timeline";
import { trackTagColors } from "@/components/series-entry-card";
import series, { getEntryLabel, getEpisodeLabel, getSeries, getSeriesEntries, trackLabels } from "@/data/series";

export const dynamicParams = false;

export const generateStaticParams = async () => {
  return series.flatMap((item) => getSeriesEntries(item).map((entry) => ({
    slug: item.slug,
    entry: entry.slug,
  })));
};

type SeriesEntryPageProps = Readonly<{
  params: Promise<{
    slug: string;
    entry: string;
  }>;
}>;

const findEntry = (seriesSlug: string, entrySlug: string) => {
  const item = getSeries(seriesSlug);
  if (!item) {
    return undefined;
  }
  const entries = getSeriesEntries(item);
  const entry = entries.find((candidate) => candidate.slug === entrySlug);
  if (!entry) {
    return undefined;
  }
  return { item, entries, entry };
};

export const generateMetadata = async (props: SeriesEntryPageProps): Promise<Metadata> => {
  const params = await props.params;
  const found = findEntry(params.slug, params.entry);

  if (!found) {
    return {
      title: "Video Not Found",
      description: "The requested video could not be found.",
    };
  }

  const title = `${found.entry.title} - ${found.item.name} ${getEntryLabel(found.entry)}`;

  return {
    title,
    description: found.entry.video.summary,
    openGraph: {
      title,
      description: found.entry.video.summary,
      type: "video.episode",
      url: `https://nikolalazarov.com/series/${found.item.slug}/${found.entry.slug}`,
      images: [
        {
          url: `https://i3.ytimg.com/vi/${found.entry.videoId}/maxresdefault.jpg`,
          width: 1280,
          height: 720,
          alt: `${found.entry.title} video thumbnail`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: found.entry.video.summary,
      creator: "@nikelaz",
    },
    alternates: {
      canonical: `/series/${found.item.slug}/${found.entry.slug}`,
    },
  };
};

const SeriesEntryPage = async (props: SeriesEntryPageProps) => {
  const params = await props.params;
  const found = findEntry(params.slug, params.entry);

  if (!found) {
    return notFound();
  }

  const { item, entries, entry } = found;
  const trackEntries = entries.filter((candidate) => candidate.track === entry.track);
  const trackIndex = trackEntries.findIndex((candidate) => candidate.slug === entry.slug);
  const previous = trackEntries[trackIndex - 1];
  const next = trackEntries[trackIndex + 1];

  const assetDownloads = (entry.downloads || []).filter((download) => download.kind === "assets");
  const codeDownloads = (entry.downloads || []).filter((download) => download.kind === "code");

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": entry.video.title,
    "description": entry.video.summary,
    "thumbnailUrl": `https://i3.ytimg.com/vi/${entry.videoId}/maxresdefault.jpg`,
    "uploadDate": entry.date,
    "embedUrl": `https://www.youtube.com/embed/${entry.videoId}`,
    "url": `https://youtu.be/${entry.videoId}`,
    "partOfSeries": {
      "@type": "CreativeWorkSeries",
      "name": item.name,
      "url": `https://nikolalazarov.com/series/${item.slug}`,
    },
  };

  return (
    <Container variant="narrow">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />
      <article className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <Breadcrumbs items={[
            { label: "Series", href: "/series" },
            { label: item.name, href: `/series/${item.slug}` },
            { label: getEntryLabel(entry) },
          ]} />
          <div className="flex items-center gap-3 flex-wrap text-sm text-neutral-600 dark:text-neutral-300">
            <Tag color={trackTagColors[entry.track]}>{trackLabels[entry.track].singular}</Tag>
            <Tag color={trackTagColors[entry.track]}>{getEpisodeLabel(entry)}</Tag>
            <span>{new Date(entry.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</span>
          </div>
          <h1 className="mb-0">{entry.title}</h1>
        </header>

        <div className="relative w-full aspect-video">
          <iframe
            className="absolute inset-0 w-full h-full rounded-lg"
            src={`https://www.youtube.com/embed/${entry.videoId}`}
            title={entry.video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <p>{entry.video.summary}</p>
        {entry.notes?.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        {assetDownloads.length ? (
          <section className="flex flex-col gap-3">
            <h2 className="mb-0">Assets</h2>
            <ul className="flex flex-col gap-2 list-none p-0 m-0">
              {assetDownloads.map((download) => (
                <li key={download.href} className="flex items-center justify-between gap-4 flex-wrap rounded-lg border border-neutral-200 dark:border-neutral-700/50 bg-neutral-100 dark:bg-neutral-900 px-4 py-3">
                  <span className="text-sm">
                    {download.label}
                    {download.size ? <span className="text-neutral-500"> · {download.size}</span> : null}
                  </span>
                  <Button href={download.href} download variant="secondary">Download</Button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {codeDownloads.length ? (
          <section className="flex flex-col gap-3">
            <h2 className="mb-0">Code Snapshot</h2>
            <p className="text-sm">The game&apos;s source code as it was at the end of this session.</p>
            <div className="flex items-center gap-3 flex-wrap">
              {codeDownloads.map((download) => (
                <Button key={download.href} href={download.href} download>
                  {download.label}{download.size ? ` (${download.size})` : ""}
                </Button>
              ))}
            </div>
          </section>
        ) : null}

        {previous || next ? (
          <nav aria-label={`${getEntryLabel(entry)} navigation`} className="flex justify-between gap-3 flex-wrap">
            {previous ? (
              <Button href={`/series/${item.slug}/${previous.slug}`} variant="secondary">← {getEpisodeLabel(previous)}</Button>
            ) : <span />}
            {next ? (
              <Button href={`/series/${item.slug}/${next.slug}`} variant="secondary">{getEpisodeLabel(next)} →</Button>
            ) : null}
          </nav>
        ) : null}

        <section className="flex flex-col gap-3">
          <h2 className="mb-0">The Whole Series</h2>
          <SeriesTimeline seriesSlug={item.slug} entries={entries} activeSlug={entry.slug} />
        </section>
      </article>
    </Container>
  );
};

export default SeriesEntryPage;
