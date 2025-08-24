import { useEffect } from "react";

export function useMediaPreload(src: string | undefined, isVisible: boolean, type: "video" | "image" | "audio") {
  useEffect(() => {
    if (!src || !isVisible) return;

    // Preload media when visible
    if (type === "image") {
      const img = new Image();
      img.src = src;
    } else if (type === "video") {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.src = src;
    } else if (type === "audio") {
      const audio = document.createElement("audio");
      audio.preload = "metadata";
      audio.src = src;
    }
  }, [src, isVisible, type]);
}

// Global media manager to ensure only one media plays at a time
class MediaManager {
  private currentMedia: HTMLMediaElement | null = null;
  private listeners: Set<(media: HTMLMediaElement | null) => void> = new Set();

  play(media: HTMLMediaElement) {
    if (this.currentMedia && this.currentMedia !== media) {
      this.currentMedia.pause();
    }
    this.currentMedia = media;
    this.notifyListeners();
  }

  pause(media: HTMLMediaElement) {
    if (this.currentMedia === media) {
      this.currentMedia = null;
      this.notifyListeners();
    }
  }

  subscribe(callback: (media: HTMLMediaElement | null) => void) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notifyListeners() {
    this.listeners.forEach(callback => callback(this.currentMedia));
  }

  getCurrentMedia() {
    return this.currentMedia;
  }
}

export const mediaManager = new MediaManager();

export function useMediaManager(mediaRef: React.RefObject<HTMLMediaElement>) {
  useEffect(() => {
    const media = mediaRef.current;
    if (!media) return;

    const handlePlay = () => mediaManager.play(media);
    const handlePause = () => mediaManager.pause(media);

    media.addEventListener("play", handlePlay);
    media.addEventListener("pause", handlePause);

    const unsubscribe = mediaManager.subscribe((currentMedia) => {
      if (currentMedia !== media && !media.paused) {
        media.pause();
      }
    });

    return () => {
      media.removeEventListener("play", handlePlay);
      media.removeEventListener("pause", handlePause);
      unsubscribe();
    };
  }, [mediaRef]);
}
