"use client";
import { useEffect } from "react";
import Script from "next/script";

export function trackEvent(name) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name);
  }
}

export default function Analytics({ measurementId }) {
  useEffect(() => {
    function recordClick(event) {
      const link = event.target instanceof Element ? event.target.closest("[data-track]") : null;
      if (link) trackEvent(link.dataset.track);
    }
    document.addEventListener("click", recordClick);
    return () => document.removeEventListener("click", recordClick);
  }, []);

  if (!/^G-[A-Z0-9]+$/.test(measurementId || "")) return null;

  return <>
    <Script src={"https://www.googletagmanager.com/gtag/js?id=" + measurementId} strategy="afterInteractive" />
    <Script id="ilene-analytics" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      window.gtag = function(){window.dataLayer.push(arguments);};
      window.gtag('js', new Date());
      window.gtag('config', '${measurementId}');
    `}</Script>
  </>;
}
