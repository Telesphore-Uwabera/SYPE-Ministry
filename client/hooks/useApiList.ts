import { useEffect, useState } from "react";
import { buildApiUrl } from "@/lib/apiConfig";

/**
 * Fetches a list endpoint with graceful fallback and periodic refresh.
 * Animations / strips in the ASI-style home page use this hook.
 */
export function useApiList<T = any>(url: string, refreshMs = 5 * 60 * 1000) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const load = async (fresh = false) => {
      try {
        const res = await fetch(buildApiUrl(url), {
          cache: fresh ? "no-store" : "default",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!mounted) return;
        setData(Array.isArray(json) ? json : []);
      } catch {
        if (mounted) setData([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    const timer = window.setInterval(() => load(true), refreshMs);
    return () => {
      mounted = false;
      window.clearInterval(timer);
    };
  }, [url, refreshMs]);

  return { data, loading };
}
