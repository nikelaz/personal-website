import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/container";
import Breadcrumbs from "@/components/breadcrumbs";
import Tag from "@/components/tag";
import talks from "@/data/talks";

export const dynamicParams = false;

export const generateStaticParams = async () => {
  return talks.map((talk) => ({ slug: talk.slug }));
};

type TalkPageProps = Readonly<{
  params: Promise<{
    slug: string;
  }>;
}>;

export const generateMetadata = async (props: TalkPageProps): Promise<Metadata> => {
  const params = await props.params;
  const talk = talks.find((candidate) => candidate.slug === params.slug);

  if (!talk) {
    return {
      title: "Talk Not Found",
      description: "The requested talk could not be found.",
    };
  }

  return {
    title: talk.title,
    description: talk.summary,
    keywords: talk.keywords,
    authors: [{ name: "Nikola Lazarov" }],
    openGraph: {
      title: `${talk.title} - Nikola Lazarov`,
      siteName: "Nikola Lazarov",
      locale: "en_US",
      description: talk.summary,
      type: "video.other",
      ...(talk.date ? { releaseDate: talk.date } : {}),
      videos: [
        {
          url: `https://www.youtube.com/embed/${talk.id}`,
          secureUrl: `https://www.youtube.com/embed/${talk.id}`,
          type: "text/html",
          width: 1280,
          height: 720,
        },
      ],
      url: `https://nikolalazarov.com/talks/${talk.slug}`,
      images: [
        {
          url: `https://i3.ytimg.com/vi/${talk.id}/maxresdefault.jpg`,
          width: 1280,
          height: 720,
          alt: `${talk.title} video thumbnail`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${talk.title} - Nikola Lazarov`,
      description: talk.summary,
      creator: "@nikelaz",
    },
    alternates: {
      canonical: `/talks/${talk.slug}`,
    },
  };
};

const TalkPage = async (props: TalkPageProps) => {
  const params = await props.params;
  const talk = talks.find((candidate) => candidate.slug === params.slug);

  if (!talk) {
    return notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": talk.title,
    "description": talk.summary,
    "thumbnailUrl": `https://i3.ytimg.com/vi/${talk.id}/maxresdefault.jpg`,
    "embedUrl": `https://www.youtube.com/embed/${talk.id}`,
    "url": `https://nikolalazarov.com/talks/${talk.slug}`,
    "contentUrl": `https://youtu.be/${talk.id}`,
    "inLanguage": "en",
    "keywords": talk.keywords?.join(", "),
    "author": {
      "@type": "Person",
      "name": "Nikola Lazarov",
      "url": "https://nikolalazarov.com",
    },
    ...(talk.date ? { "uploadDate": talk.date } : {}),
  };

  return (
    <Container variant="narrow">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <article className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <Breadcrumbs items={[
            { label: "Talks", href: "/talks" },
            { label: talk.title },
          ]} />
          <div className="flex items-center gap-3 flex-wrap text-sm text-neutral-600 dark:text-neutral-300">
            {talk.tags?.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
            {talk.event ? <span>{talk.event}</span> : null}
            {talk.date ? (
              <span>{new Date(talk.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</span>
            ) : null}
          </div>
          <h1 className="mb-0">{talk.title}</h1>
        </header>

        <div className="relative w-full aspect-video">
          <iframe
            className="absolute inset-0 w-full h-full rounded-lg"
            src={`https://www.youtube.com/embed/${talk.id}`}
            title={talk.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <p>{talk.summary}</p>
        {talk.description?.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>
    </Container>
  );
};

export default TalkPage;
