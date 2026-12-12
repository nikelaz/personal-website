import type { Metadata } from "next";
import Container from "@/components/container";
import Card from "@/components/card";
import Tag from "@/components/tag";
import talks from "@/data/talks";

const title = "Conference Talks";
const description = "Conference talks by Nikola Lazarov on cross-platform UI and software engineering. Watch the recordings and read what each talk covers.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Nikola Lazarov", "conference talks", "cross-platform UI", "software engineering talks"],
  openGraph: {
    title: `${title} - Nikola Lazarov`,
    description,
    type: "website",
    url: "https://nikolalazarov.com/talks",
  },
  twitter: {
    card: "summary",
    title: `${title} - Nikola Lazarov`,
    description,
    creator: "@nikelaz",
  },
  alternates: {
    canonical: "/talks",
  },
};

const Talks = () => {
  return (
    <Container>
      <section>
        <header className="flex flex-wrap justify-between items-center gap-4 md:gap-6 mb-12">
          <h1 className="leading-none">Talks</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {talks.map((talk, index) => (
            <Card key={talk.slug}>
              <Card.Image src={`https://i3.ytimg.com/vi/${talk.id}/maxresdefault.jpg`} loading={index < 6 ? "eager" : "lazy"} alt={`${talk.title} video thumbnail`} />
              <Card.Content>
                {talk.tags ? (
                  <div className="flex items-center gap-2 flex-wrap">
                    {talk.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                ) : null}
                <Card.Link href={`/talks/${talk.slug}`}>{talk.title}</Card.Link>
                <p>{talk.summary}</p>
                {talk.event ? <p className="text-xs">{talk.event}</p> : null}
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>
    </Container>
  );
};

export default Talks;
