import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/container";
import Breadcrumbs from "@/components/breadcrumbs";
import SeriesTimeline from "@/components/series-timeline";
import SeriesEntryCard from "@/components/series-entry-card";
import series, { getSeries, getSeriesEntries, seriesTracks, trackLabels } from "@/data/series";

export const dynamicParams = false;

export const generateStaticParams = async () => {
  return series.map((item) => ({
    slug: item.slug,
  }));
};

type SeriesPageProps = Readonly<{
  params: Promise<{
    slug: string;
  }>;
}>;

export const generateMetadata = async (props: SeriesPageProps): Promise<Metadata> => {
  const { slug } = await props.params;
  const item = getSeries(slug);

  if (!item) {
    return {
      title: "Series Not Found",
      description: "The requested series could not be found.",
    };
  }

  return {
    title: `${item.name} - Nikola Lazarov`,
    description: item.shortDescription,
    openGraph: {
      title: item.name,
      description: item.shortDescription,
      type: "website",
      url: `https://nikolalazarov.com/series/${item.slug}`,
    },
    twitter: {
      card: "summary",
      title: item.name,
      description: item.shortDescription,
      creator: "@nikelaz",
    },
    alternates: {
      canonical: `/series/${item.slug}`,
    },
  };
};

const SeriesPage = async (props: SeriesPageProps) => {
  const { slug } = await props.params;
  const item = getSeries(slug);

  if (!item) {
    return notFound();
  }

  const entries = getSeriesEntries(item);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWorkSeries",
    "name": item.name,
    "description": item.shortDescription,
    "url": `https://nikolalazarov.com/series/${item.slug}`,
    "author": {
      "@type": "Person",
      "name": "Nikola Lazarov",
      "url": "https://nikolalazarov.com"
    },
    "hasPart": entries.map((entry) => ({
      "@type": "VideoObject",
      "name": entry.video.title,
      "description": entry.video.summary,
      "thumbnailUrl": `https://i3.ytimg.com/vi/${entry.videoId}/maxresdefault.jpg`,
      "uploadDate": entry.date,
      "embedUrl": `https://www.youtube.com/embed/${entry.videoId}`,
      "url": `https://nikolalazarov.com/series/${item.slug}/${entry.slug}`,
    })),
  };

  return (
    <Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />
      <section className="flex flex-col gap-12">
        <header className="flex flex-col gap-4 max-w-3xl">
          <Breadcrumbs items={[{ label: "Series", href: "/series" }, { label: item.name }]} />
          <h1 className="leading-none mb-0">{item.name}</h1>
          {item.description.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </header>

        <section className="flex flex-col gap-4">
          <h2 className="mb-0">Timeline</h2>
          <SeriesTimeline seriesSlug={item.slug} entries={entries} />
        </section>

        {seriesTracks.map((track) => {
          const trackEntries = entries.filter((entry) => entry.track === track);
          return (
            <section key={track} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="mb-0">{trackLabels[track].plural}</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">{trackLabels[track].description}</p>
              </div>
              {trackEntries.length ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {trackEntries.map((entry) => (
                    <SeriesEntryCard key={entry.slug} seriesSlug={item.slug} entry={entry} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Coming soon.</p>
              )}
            </section>
          );
        })}
      </section>
    </Container>
  );
};

export default SeriesPage;
