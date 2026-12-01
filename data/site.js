// ─────────────────────────────────────────────────────────────
// ALL THE WORDS ON THE SITE LIVE HERE.
// Change text, skill levels and projects in this file — you don't
// need to touch the components to update your content.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Kiara Gonzalez-Layne",
  shortName: "Kiara",
  role: "Interaction Designer",
  location: "Canada",
  school: "George Brown College",
  status: "Open to work",
  seeking: "I'm looking for a junior or internship-level Experience / Interaction Design role.",
  bio: "I’m a 3rd year Interaction Design student at George Brown who wants to build interactive experiences. I'm passionate about creating digital experiences to uplift others. I believe design should be accessible to everyone, even though it isn’t understood the same way by everyone.",
  // Opens from the About page, under the bio.
  story: "That passion grew from supporting a close friend through her mobility progress, and I see it now at work (retail), where I help people build routines and we learn together. I want to bring that same mindset to creating interactive experiences that educate and support people of all abilities.",
  // Your resume: put the PDF in public/ and write its path, e.g. "/Kiara-Gonzalez-Layne-Resume.pdf".
  // The "Open my resume" button only shows once this is set.
  resume: "/Kiara-Gonzalez-Layne-Resume.pdf",
  // Put a photo in public/img/ and write its path here, e.g. "/img/kiara.jpg".
  photo: "/img/kiara.webp",
  photoAlt: "Kiara's picture: a pixel-art kitten inside a glowing star",
  email: "kiaraglayne@gmail.com",
  linkedin: { label: "Kiara Gonzalez-Layne", url: "https://www.linkedin.com/in/kiara-gonzalez-layne-3517b2254/" },
  github: { label: "101579898", url: "https://github.com/101579898" },
  // The little star in the corner. Rename her to whatever you like.
  starName: "Kiwi",
};

// The little pixel message in the opening scene.
// text: your lyric, exactly as you want it shown ("" shows "1 new message").
// url: where the song's name links to. previewId: the song's number on Apple Music,
// for the 30-second preview ("" for no preview).
export const transmission = {
  text: "Me, I wasn't taught to share, but care",
  song: "PRIDE.",
  artist: "Kendrick Lamar",
  url: "https://open.spotify.com/track/6IZvVAP7VPPnsGX6bvgkqg",
  previewId: "1440882161",
};

export const education = [
  {
    title: "George Brown College",
    detail: "Interaction Design — Ontario College Advanced Diploma",
    date: "2025 — Present",
  },
  {
    title: "ADaPT",
    detail: "Advanced Digital and Professional Training for Black Youth",
    date: "May 2024",
  },
];

export const experience = [
  { title: "Sephora", detail: "Operations Consultant", date: "2024 — Present" },
  { title: "Blockchain Futurist Conference", detail: "Volunteer, Toronto", date: "Jul 19 — 20, 2026" },
  { title: "TechTO", detail: "Volunteer contract", date: "Jul 2024" },
];

// AWARDS
// detail is optional.
export const awards = [
  { title: "Sunday Afolabi Scholarship Grant", date: "Jun 2026" },
  { title: "Dotty Nicholas Sickle Cell Scholarship", date: "Jun 2026" },
];

// SKILL BARS
// level: 1-10, halves allowed (fills the bar). Change the numbers any time.
// short: the letters shown in the tile.
export const skills = [
  { name: "Adobe", short: "Ad", level: 8, note: "Photoshop, Illustrator and After Effects" },
  { name: "Figma", short: "Fg", level: 7, note: "Wireframes, prototypes, design systems" },
  { name: "JavaScript", short: "Js", level: 7, note: "Interactions and animation" },
  { name: "Code / HTML / CSS", short: "</>", level: 7.5, note: "Responsive, accessible layouts, with VS Code and GitHub" },
  { name: "Maya", short: "My", level: 4, note: "3D modelling" },
];

// MUSIC
// Paste any public Spotify playlist link. It never plays until someone presses play.
export const music = {
  title: "Kiwi",
  url: "https://open.spotify.com/playlist/6NH9ex9OHieBgUEpKYUKab",
};

