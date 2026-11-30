import Card from "@/components/card";
import Tag, { type TagColor } from "@/components/tag";
import { getEpisodeLabel, trackLabels, type ResolvedSeriesEntry } from "@/data/series";

type SeriesEntryCardProps = Readonly<{
  seriesSlug: string;
  entry: ResolvedSeriesEntry;
}>;

export const trackTagColors: Record<SeriesTrack, TagColor> = {
  "episode": "blue",
  "design-session": "amber",
  "development-session": "green",
};

const SeriesEntryCard = (props: SeriesEntryCardProps) => {
  const { entry } = props;
  const hasDownloads = Boolean(entry.downloads?.length);

  return (
    <Card>
      <Card.Image src={`https://i3.ytimg.com/vi/${entry.videoId}/maxresdefault.jpg`} loading="lazy" alt={`${entry.title} video thumbnail`} />
      <Card.Content>
        <div className="flex items-center gap-2 flex-wrap">
          <Tag color={trackTagColors[entry.track]}>{trackLabels[entry.track].singular}</Tag>
          <Tag color={trackTagColors[entry.track]}>{getEpisodeLabel(entry)}</Tag>
          {hasDownloads ? <Tag>Downloads</Tag> : null}
        </div>
        <Card.Link href={`/series/${props.seriesSlug}/${entry.slug}`}>{entry.title}</Card.Link>
        <p>{entry.video.summary}</p>
      </Card.Content>
    </Card>
  );
};

export default SeriesEntryCard;
