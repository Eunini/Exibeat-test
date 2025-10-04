import { useState, useCallback } from 'react';

export const useCopyToClipboard = (timeout = 2000) => {
  const [copiedLinks, setCopiedLinks] = useState<Record<string, boolean>>({});

  const copyToClipboard = useCallback(async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedLinks((prev) => ({ ...prev, [link]: true }));

      setTimeout(() => {
        setCopiedLinks((prev) => {
          const updated = { ...prev };
          delete updated[link];
          return updated;
        });
      }, timeout);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  }, [timeout]);

  return { copiedLinks, copyToClipboard };
};
