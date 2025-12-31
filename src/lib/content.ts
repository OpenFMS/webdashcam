export const CONTENT = {
  header: {
    logo: "WebDashcam",
    nav: [
      { label: "Home", href: "#hero" },
      { label: "Features", href: "#features" },
      { label: "Privacy", href: "#privacy" },
      { label: "Formats", href: "#formats" },
      { label: "Compare", href: "#compare" },
      { label: "Join Waitlist", href: "#contact" },
    ],
  },
  hero: {
    title: "Open Your Dashcam Videos in the Browser",
    subtitle:
      "No Installation. No Upload. Play and Analyze Your Dashcam Videos with GPS Tracks. (Currently in Development - Join the Waitlist for Early Access)",
    cta: {
      primary: "Request Early Access",
      // Secondary button removed per request
    },
  },
  features: {
    title: "Why Choose WebDashcam?", // Updated title
    items: [
      {
        icon: "Globe",
        title: "Web-Based Playback",
        description:
          "Be the first to experience zero-install dashcam playback. We're building the future of browser-based video analysis.",
      },
      {
        icon: "Zap",
        title: "Instant Loading",
        description:
          "No waiting for uploads. Drag, drop, and play immediately using your browser's native decoding power.",
      },
      {
        icon: "Map",
        title: "GPS Synchronization",
        description:
          "Visualize your routes. We're fine-tuning the GPS extraction engine to support GPX, KML, and NMEA formats.",
      },
      {
        icon: "MonitorSmartphone",
        title: "Cross-Platform Support",
        description:
          "Windows, Mac, Linux. One tool for all your devices. Help us test compatibility across different OS versions.",
      },
    ],
  },
  privacy: {
    title: "Your Privacy is Non-Negotiable",
    subtitle:
      "We architected WebDashcam with a 'Zero-Trust' philosophy. Your personal driving footage is sensitive data, and we treat it that way.",
    features: [
      {
        title: "Zero Cloud Uploads",
        description:
          "Unlike other services, we never upload your video files to any server. Your footage stays strictly on your local hard drive.",
      },
      {
        title: "Local Processing",
        description:
          "Powered by WebAssembly. Video decoding and GPS extraction happen entirely within your browser's sandbox environment.",
      },
      {
        title: "No Data Tracking",
        description:
          "We don't track your location history or driving habits. You own your data completely.",
      },
    ],
  },
  formats: {
    title: "Planned Support",
    description:
      "We are targeting support for the most popular dashcam formats. Tell us what you use!",
    video: ["MP4", "MOV", "AVI", "TS"],
    gps: ["GPX", "KML", "NMEA"],
  },
  compare: {
    title: "Compare with Traditional Tools",
    columns: ["Feature", "WebDashcam", "Dashcam Viewer", "DVPlayer"],
    rows: [
      { feature: "Web-Based", values: [true, false, false] },
      { feature: "No Installation", values: [true, false, false] },
      { feature: "Privacy (Zero Upload)", values: [true, true, true] },
      { feature: "GPS Synchronization", values: [true, true, true] },
      { feature: "Cross-Platform", values: [true, true, true] },
      { feature: "Price", values: ["Free (Beta)", "$25", "$10-30"] },
    ],
  },
  // Community section removed
  contact: {
    title: "Get Early Access",
    description: "Sign up for the waitlist and be the first to know when we launch.",
    form: {
      name: "Name",
      email: "Email",
      model: "Dashcam Model (e.g., Viofo A119)",
      painPoint: "Biggest Frustration with Current Tools?",
      submit: "Join Waitlist",
    },
  },
  footer: {
    copyright: "© 2025 WebDashcam. All rights reserved.",
    links: [
      { label: "Twitter", href: "https://twitter.com" },
      { label: "Reddit", href: "https://reddit.com/r/Dashcam" },
      { label: "YouTube", href: "https://youtube.com" },
      { label: "Facebook", href: "https://facebook.com" }, // Added Facebook
    ],
  },
};
