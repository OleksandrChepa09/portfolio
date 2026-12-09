/* ==========================================================================
   PERSONAL CONTENT — edit this file to update texts on the site.
   Projects (videos) are generated into data/projects.js by _tools/build_media.py.
   ========================================================================== */

window.PORTFOLIO = {
  name: "Oleksandr Chepa",
  role: "Motion Designer",
  roles: "Motion Designer · Video Editor · Content Creator",
  location: "Český Brod, Czech Republic",
  timezone: "Europe/Prague",
  email: "oleksandr.chepa09@gmail.com",
  available: true,
  cv: "assets/Oleksandr_Chepa_CV.pdf",
  avatar: "assets/avatar_circle.jpg",
  heroVideo: false,   // no background reel in the hero
  reel: { src: "media/reel_bg.mp4", w: 1280, h: 720 },

  headline: "I turn ideas, footage and AI visuals into scroll-stopping videos for brands and social media.",
  bio: [
    "Motion designer and video editor with 3+ years of experience in advertising and 5 years of creating short-form content.",
    "I create videos in any format for any platform, from scratch to final delivery. I analyze finished videos through performance metrics, find what holds them back and rework them to perform better. I grew my own TikTok account to 125K followers."
  ],

  stats: [
    { value: 3, suffix: "+", label: "Years in advertising" },
    { value: 125, suffix: "K", label: "TikTok followers" },
    { value: 0, suffix: "", label: "Projects on this page", auto: "projects" }
  ],

  skills: [
    { group: "Motion & Video", items: ["Motion Design", "Video Editing", "2D Animation", "3D (Blender)", "Kinetic Typography", "VFX", "Color Correction", "Sound Design", "UI/UX Animation", "Speed Ramping", "Logo Animation", "Graphic Design"] },
    { group: "Advertising", items: ["TikTok / Instagram / Meta Ads", "UGC-style Video", "AI Actors", "Hooks & Retention", "A/B Creative Testing", "Multilingual Localization"] },
    { group: "Performance metrics", items: ["CTR", "CPC", "CPA", "CPL", "ROI", "Profit", "Hook rate", "Hold rate"] }
  ],

  // Software — abbr + brand-ish colour for the badge, one short line each
  software: [
    { name: "After Effects", abbr: "Ae", color: "#9999ff", bg: "#00005b", note: "Motion graphics, 2D animation, VFX, kinetic type" },
    { name: "Premiere Pro", abbr: "Pr", color: "#ea77ff", bg: "#2a0634", note: "Editing, pacing, captions, colour" },
    { name: "Photoshop", abbr: "Ps", color: "#31a8ff", bg: "#001e36", note: "Compositing, retouch, assets for animation" },
    { name: "Illustrator", abbr: "Ai", color: "#ff9a00", bg: "#330000", note: "Vector characters, icons, logos" },
    { name: "Figma", abbr: "Fi", color: "#ffffff", bg: "#1e1e1e", note: "UI layouts and app screens for promos" },
    { name: "Blender", abbr: "Bl", color: "#ff8a1f", bg: "#1f2a3c", note: "3D objects, simple scenes and renders" },
    { name: "CapCut", abbr: "Cc", color: "#ffffff", bg: "#111111", note: "Fast social edits and trends" }
  ],
  plugins: ["Boris FX Sapphire", "Element 3D", "Deep Glow", "Saber", "Twixtor Pro", "Twitch", "Mister Horse", "Magic Bullet Looks", "+ many more & custom scripts"],

  // AI tools & models
  ai: [
    { name: "Higgsfield", note: "Image-to-video, AI explainers" },
    { name: "HeyGen", note: "AI actors and UGC-style ads" },
    { name: "Grok Imagine", note: "AI shorts and cinematic shots" },
    { name: "Midjourney", note: "Concept art and key visuals" },
    { name: "Runway", note: "AI video generation and editing" },
    { name: "ChatGPT", note: "Images, scripts, ad hooks" },
    { name: "Claude", note: "Scripts, ideas, creative briefs" },
    { name: "Gemini", note: "Research, ideas, copywriting" },
    { name: "Codex", note: "Custom scripts and automation" },
    { name: "ElevenLabs", note: "AI voice-over" },
    { name: "Topaz Video AI", note: "Upscale to 4K, slow motion" },
    { name: "Flowframes", note: "AI frame interpolation" }
  ],
  // Models used through the tools above
  models: ["GPT", "Claude", "Gemini", "Grok", "Veo", "Seedance", "Kling", "Nano Banana Pro", "Sora"],

  experience: [
    { years: "2025 — 2026", title: "Motion Designer", place: "Confidential company (NDA) · Remote",
      text: "9:16 video ad creatives for TikTok, Instagram and Meta, built from scratch — from idea to export.",
      points: [
        "Visual concepts and storyboards; assets generated with Veo, Seedance, Grok and Nano Banana Pro; ChatGPT, Claude, Gemini and Codex for ideation, copywriting and scripting",
        "Ad videos with AI actors and UGC-style content",
        "Motion graphics and 2D animation in After Effects with a wide range of plugins and custom scripts that automate routine tasks",
        "Website layouts designed in Figma and brought to life as animated promos; visuals prepared in Photoshop and Illustrator",
        "Hook and format variations for creative testing; analyzed CTR, CPC, CPA, CPL, ROI, profit, hook rate and hold rate to improve creatives",
        "Sound design (music, SFX) and delivery on tight deadlines; strong results in regular performance reviews"
      ] },
    { years: "2023 — 2024", title: "Freelance Motion Designer & Video Editor", place: "BlurrrApp · CrushOn.AI · Audio producers",
      points: [
        "BlurrrApp (mobile video editing app): promo videos and step-by-step tutorials for its editing tools",
        "CrushOn.AI (AI character chat platform): promo videos showing how users interact with AI characters",
        "Music and audio producers: promo videos and visualizers for audio releases"
      ] },
    { years: "2021 — 2025", title: "Content Creator & Video Editor", place: "TikTok @QuarTZ",
      text: "Grew a personal account to 125K followers with original short-form content — ideas, filming, editing and sound end to end, in any format." }
  ],

  education: { years: "2022 — 2026", title: "Bachelor's degree in Computer Science", place: "Uzhhorod National University" },
  languages: ["Czech — Intermediate", "English — Intermediate", "Ukrainian — Native"],

  socials: [
    { label: "Email", url: "mailto:oleksandr.chepa09@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/oleksandr-chepa-098398349" },
    { label: "YouTube", url: "https://www.youtube.com/@BlipFlipShow" },
    { label: "Download CV", url: "assets/Oleksandr_Chepa_CV.pdf" }
  ]
};
