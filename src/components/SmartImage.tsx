import React, { useEffect, useState } from 'react';
import {
  extractMediaId,
  getCachedMediaSync,
  resolveMediaUrl,
} from '../lib/mediaCache';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  fallbackSrc?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  fallbackSrc = '/images/hero.jpg',
  onError,
  ...rest
}) => {
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => {
    if (!src) return fallbackSrc;
    const cached = getCachedMediaSync(src);
    if (cached) return cached;
    if (src.startsWith('media://')) return '';
    return src;
  });

  const [triedCloud, setTriedCloud] = useState(false);

  useEffect(() => {
    let active = true;
    setTriedCloud(false);

    if (!src) {
      setResolvedSrc(fallbackSrc);
      return;
    }

    const cached = getCachedMediaSync(src);
    if (cached) {
      setResolvedSrc(cached);
      return;
    }

    if (src.startsWith('media://')) {
      setResolvedSrc('');
      resolveMediaUrl(src).then((cloudUrl) => {
        if (!active) return;
        setTriedCloud(true);
        setResolvedSrc(cloudUrl || fallbackSrc);
      });
    } else {
      setResolvedSrc(src);
    }

    return () => {
      active = false;
    };
  }, [src, fallbackSrc]);

  const handleError = async (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const mediaId = extractMediaId(src);

    if (!triedCloud && mediaId) {
      setTriedCloud(true);
      const cloudUrl = await resolveMediaUrl(src);
      if (cloudUrl) {
        setResolvedSrc(cloudUrl);
        return;
      }
    }

    if (resolvedSrc !== fallbackSrc) {
      setResolvedSrc(fallbackSrc);
    }

    onError?.(e);
  };

  if (!resolvedSrc) {
    return (
      <div
        className={`${rest.className || ''} bg-zinc-900 animate-pulse`}
        aria-label={rest.alt || 'กำลังโหลดรูปภาพ'}
      />
    );
  }

  return (
    <img
      {...rest}
      src={resolvedSrc}
      referrerPolicy={rest.referrerPolicy ?? 'no-referrer'}
      onError={handleError}
    />
  );
};
