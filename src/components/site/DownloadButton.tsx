import { useServerFn } from "@tanstack/react-start";
import { useState, type ReactNode } from "react";

import { startDownload } from "@/lib/tracking.functions";

function buildAndroidIntent(url: string) {
  // Strip scheme, build Chrome intent URL that forces open in Chrome
  // and falls back to Play Store if Chrome is not installed.
  const stripped = url.replace(/^https?:\/\//, "");
  return (
    `intent://${stripped}#Intent;scheme=https;package=com.android.chrome;` +
    `S.browser_fallback_url=${encodeURIComponent(url)};end`
  );
}

function isAndroid() {
  if (typeof navigator === "undefined") return false;
  return /Android/i.test(navigator.userAgent);
}

function isInAppBrowser() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  return /(TikTok|musical_ly|BytedanceWebview|Instagram|FBAN|FBAV|FB_IAB|Line|Snapchat|Twitter|LinkedInApp|Pinterest|MicroMessenger|WhatsApp|Telegram)/i.test(
    ua,
  );
}

export function DownloadButton({
  className,
  children,
  fallbackHref = "#conteudo",
}: {
  className?: string;
  children: ReactNode;
  fallbackHref?: string;
}) {
  const download = useServerFn(startDownload);
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      disabled={busy}
      className={className}
      onClick={async () => {
        setBusy(true);
        try {
          const { url } = await download();
          if (!url) {
            document.querySelector(fallbackHref)?.scrollIntoView({ behavior: "smooth" });
            return;
          }
          if (isAndroid() && isInAppBrowser()) {
            // Force open in Chrome so the APK download actually starts
            // (TikTok/Instagram/Facebook in-app browsers block APK downloads).
            window.location.href = buildAndroidIntent(url);
            // Backup: after a moment, try the direct URL in case intent was blocked.
            setTimeout(() => {
              window.location.href = url;
            }, 1500);
          } else {
            window.location.href = url;
          }
        } finally {
          setBusy(false);
        }
      }}
    >
      {children}
    </button>
  );
}