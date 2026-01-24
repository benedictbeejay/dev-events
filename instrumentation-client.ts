// import posthog from 'posthog-js'

// posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
//   api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
//   defaults: '2025-11-30'
// });

import posthog from "posthog-js";

if (typeof window !== "undefined") {
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;

  if (!posthogKey) {
    console.warn("PostHog key is missing");
  } else {
    posthog.init(posthogKey, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
      defaults: "2025-11-30",
    });
  }
}
