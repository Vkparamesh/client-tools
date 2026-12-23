import { useEffect, useState } from 'react';

/**
 * Manages a temporary Blob object URL and automatically revokes it on change or unmount.
 */
export function useObjectUrl() {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

  const setFromBlob = (blob: Blob | null) => {
    setUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return blob ? URL.createObjectURL(blob) : null;
    });
  };

  return { url, setFromBlob };
}
