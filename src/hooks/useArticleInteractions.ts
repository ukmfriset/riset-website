"use client";
import {useEffect,useState,useCallback,useRef} from 'react';
export function useArticleInteractions(title:string,kind='artikel') {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", checkMobile);

    let frame: number | null = null;
    const updateProgress = () => {
      frame = null;
      const scrollTop = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, Math.max(0, (scrollTop / total) * 100)) : 0);
    };
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const initialFrame = window.requestAnimationFrame(() => {
      setMounted(true);
      checkMobile();
      onScroll();
      setIsVisible(true);
    });

    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Salin tautan berikut:", window.location.href);
    }
  }, []);

  const shareWhatsApp = useCallback(() => {
    const text = encodeURIComponent(`Baca ${kind} ini: ${title || ""} — ${window.location.href}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }, [title,kind]);

  const shareTwitter = useCallback(() => {
    const text = encodeURIComponent(title || "");
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank", "noopener,noreferrer");
  }, [title]);

  const shareFacebook = useCallback(() => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank", "noopener,noreferrer");
  }, []);

  const shareLinkedIn = useCallback(() => {
    const encodedTitle = encodeURIComponent(title || "");
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&title=${encodedTitle}`, "_blank", "noopener,noreferrer");
  }, [title]);

return {progress,isVisible,isMobile,mounted,copied,copyLink,shareWhatsApp,shareTwitter,shareFacebook,shareLinkedIn};
}
