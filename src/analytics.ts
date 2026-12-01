type GoogleTag = (...command: unknown[]) => void;

export function initializeAnalytics() {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (
    !import.meta.env.PROD ||
    typeof window === "undefined" ||
    window.location.origin !== "https://danielmpage.com" ||
    !measurementId ||
    !/^G-[A-Z0-9]+$/.test(measurementId) ||
    document.getElementById("google-analytics")
  ) {
    return;
  }

  const analyticsWindow: Window & { dataLayer?: unknown[]; gtag?: GoogleTag } = window;
  const dataLayer = (analyticsWindow.dataLayer ??= []);
  const gtag: GoogleTag = (analyticsWindow.gtag ??= function () {
    dataLayer.push(arguments);
  });
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.id = "google-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);

  function trackAmazonCta(event: MouseEvent) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[data-amazon-cta]");
    if (!link) return;

    gtag("event", "buy_on_amazon", {
      send_to: measurementId,
      link_url: link.href,
      link_text: link.textContent?.trim(),
    });
  }

  document.addEventListener("click", trackAmazonCta, true);
  document.addEventListener(
    "auxclick",
    (event) => {
      if (event.button === 1) trackAmazonCta(event);
    },
    true,
  );
}
