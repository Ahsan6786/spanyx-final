'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AccessibleVideoPlayerProps {
  src: string;
  poster: string;
  captions?: string;
  title: string;
  autoPlayMutedPreview?: boolean;
}

export default function AccessibleVideoPlayer({
  src,
  poster,
  captions,
  title,
  autoPlayMutedPreview = false,
}: AccessibleVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (autoPlayMutedPreview) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const saveData = Boolean(
        (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
          ?.saveData
      );
      if (!reduced && !saveData) {
        video.muted = true;
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  }, [autoPlayMutedPreview]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !video.textTracks || video.textTracks.length === 0) return;
    video.textTracks[0].mode = captionsOn ? 'showing' : 'hidden';
  }, [captionsOn]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const nextTime = (Number(e.target.value) / 100) * duration;
    video.currentTime = nextTime;
    setProgress(Number(e.target.value));
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div ref={containerRef} className="spx-player" aria-label={title}>
      <video
        ref={videoRef}
        className="spx-player-video"
        src={src}
        poster={poster}
        muted={isMuted}
        loop={autoPlayMutedPreview}
        playsInline
        preload="none"
        onTimeUpdate={() => {
          const video = videoRef.current;
          if (!video || !video.duration) return;
          setDuration(video.duration);
          setProgress((video.currentTime / video.duration) * 100);
        }}
        onLoadedMetadata={() => {
          const video = videoRef.current;
          if (video?.duration) setDuration(video.duration);
        }}
        onEnded={() => setIsPlaying(false)}
      >
        {captions && (
          <track
            kind="captions"
            src={captions}
            srcLang="en"
            label="English captions"
            default
          />
        )}
      </video>

      <div className="spx-player-controls" role="group" aria-label="Video controls">
        <button
          type="button"
          className="spx-player-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={handleScrub}
          className="spx-player-scrub"
          aria-label="Seek video"
        />

        <button
          type="button"
          className="spx-player-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? 'Unmute' : 'Mute'}
        </button>

        {captions && (
          <button
            type="button"
            className="spx-player-btn"
            onClick={() => setCaptionsOn((prev) => !prev)}
            aria-pressed={captionsOn}
            aria-label={captionsOn ? 'Hide captions' : 'Show captions'}
          >
            CC
          </button>
        )}

        <button
          type="button"
          className="spx-player-btn"
          onClick={toggleFullscreen}
          aria-label="Toggle fullscreen"
        >
          Full
        </button>
      </div>
    </div>
  );
}
