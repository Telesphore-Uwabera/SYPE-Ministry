/**
 * Render Keep-Alive Service
 *
 * Render's Free tier automatically spins down (sleeps) web services after 15 minutes of inactivity.
 * This service periodically sends a real inbound HTTP request to the service's public URL (/health),
 * ensuring Render detects active network traffic and keeps the server hot 24/7 without cooling down.
 */

interface KeepAliveOptions {
  url?: string;
  intervalMs?: number;
  initialDelayMs?: number;
  enabled?: boolean;
}

export function startKeepAlive(options: KeepAliveOptions = {}) {
  const isProd = process.env.NODE_ENV === "production";
  const explicitEnabled = process.env.ENABLE_KEEP_ALIVE;

  // Enabled by default in production, or whenever RENDER_EXTERNAL_URL is set, or if explicitly enabled
  const enabled =
    options.enabled ??
    (explicitEnabled === "true" ||
      (explicitEnabled !== "false" && (isProd || Boolean(process.env.RENDER_EXTERNAL_URL))));

  if (!enabled) {
    return;
  }

  // Determine the public URL of this service:
  // 1. options.url
  // 2. KEEP_ALIVE_URL
  // 3. RENDER_EXTERNAL_URL (automatically provided by Render on all web services)
  // 4. BACKEND_URL or SERVER_URL
  // 5. Default fallback to production Render URL
  const rawUrl =
    options.url ||
    process.env.KEEP_ALIVE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    process.env.BACKEND_URL ||
    process.env.SERVER_URL ||
    "https://sype-ministry.onrender.com";

  const targetBase = rawUrl.trim().replace(/\/+$/, "");
  const pingUrl = `${targetBase}/health`;

  // Render sleeps after 15 minutes of inactivity.
  // We ping every 12 minutes (720,000 ms) by default to stay comfortably ahead of the 15-min limit.
  const intervalMs =
    options.intervalMs ||
    (process.env.KEEP_ALIVE_INTERVAL_MS
      ? parseInt(process.env.KEEP_ALIVE_INTERVAL_MS, 10)
      : 12 * 60 * 1000);

  // Initial delay before first ping (default: 45 seconds after server start)
  const initialDelayMs = options.initialDelayMs || 45 * 1000;

  console.log(`[Keep-Alive] 🔄 Service initialized for ${pingUrl}`);
  console.log(`[Keep-Alive] ⏱️ Ping interval: every ${Math.round(intervalMs / 60000)} minutes`);

  const doPing = async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000); // 25s timeout

      const startTime = Date.now();
      const response = await fetch(pingUrl, {
        method: "GET",
        signal: controller.signal,
        headers: {
          "User-Agent": "SYPE-Ministry-KeepAlive/1.0",
          "Cache-Control": "no-cache",
        },
      });
      clearTimeout(timeoutId);

      const elapsed = Date.now() - startTime;
      if (response.ok) {
        console.log(
          `[Keep-Alive] 🏓 Ping success (${response.status} OK) in ${elapsed}ms -> ${pingUrl} (Render stay-awake counter reset)`
        );
      } else {
        console.warn(
          `[Keep-Alive] ⚠️ Ping returned status ${response.status} in ${elapsed}ms -> ${pingUrl}`
        );
      }
    } catch (err: any) {
      if (err.name === "AbortError") {
        console.warn(`[Keep-Alive] ⏱️ Ping timed out after 25s for ${pingUrl}`);
      } else {
        console.warn(`[Keep-Alive] ⚠️ Ping failed for ${pingUrl}:`, err.message || err);
      }
    }
  };

  // Run first ping shortly after boot
  setTimeout(doPing, initialDelayMs);

  // Run periodically
  const interval = setInterval(doPing, intervalMs);

  // Allow Node process to exit gracefully if needed
  if (interval.unref) {
    interval.unref();
  }
}
