function SoundCloudEmbed2({ url }: { url: string | null }) {
  if (!url) return null;

  const embedUrl = new URL(
    "https://w.soundcloud.com/player/"
  );

  embedUrl.searchParams.set("url", url);
  embedUrl.searchParams.set("color", "#ff5500");
  embedUrl.searchParams.set("auto_play", "false");
  embedUrl.searchParams.set("hide_related", "false");
  embedUrl.searchParams.set("show_comments", "true");
  embedUrl.searchParams.set("show_user", "true");
  embedUrl.searchParams.set("show_reposts", "false");
  embedUrl.searchParams.set("show_teaser", "true");

  return (
    <iframe
      width="100%"
      height="15%"
      scrolling="no"
      frameBorder="no"
      allow="autoplay; encrypted-media"
      src={embedUrl.toString()}
      title="SoundCloud player"
    />
  );
}

export default SoundCloudEmbed2;