import type { Metadata } from "next";
import Container from "@/components/container";
import Card from "@/components/card";
import series, { getSeriesEntries } from "@/data/series";

export const metadata: Metadata = {
  title: { absolute: "Series | Nikola Lazarov" },
  description: "Multi-part video series by Nikola Lazarov, with dev logs, design sessions, development sessions, assets and code snapshots.",
  openGraph: {
    title: "Series | Nikola Lazarov",
    description: "Multi-part video series by Nikola Lazarov, with dev logs, design sessions, development sessions, assets and code snapshots.",
    type: "website",
    url: "https://nikolalazarov.com/series",
  },
  twitter: {
    card: "summary",
    title: "Series | Nikola Lazarov",
    description: "Multi-part video series by Nikola Lazarov, with dev logs, design sessions, development sessions, assets and code snapshots.",
    creator: "@nikelaz",
  },
  alternates: {
    canonical: "/series",
  },
};

const SeriesIndex = () => {
  return (
    <Container>
      <section>
        <header className="flex flex-wrap justify-between items-center gap-4 md:gap-6 mb-12">
          <h1 className="leading-none">Series</h1>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {series.map((item) => {
            const entries = getSeriesEntries(item);
            const latest = entries[entries.length - 1];
            return (
              <Card key={item.slug}>
                {latest ? (
                  <Card.Image src={`https://i3.ytimg.com/vi/${latest.videoId}/maxresdefault.jpg`} alt={`${item.name} latest video thumbnail`} />
                ) : null}
                <Card.Content>
                  <Card.Link href={`/series/${item.slug}`}>{item.name}</Card.Link>
                  <p>{item.shortDescription}</p>
                  <p className="text-xs">{entries.length} videos</p>
                </Card.Content>
              </Card>
            );
          })}
        </div>
      </section>
    </Container>
  );
};

export default SeriesIndex;
