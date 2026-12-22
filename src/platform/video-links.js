const EMBED_HOSTS = new Set(['www.youtube.com', 'youtube.com', 'youtu.be', 'www.youtu.be', 'player.vimeo.com', 'vimeo.com', 'www.vimeo.com']);

export function getVideoEmbedUrl(item) {
  if (!item) return null;

  // Prefer an explicit provider player URL. The publisher page URL is metadata only;
  // it must never be opened as an External video destination.
  if (item.embedUrl) {
    try {
      const embed = new URL(item.embedUrl);
      if (embed.protocol === 'https:' && ['www.youtube.com', 'youtube.com', 'www.youtube-nocookie.com', 'youtube-nocookie.com', 'player.vimeo.com'].includes(embed.hostname.toLowerCase())) return embed.toString();
    } catch { /* Fall through to a provider-derived official embed URL. */ }
  }

  if (!item.url) return null;
  let source;
  try { source = new URL(item.url); } catch { return null; }
  if (!['https:', 'http:'].includes(source.protocol) || !EMBED_HOSTS.has(source.hostname.toLowerCase())) return null;

  const host = source.hostname.toLowerCase();
  if (host.includes('youtube.com') || host.includes('youtu.be')) {
    const id = source.searchParams.get('v')
      || source.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1]
      || source.pathname.match(/^\/([^/?]+)/)?.[1];
    return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null;
  }

  if (host === 'vimeo.com' || host === 'www.vimeo.com' || host === 'player.vimeo.com') {
    const id = source.pathname.match(/\/(?:video\/)?(\d+)(?:$|\/)/)?.[1];
    return id ? `https://player.vimeo.com/video/${id}` : null;
  }
  return null;
}

export function buildVideoPlayerUrl(item) {
  const embed = getVideoEmbedUrl(item);
  if (!embed) return null;
  const url = new URL(embed);
  url.searchParams.set('playsinline', '1');
  url.searchParams.set('autoplay', '1');
  if (url.hostname.includes('youtube')) url.searchParams.set('rel', '0');
  if (url.hostname === 'player.vimeo.com') url.searchParams.set('dnt', '1');
  return url.toString();
}


// Direct media files play in the app's native HTML5 video element.
export function getDirectVideoUrl(item) {
  if (!item) return null;
  const candidate = item.directUrl || item.videoUrl || item.url;
  if (!candidate) return null;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:') return null;
    const path = parsed.pathname.toLowerCase();
    return ['.mp4', '.m4v', '.webm', '.ogv'].some(extension => path.endsWith(extension)) ? parsed.toString() : null;
  } catch { return null; }
}
