import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { normalizeSpotifyId } from "@/lib/spotifyValidation";

export function SpotifyLogo({ decorative = false }: { decorative?: boolean }) {
  return (
    <Image
      alt={decorative ? "" : "Spotify"}
      className="h-auto shrink-0"
      height={22}
      src="/spotify-logo-white.svg"
      width={80}
    />
  );
}

interface SpotifyTrackLinkProps {
  track: { id: string; name: string };
}

export default function SpotifyTrackLink({ track }: SpotifyTrackLinkProps) {
  const trackId = normalizeSpotifyId(track.id);

  if (!trackId) return <SpotifyLogo />;

  return (
    <a
      aria-label={`Open ${track.name} on Spotify (opens in a new tab)`}
      className="inline-flex min-h-11 w-fit shrink-0 items-center gap-3 rounded-md px-3 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
      href={`https://open.spotify.com/track/${trackId}`}
      rel="noopener noreferrer"
      target="_blank"
      title="Open on Spotify"
    >
      <SpotifyLogo decorative />
      <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0" />
    </a>
  );
}