// PROJECTS
// Each object becomes one card in the work pack AND one case study. Nothing else
// needs to change. Leave a field out (or empty) and that part is simply not shown.
//
//   summary  one or two sentences, on the card        intro     the opening paragraph
//   role, responsibilities, tools                     objective what you set out to do
//   process  steps: { title, text, image, alt, tall } (tall: true for phone screens)
//   palette  { title, text, colors: [{ name, hex }] } decisions { title, text }
//   screens  { title, items: [{ title, text, image, alt }] }  a row of phone screens
//   outcome  how it ended                             gallery   { src, alt }
//   results  a list of what you did (shown as "What I did")
//   image    the main picture (public/work/...)       links     { label, href }
//   hue      0-360, the tint of the card
//   section  "gallery" (shown straight away in the Gallery) or "working" (a card in the
//            Working On pack)
//   screen   a phone-sized screenshot: the project is shown inside a phone (web apps)
//   art      the picture for the Gallery, if it should differ from image
//   galleryTitle, gallerySummary  shorter versions for the Gallery, so both sides match
export const projects = [
  {
    slug: "cafe-finder",
    section: "gallery",
    screen: "/work/cafe-finder-phone.webp",
    archive: "Digital cafe archive",
    title: "Cafe Finder",
    type: "UX / UI + Code",
    year: "2025",
    role: "Everything: ideation, interface design and front-end code",
    tools: ["Adobe Illustrator", "HTML", "CSS", "Bootstrap 5"],
    summary: "A minimal guide to local cafes nearby. I planned it, designed it in Illustrator, then built it in code.",
    intro:
      "Cafe Finder is a simple guide to the cafes around you in Toronto. I took it from the first idea to a working site: the ideation, the interface design in Adobe Illustrator, and then the code.",
    objectiveTitle: "The goal",
    objective:
      "Keep the interface super minimal and simple, without overcomplicating the idea. The app should be a guide that keeps information about different local cafes in the nearby area.",
    responsibilities: [
      "Ideation and design goals",
      "Site map",
      "Interface design in Illustrator",
      "HTML and CSS build",
      "Publishing on GitHub Pages",
    ],
    process: [
      {
        title: "Set the goals",
        text: "I started by writing down what the app had to do: a homepage split between a map and a scrollable list of nearby cafes, simple toggle filters, a detail page for each cafe, and a bottom menu for home, favourites and profile.",
      },
      {
        title: "Map the app",
        text: "Everything branches from Home: Profile, Search & Filters, the Cafe Detail Page and Favourites. Filters cover what people look for, like open now, Wi-Fi, outlets and a quiet space.",
        image: "/work/cafe/sitemap.webp",
        alt: "Site map: Home leads to Profile, Search and Filters, Cafe Detail Page and Favourites, each with its own list",
      },
      {
        title: "Design it in Illustrator",
        text: "The base design came first: a big rounded photo, then the name, rating, address, tags, the cafe's story, hours and more photos, on a calm cream background.",
        image: "/work/cafe/illustrator.webp",
        alt: "Illustrator design of the ICHA TEA cafe page",
        tall: true,
      },
      {
        title: "Turn it into code",
        text: "Then I rebuilt the design as a phone-sized site with HTML, CSS and Bootstrap, and published it on GitHub Pages.",
        image: "/work/cafe/cafe.webp",
        alt: "The coded ICHA TEA cafe page",
        tall: true,
      },
    ],
    palette: {
      title: "A warm, simple palette",
      text: "Deep berry red and warm brown for accents and headers, for coffee and cafe vibes. Beige and cream for a soft, neutral background that feels calm. Bolder reds highlight important things, like \"open now\".",
      colors: [
        { name: "Berry Brown", hex: "#66281f" },
        { name: "Rosewood Red", hex: "#994d47" },
        { name: "Warm Brown", hex: "#9d8361" },
        { name: "Almond Cream", hex: "#bfb9a3" },
        { name: "Sweet Beige", hex: "#e6e5d5" },
      ],
      credit: "Palette inspired by @o8lux_design",
    },
    screens: {
      title: "The coded screens",
      items: [
        { title: "Home", text: "Your location, search and a map, with nearby cafes below.", image: "/work/cafe/homepage.webp", alt: "Cafe Finder home screen with a map and two nearby cafes" },
        { title: "Find a cafe", text: "A larger map with pins and the nearby list under it.", image: "/work/cafe/findcafe.webp", alt: "Find Cafe screen with four map pins" },
        { title: "Cafe page", text: "Photo, rating, address, story, hours and photos.", image: "/work/cafe/cafe.webp", alt: "Cafe page for ICHA TEA" },
      ],
    },
    decisions: [
      { title: "Minimal first", text: "Only what helps someone choose a cafe quickly." },
      { title: "Map and list together", text: "The map gives a quick visual; the list gives the details." },
      { title: "Simple cards", text: "Each cafe is a card for quick looking, with the full story one tap away." },
    ],
    gallery: [],
    outcome: "",
    image: "/work/cafe-finder.webp",
    alt: "Three Cafe Finder screens on phones",
    links: [
      { label: "Open the site", href: "https://101579898.github.io/Cafefind/homepage.html" },
      { label: "See the code", href: "https://github.com/101579898/Cafefind" },
    ],
    hue: 8,
  },
  // Placeholders from Kiara's project slides (school projects); fuller case studies to come.
  {
    slug: "ar-cultural-salon",
    section: "working",
    title: "Educational AR Cultural Salon",
    type: "AR / XR concept",
    year: "GBC",
    tools: ["AR", "ModiFace API"],
    summary: "An AR mirror that lets you try on makeup, hair and accessories from different cultures and eras, and learn the story behind each look.",
    intro:
      "An AR mirror concept that lets users try on makeup, hairstyles, and accessories from different cultures and time periods, with historical and cultural context for each look. It's designed to broaden how people see beauty and to teach through the experience.",
    objectiveTitle: "The goal",
    objective:
      "To challenge narrow, Eurocentric beauty standards by turning beauty into a cultural learning experience that supports healthy self identity, especially for teens and young adults.",
    results: [
      "Researched how social media and filter culture shape beauty standards and affect wellbeing, and defined the problem and three user groups (teens, young adults, students and educators).",
      "Planned a 15-week Agile process (research, prototype, test, refine) with an accessibility and ethics review built in.",
      "Designed lo-fi mirror screens covering cultural browsing, live face tracking with step-by-step explanations, and a \"Learn More\" panel with historical context, cultural significance, and modern influence.",
      "Defined five deliverables, including an AR prototype powered by the ModiFace API and a curated cultural content database.",
    ],
    image: "/work/ar-salon.webp",
    alt: "A phone showing the Han Dynasty Rouge look, with its historical context, cultural significance and modern influence",
    hue: 345,
  },
  {
    slug: "music-player",
    section: "working",
    title: "Music Player",
    type: "Web app / Code",
    year: "2026",
    tools: ["HTML", "CSS", "JavaScript", "Tone.js"],
    summary: "A playable album that runs in the browser: a vinyl, a playlist and player controls, built with the Tone.js Web Audio framework.",
    intro:
      "A playable album built with Tone.js, a Web Audio framework for creating interactive music in the browser. I found Tone.js while looking at previous student examples and wanted to see what a different approach could do, so I turned it into an album you can play right on the page.",
    objectiveTitle: "The goal",
    objective: "Explore Tone.js and see what I could make with it: an album that plays live in the browser, with the feel of a real record player.",
    results: [
      "Built a player with play, pause, previous and next controls, and a playlist you can pick tracks from.",
      "Loaded each track into Tone.js and kept the vinyl, song title, artist and description in sync with what is playing.",
      "Added a progress bar with elapsed and total time that you can click to jump through a track.",
      "Designed the layout around a vinyl record and a clean playlist, in a bold black-and-white style.",
    ],
    screen: "/work/music-player-phone.webp",
    image: "/work/music-player-phone.webp",
    alt: "The Music Player: a vinyl record, the song playing, controls and a playlist of three tracks",
    links: [
      { label: "Open the player", href: "https://101579898.github.io/Assignment2/" },
      { label: "See the code", href: "https://github.com/101579898/Assignment2" },
    ],
    hue: 280,
  },
  {
    slug: "rehab-hci-home",
    short: "Rehab HCI",
    archive: "Motion-sensing rehab archive",
    galleryTitle: "Rehab HCI at Home",
    gallerySummary: "A research proposal for using motion-sensing tech so patients can keep up rehab at home.",
    section: "gallery",
    art: "/work/rehab-hci-art.webp",
    title: "Rehabilitation HCI Systems for Home Use",
    type: "HCI research",
    year: "GBC",
    summary: "A research-based proposal for how rehab centres could use motion-sensing technology so patients can keep up rehabilitation at home.",
    intro:
      "A research based proposal on how UHN rehab centres could use motion-sensing technology so patients can continue rehabilitation at home. It uses BDRehab, a Kinect-based balance rehab system from researchers in Spain, as a case study, and looks at what UHN should consider before adopting a similar system.",
    objectiveTitle: "The goal",
    objective:
      "Help rehab centres reduce waitlists and travel barriers by supporting at-home therapy that is safe, motivating, and easy for patients to use, and make sure it is tested in real conditions before rollout.",
    processTitle: "The research",
    process: [
      {
        title: "How HCI is used in rehab",
        text: "Researched how HCI and movement-based systems are used in rehab, including evidence that video-game-style exercises improve motivation and outcomes.",
      },
      {
        title: "The BDRehab case",
        text: "Analyzed the BDRehab case: a home PC and Kinect camera with nothing to wear, where the therapist sets how strict the posture checks are and receives attempts, errors, and time data to adjust the exercise remotely.",
      },
      {
        title: "The risk",
        text: "Identified the risk that clinic-tested results may not hold in real homes, which have clutter, different lighting, pets, and family.",
      },
    ],
    outcome:
      "Recommended testing with five real patients and a therapist present, followed by a small pilot, before any full rollout.",
    image: "/work/rehab-hci.webp",
    alt: "Illustration on a phone of a patient and a therapist shaking hands",
    hue: 210,
  },
];
