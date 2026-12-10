import { HeartPlus, ListPlus, Play, X } from "lucide-react";
import Image from "next/image";
import SpotifyTrackLink from "@/components/ui/SpotifyTrackLink";
import type { EnrichedTrack } from "@/hooks/useSpotifyLibrary";
import type {
  ClusterProfile,
  CandidateSaveState,
  DiscoveryCandidate,
} from "@/types/network";

interface SongInspectorProps {
  activeTrack: EnrichedTrack;
  candidate?: DiscoveryCandidate;
  candidateSaveState?: CandidateSaveState;
  cluster?: ClusterProfile;
  isSelected: boolean;
  isDiscovering?: boolean;
  onAddCandidateToPlaylist?: (candidate: DiscoveryCandidate) => void;
  onClear: () => void;
  onDismissCandidate?: (trackId: string) => void;
  onPlaySong?: (track: EnrichedTrack) => boolean | Promise<boolean>;
  onQueueSong?: (track: EnrichedTrack) => void | Promise<void>;
  onSaveCandidate?: (candidate: DiscoveryCandidate) => void;
}

export default function SongInspector({
  activeTrack,
  candidate,
  candidateSaveState,
  cluster,
  isSelected,
  isDiscovering,
  onAddCandidateToPlaylist,
  onClear,
  onDismissCandidate,
  onPlaySong,
  onQueueSong,
  onSaveCandidate,
}: SongInspectorProps) {
  const imageUrl =
    activeTrack.album.images[1]?.url ??
    activeTrack.album.images[0]?.url ??
    activeTrack.album.images[2]?.url;

  return (
    <div className="absolute bottom-3 left-3 right-16 z-10 max-h-[55%] max-w-md overflow-y-auto rounded-xl border border-white/10 bg-black/85 p-3 shadow-xl backdrop-blur-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          {imageUrl && (
            <Image
              alt={`${activeTrack.album.name} cover`}
              className="h-16 w-16 shrink-0 rounded-lg object-cover ring-1 ring-white/10"
              height={64}
              src={imageUrl}
              width={64}
            />
          )}
          <div className="min-w-0 pt-0.5">
            <p className="truncate text-sm font-semibold text-white">
              {activeTrack.name}
            </p>
            <p className="truncate text-xs text-zinc-400">
              {activeTrack.artists.map((artist) => artist.name).join(", ")}
            </p>
            {cluster && (
              <p
                className="mt-1 text-[11px] font-medium"
                style={{ color: cluster.color }}
              >
                {cluster.label}
              </p>
            )}
            {candidate && (
              <p className="mt-1 text-[11px] font-medium text-yellow-400">
                New candidate · {candidate.confidence} confidence
              </p>
            )}
            {activeTrack.genres.length > 0 && (
              <p className="mt-1 truncate text-[11px] text-zinc-500">
                {activeTrack.genres.slice(0, 3).join(" · ")}
              </p>
            )}
          </div>
        </div>
        {isSelected && (
          <button
            type="button"
            onClick={onClear}
            className="rounded-full p-1 text-zinc-500 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Clear selected song"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-1">
        <SpotifyTrackLink track={activeTrack} />
      </div>

      {candidate && (
        <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">
          {candidate.proposal.reason}
        </p>
      )}

      {isSelected && (
        <div className="mt-3 flex flex-wrap gap-2">
          {onPlaySong && (
            <button
              type="button"
              onClick={() => onPlaySong(activeTrack)}
              disabled={Boolean(candidate && isDiscovering)}
              className="inline-flex items-center gap-2 rounded-full bg-green-500 px-3 py-1.5 text-xs font-semibold text-black transition-colors hover:bg-green-400 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              Play song
            </button>
          )}
          {onQueueSong && (
            <button
              aria-label={`Add ${activeTrack.name} to the Spotify queue`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:bg-white/10"
              onClick={() => onQueueSong(activeTrack)}
              type="button"
            >
              <ListPlus className="h-3.5 w-3.5" />
              Queue
            </button>
          )}
          {candidate && (
            <>
              {onSaveCandidate && (
                <button
                  type="button"
                  onClick={() => onSaveCandidate(candidate)}
                  disabled={
                    isDiscovering ||
                    candidateSaveState === "saving" ||
                    candidateSaveState === "saved" ||
                    candidateSaveState === "reauthorize"
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10 disabled:opacity-50"
                >
                  <HeartPlus className="h-3.5 w-3.5" />
                  {candidateSaveState === "saving"
                    ? "Adding…"
                    : candidateSaveState === "saved"
                      ? "In Liked Songs"
                      : candidateSaveState === "reauthorize"
                        ? "Sign in again"
                        : candidateSaveState === "error"
                          ? "Retry Liked songs"
                          : "Liked songs"}
                </button>
              )}
              {onAddCandidateToPlaylist && (
                <button
                  type="button"
                  onClick={() => onAddCandidateToPlaylist(candidate)}
                  disabled={isDiscovering}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10 disabled:opacity-50"
                >
                  <ListPlus className="h-3.5 w-3.5" /> Endless Songs Playlist
                </button>
              )}
              {onDismissCandidate && (
                <button
                  type="button"
                  onClick={() => onDismissCandidate(candidate.track.id)}
                  disabled={isDiscovering}
                  className="rounded-full px-3 py-1.5 text-xs text-zinc-500 hover:bg-white/10 hover:text-white disabled:opacity-50"
                >
                  Dismiss
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
