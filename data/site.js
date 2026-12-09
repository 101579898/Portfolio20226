// ─────────────────────────────────────────────────────────────
// ALL THE WORDS ON THE SITE LIVE HERE.
// Change text, tools and projects in this file — you don't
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
  bio: "I’m a 3rd year Interaction Design student at George Brown, and I want to create digital experiences that uplift others. My passion for UX comes from wanting to help people learn. I believe design should be accessible to everyone, even though it isn’t understood the same way by everyone.",
  // Opens from the About page, under the bio.
  story: "That passion grew from supporting a close friend through her mobility progress, and I see it every day at work. If you've been around me, you know I get passionate about skincare and makeup, and I'll build a routine with you. Helping someone experience something or learn something new is my favourite part. I want to bring that same mindset to interactive experiences that educate and support people of all abilities.",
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

// DIGITAL TOOLKIT (the About page)
// Grouped tools, no levels. icon: figma, ps, ai, ae, html, css, js or maya.
// note (optional): shown when someone hovers, focuses or taps the tile.
export const toolkit = [
  {
    group: "Design",
    tools: [
      { name: "Figma", icon: "figma", note: "Wireframes, prototypes, design systems" },
      { name: "Photoshop", icon: "ps" },
      { name: "Illustrator", icon: "ai" },
      { name: "After Effects", icon: "ae" },
    ],
  },
  {
    group: "Development",
    tools: [
      { name: "HTML", icon: "html", note: "Responsive, accessible layouts, with VS Code and GitHub" },
      { name: "CSS", icon: "css", note: "Responsive, accessible layouts, with VS Code and GitHub" },
      { name: "JavaScript", icon: "js", note: "Interactions and animation" },
    ],
  },
  { group: "3D", tools: [{ name: "Maya", icon: "maya", note: "3D modelling" }] },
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
//   outcome  how it ended                             gallery   { src, alt, wide }  galleryHeading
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
    // one line on why this project is in the portfolio: skills or values
    shows: "Shows my skills: from a brief I wrote to an app I designed and coded myself.",
    section: "gallery",
    screen: "/work/cafe-finder-phone.webp",
    archive: "Digital cafe archive",
    title: "Cafe Finder",
    type: "UX / UI + Code",
    year: "2025 – 2026",
    role: "Everything: research, creative brief, site map, interface design and front-end code",
    tools: ["Adobe Illustrator", "HTML", "CSS", "JavaScript", "Bootstrap 5", "Leaflet maps", "GitHub Pages"],
    summary: "A cafe map for Toronto students who study late, showing who's open, Wi-Fi and outlets at a glance.",
    intro:
      "Cafe Finder is a map of Toronto cafes made for college students who study late. A lot of us study in cafes after class, but many close early and some don't have Wi-Fi, so finding the right one turns into homework of its own. I took it from the first idea to a working site: the creative brief, a site map, the interface in Adobe Illustrator, and the code.",
    objectiveTitle: "The problem",
    objective:
      "Students in Toronto study in cafes after class, but there's no easy way to see which ones are still open, have Wi-Fi and outlets, and won't cost $8 a drink. Most of us end up piecing it together from Google, TikTok and word of mouth.",
    responsibilities: [
      "Creative brief: users, goals and features",
      "Proto-personas and a user journey",
      "Site map and information structure",
      "Interface design in Illustrator",
      "HTML, CSS and Bootstrap build",
      "Publishing on GitHub Pages",
    ],
    // The reason the app exists: shown first, right after the opening.
    why: {
      eyebrow: "The story",
      title: "Why I made it",
      lead: "I study at George Brown, and cafes are where I get most of my work done after class. Finding one that was still open, with Wi-Fi and a seat near an outlet, was sometimes harder than the homework.",
      paragraphs: [
        "In Toronto, a lot of students study in cafes. They're lively but comfortable, full of remote workers and people catching up, and they feel better than another night at home or in the library. The catch is that every cafe keeps different hours. Some open early and close early, some don't open until later, and class schedules, shifts and group meetings never line up with any of them.",
        "I usually looked on Google or TikTok. Sometimes I found a hidden gem I never would have known about, but only after scrolling for an hour. Even then, I'd sometimes get there and find out it was closing soon or didn't have Wi-Fi.",
        "Price matters too. With a drink costing around $8 at a lot of cafes, students need to know where they can sit for a few hours without spending too much.",
        "So I designed the app I wanted: one map with every cafe nearby, sorted by what students actually need, like open late, Wi-Fi, outlets and a quiet space, with your favourite spots saved for next time.",
        "It ties back to what I care about most: helping people learn. Cafe Finder doesn't teach anything itself, but it clears the way for students to do their learning, by putting the practical details up front so nobody has to dig for them.",
      ],
      cardsTitle: "What gets in the way",
      cards: [
        { title: "Closing early", text: "Many cafes close in the early evening, right when students get out of class and want to settle in and study." },
        { title: "No Wi-Fi or outlets", text: "Not every cafe has Wi-Fi or outlets, and you often can't tell until you've bought a drink and sat down." },
        { title: "Scattered tips", text: "Good spots are spread across Google, TikTok and friends' recommendations, so finding one takes ages." },
        { title: "The cost", text: "Drinks around $8 add up fast when you study out a few nights a week." },
      ],
    },
    audience: {
      title: "Who it's for",
      groups: [
        { title: "Main users", items: ["College and university students who need somewhere to study, meet friends or work on group projects, often late into the evening"] },
        { title: "Also for", items: ["Remote workers who need cafes with flexible hours", "People who grab their morning coffee at local cafes", "Anyone who uses cafes as a place to hang out or meet up"] },
      ],
    },
    personasNote: "Proto-personas, built from my own experience as a student and the people I see studying in Toronto cafes.",
    personas: [
      {
        name: "Maya Tran",
        initials: "MT",
        meta: ["20", "2nd-year college student", "Commutes downtown on the TTC"],
        quote: "I just need somewhere open past 9 with Wi-Fi and a plug. Is that too much to ask?",
        bio: "Maya studies best away from home, where her younger siblings make it hard to focus. After evening classes she looks for a cafe near campus or along her ride home, and usually stays two to four hours. She finds most of her spots on TikTok.",
        lists: [
          { title: "Goals", items: ["Find a cafe open late enough to finish her work", "Wi-Fi and an outlet so her laptop lasts", "A quiet corner to focus, or a bigger table for group projects", "Keep each visit under about $10"] },
          { title: "Frustrations", items: ["Cafes that close at 7 or 8 pm", "Arriving to find no Wi-Fi, or every outlet taken", "Losing track of good spots she saw on TikTok", "Checking several apps for hours, location and reviews"] },
          { title: "What she needs", items: ["\"Open now\" and \"Open late\" filters", "Amenities shown before she goes", "A map of what's close to her route", "A place to save cafes she loves"] },
        ],
      },
      {
        name: "Daniel Osei",
        initials: "DO",
        meta: ["28", "Remote worker", "Works from cafes three days a week"],
        quote: "I need to know which cafes won't close on me halfway through the afternoon.",
        bio: "Daniel works from home but gets restless, so he moves to a cafe for a change of scene. He cares about reliable Wi-Fi, outlets, and staying a few hours without feeling rushed.",
        lists: [
          { title: "Goals", items: ["Reliable Wi-Fi for video calls", "Hours that cover his whole workday", "A few go-to spots in different neighbourhoods"] },
          { title: "Frustrations", items: ["Cafes with no outlets or slow Wi-Fi", "Not knowing the price before he goes"] },
        ],
      },
    ],
    journey: {
      title: "A weeknight, before and after",
      text: "Maya has an assignment due tomorrow and wants to study near campus after her 6 pm class.",
      steps: [
        { time: "6:15 pm", title: "Class ends", before: "Opens Google Maps and searches \"cafes near me\".", after: "Opens Cafe Finder. The map already shows the cafes around campus." },
        { time: "6:20 pm", title: "Checking hours", before: "Taps into each cafe to find its hours. Half of them close at 7 or 8.", after: "Turns on \"Open late\". Only cafes open past 9 stay on the map." },
        { time: "6:25 pm", title: "Wi-Fi and outlets", before: "Scrolls reviews and TikToks to guess whether there's Wi-Fi.", after: "Adds \"Wi-Fi\" and \"Outlets\". Each card shows them at a glance." },
        { time: "6:30 pm", title: "Choosing a spot", before: "Picks one and hopes for the best. It's packed, with no outlets free.", after: "Opens the cafe page to check photos, price and hours, then gets directions." },
        { time: "Next week", title: "Coming back", before: "Can't remember the name of the good cafe she found last month.", after: "It's saved in Favourites, ready for her next late night." },
      ],
    },
    goals: {
      title: "What it had to do",
      text: "From my creative brief: the goals I set before designing anything.",
      groups: [
        { title: "Features", items: ["Show nearby cafes with hours, location and amenities", "Filter by open now, early opens, late closers, Wi-Fi, outlets and quiet space", "Give directions", "Link to each cafe's website", "Bookmark and save cafes"] },
        { title: "Experience", items: ["Easy navigation with a simple, clear menu", "Quick to use on the go", "Clear filters to narrow things down fast", "Map and list together for browsing", "Practical info first: hours, Wi-Fi, atmosphere and price ($ to $$$)"] },
        { title: "Interface", items: ["Minimal design that never overcomplicates the idea", "Home splits a map and a scrollable list, with \"Open now\" highlighted", "Simple toggle filters", "Cafe pages with hours, photos, address, ratings and price", "Cards with name, hours and key amenities", "A bottom menu for Home, Favourites and Profile"] },
      ],
    },
    process: [
      {
        title: "Set the goals",
        short: "A creative brief: who it's for, what it has to do and how it should feel.",
        text: "I started with a creative brief: who the app is for, what it has to do and how it should feel. Students came first, with remote workers and coffee lovers second. Then I listed the must-haves: a home page split between a map and a list of nearby cafes, simple toggle filters, a page for each cafe and a bottom menu for Home, Favourites and Profile.",
      },
      {
        title: "Map the app",
        short: "A site map with everything branching from Home.",
        text: "Everything branches from Home. Profile holds settings and preferences. Search & Filters covers what students look for: open now, open early, open late, Wi-Fi, outlets and a quiet space. Each Cafe Detail Page shows hours, location, photos, reviews, price and a link to the website, and Favourites keeps your saved cafes.",
        image: "/work/cafe/sitemap.webp",
        tag: "sitemap_02 0.98",
        alt: "Site map: Home leads to Profile, Search and Filters, Cafe Detail Page and Favourites, each with its own list",
      },
      {
        title: "Design it in Illustrator",
        short: "The cafe page first, since it holds the most information.",
        text: "I designed the cafe page first, because it holds the most information: a big rounded photo, then the name, rating and address, tags, the cafe's story, hours and more photos, on a calm cream background so the photos stand out.",
        image: "/work/cafe/illustrator.webp",
        alt: "Illustrator design of the ICHA TEA cafe page",
        tall: true,
      },
      {
        title: "Turn it into code",
        short: "HTML, CSS and Bootstrap in 2025, then JavaScript and a live Leaflet map in 2026.",
        text: "Then I rebuilt the designs as a phone-sized site with HTML, CSS and Bootstrap 5, kept the same palette and spacing as my Illustrator files, and published it on GitHub Pages. Later I came back and added JavaScript and a live Leaflet map, so it now shows 69 real Toronto cafes you can search, filter and save.",
        image: "/work/cafe/v2/cafe.webp",
        alt: "The coded ICHA TEA cafe page",
        tall: true,
      },
    ],
    decisions: [
      { title: "Built around late nights", text: "Hours are the first thing students check, so the filter chips sit right under the map, one tap away." },
      { title: "Minimal first", text: "Each screen only shows what helps you choose a cafe quickly. The full story lives one tap away on the cafe page." },
      { title: "Map and list together", text: "The map shows what's close at a glance. The list under it gives names, ratings and tags, so you can compare without opening every cafe." },
      { title: "Saved for next time", text: "A bookmark in the bottom menu keeps the cafes you love close, so a good find doesn't get lost." },
    ],
    outcome:
      "A working app you can open today, built from a brief I wrote around a real problem in my own student life. The 2026 update turned it into a live map of 69 real Toronto cafes. Next, I'd like to add verified opening hours, the Wi-Fi and outlet filters from my brief, and test it with classmates who study late.",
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
      // newest first, with the original below it
      versions: [
        {
          label: "2026 · Updated",
          status: "#F4F1EA",
          text: "I came back to it a year later: a live map of 69 real Toronto cafes, search and filters, and saved cafes, in the same warm palette.",
          items: [
            { title: "Home", text: "Your location, search and a live map of nearby cafes, with Nearby Cafes and quick filters like Saved, Coffee and Matcha underneath.", image: "/work/cafe/v2/home.webp", alt: "Cafe Finder home screen with location, search, a map of Toronto cafe pins and nearby cafe cards" },
            { title: "Find a Cafe", text: "All 69 cafes in one place. Search by name, street or type, filter with one tap, and bookmark any cafe.", image: "/work/cafe/v2/find.webp", alt: "Find a Cafe screen with search, filter chips and a grid of cafe cards" },
            { title: "Cafe page", text: "A big photo, then the name, type and address, with Directions, Save and Favourite, the cafe's story, hours and photos.", image: "/work/cafe/v2/cafe.webp", alt: "ICHA TEA cafe page with Directions, Save and Favourite buttons, its story and hours" },
            { title: "Saved", text: "Cafes you want to try and the ones you keep going back to, ready for your next late night.", image: "/work/cafe/v2/saved.webp", alt: "Saved screen showing Project Seoul and ICHA TEA under Want to try" },
          ],
        },
        {
          label: "2025 · The original",
          text: "Where it started: my first coded version, built straight from the Illustrator designs.",
          items: [
            { title: "Home", text: "Your location, search and a map, with nearby cafes below.", image: "/work/cafe/homepage.webp", alt: "Original Cafe Finder home screen with a map and two nearby cafes" },
            { title: "Cafe page", text: "Photo, rating, address, story, hours and photos.", image: "/work/cafe/cafe.webp", alt: "Original cafe page for ICHA TEA" },
          ],
        },
      ],
    },
    gallery: [],
    image: "/work/cafe-finder.webp",
    alt: "Three Cafe Finder screens on phones",
    showcase: { src: "/work/cafe-finder.webp", alt: "The 2026 Cafe Finder on three phones: the home map, the ICHA TEA cafe page and Find a Cafe", tag: "cafefind_26 0.99" },
    links: [
      { label: "Open the app", href: "https://101579898.github.io/Cafefind/" },
      { label: "See the code", href: "https://github.com/101579898/Cafefind" },
    ],
    hue: 8,
  },
  // Placeholders from Kiara's project slides (school projects); fuller case studies to come.
  {
    slug: "ar-cultural-salon",
    shows: "Shows my values: learning about beauty and culture through an experience.",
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
  // A group assignment. Everything below comes from the team's own screen guide and
  // components sheet; the roles are Kiara's own words.
  {
    slug: "a-word-for-home",
    section: "working",
    title: "A Word for Home",
    type: "Web app · Group project",
    role: "Formatting and hardware",
    objectiveTitle: "The team",
    objective: "A group assignment: Jada did the UI design, and I did the formatting and hardware and helped with a few frames.",
    summary: "A community language-sharing app about culture, memory and connection: discover words that feel like home, hear them, save them, practise, and share your own.",
    intro:
      "A Word for Home is a community language-sharing app built around culture, memory and connection. People discover meaningful words, hear how they're pronounced, save their favourites and practise them. They can also share a word of their own, together with their voice and the story that makes it feel like home.",
    chapters: [
      {
        eyebrow: "The flow",
        title: "How it flows",
        lead: "Eleven screens, from a first hello to a word you can call your own.",
        cards: [
          { title: "Arrive", text: "A landing page invites people to discover words that carry a feeling of home. Then they choose the languages they speak, grew up with or would like to explore." },
          { title: "Discover", text: "Home gathers the community collection, with themed sets like \"Around the table\": words connected to food, conversation and being together." },
          { title: "Keep", text: "Each word has its meaning, a pronunciation to play and the story of the person who shared it. Saved words go into a personal phrasebook to return to." },
          { title: "Practise", text: "Practice begins by listening to someone's voice, then recording your own attempt, and ends on a reflection with options to try again or go back to saved words." },
        ],
      },
    ],
    decisions: [
      { title: "Connection over perfect accents", text: "Practice has no scores. It starts with someone else's voice and ends with \"You made room for a new word\": the goal isn't to sound like someone else, it's to connect in your own voice." },
      { title: "Every word has a story", text: "Word pages put the contributor's story beside the meaning and pronunciation, like Lucía's memory of merienda at her abuela's kitchen table in Madrid." },
    ],
    palette: {
      title: "Paper, forest and citrus",
      text: "The design system's colours: warm paper and deep forest green, with citrus and clay for the word cards and audio players.",
      credit: "UI design by Jada.",
      colors: [
        { name: "Paper", hex: "#F6F3EB" },
        { name: "Forest", hex: "#243B30" },
        { name: "Secondary text", hex: "#656D63" },
        { name: "Border", hex: "#DBDED2" },
        { name: "Citrus", hex: "#DCE6AD" },
        { name: "Clay", hex: "#EDD4C5" },
      ],
    },
    galleryHeading: "More screens",
    gallery: [
      { src: "/work/word/guide-2.webp", alt: "Screen guide, screens 6 to 10: the merienda page while listening and once saved, the personal phrasebook, practice listening first and practice recording", wide: true },
      { src: "/work/word/reflection.webp", alt: "Screen 11, practice reflection: \"You made room for a new word\", beside the app icon, a lowercase a under a roof" },
      { src: "/work/word/components.webp", alt: "Components sheet: buttons, bottom navigation, language chips, audio players and the six colours" },
    ],
    showcase: { src: "/work/word/guide-1.webp", alt: "Screen guide, screens 1 to 5: the landing page, language setup, Discover, the Around the table collection and the merienda word page", tag: "word_01 0.99" },
    screen: "/work/a-word-for-home-phone.webp",
    image: "/work/a-word-for-home-phone.webp",
    alt: "The A Word for Home language setup screen: \"What does home sound like?\" with fields for your name, where home is, and the languages in your life",
    links: [{ label: "Open the app", href: "https://a-word-for-home-d64bb0.web.app/" }],
    hue: 150,
  },
  {
    slug: "rehab-hci-home",
    shows: "Shows my values: technology that supports people of all abilities, at home.",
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
      "A paper I took a real interest in: a proposal for how UHN rehab centres could use motion-sensing technology so patients can continue their rehab at home. It uses BDRehab, a Kinect-based rehab system from researchers in Spain, as a case study, and looks at what UHN should consider before adopting something similar.",
    objectiveTitle: "The goal",
    objective:
      "Reduce travel time and waitlists. Toronto General is in the heart of downtown, which is hard to reach for patients who don't live nearby, and harder still when you're already in rehab. The goal is technology that lets patients practise at home while still doing every exercise correctly.",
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
    // From Kiara's HCI Trends paper (linked below): kept short on purpose.
    chapters: [
      {
        eyebrow: "The bigger trend",
        title: "Why rehab is moving home",
        lead: "Most physical therapy happens at home, between appointments. But home exercises are repetitive and nobody is watching, so many people stop. Gamified exergames, games you play by moving your body, are one way the industry is trying to fix that.",
        stats: [
          { value: "350K+", label: "health apps available in app stores worldwide" },
          { value: "+25%", label: "daily steps from Pokémon GO, across 32,000+ users" },
          { value: "80%+", label: "of VR rehab research published in the last ten years" },
          { value: "US$2.3B", label: "expected virtual rehab market by 2030" },
        ],
        statsNote: "More in my HCI Trends paper, linked above.",
      },
    ],
    sources: [
      "Dawson, J., Nee, R., Ramirez, C., Reyes, S., Sanchez, D., Sukhadia, T., & Bartlett, A. (2025). Gamification in mHealth apps for rehabilitation: Protocol for a scoping review. JMIR Research Protocols, 14, e63600.",
      "Exergame Fitness. (2026, February 26). Integrating gamified movement into physical therapy: Best practices for clinicians.",
      "Kang, D., Park, J., & Eun, S.-D. (2023). Home-based virtual reality exergame program after stroke rehabilitation for patients with stroke. Life, 13(12), 2256.",
      "Patel, M. (2026, June 21). 2026 advancements in physical therapy: Technology transforming rehabilitation. SPRY.",
    ],
    outcome:
      "Recommended testing with five real patients and a therapist present, followed by a small pilot, before any full rollout.",
    image: "/work/rehab-hci.webp",
    alt: "Illustration on a phone of a patient and a therapist shaking hands",
    links: [{ label: "Read my paper (PDF)", href: "/Kiara-Gonzalez-Layne-HCI-Trends.pdf" }],
    hue: 210,
  },
];
