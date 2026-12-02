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
    role: "Everything: research, creative brief, site map, interface design and front-end code",
    tools: ["Adobe Illustrator", "HTML", "CSS", "Bootstrap 5", "GitHub Pages"],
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
        text: "I started with a creative brief: who the app is for, what it has to do and how it should feel. Students came first, with remote workers and coffee lovers second. Then I listed the must-haves: a home page split between a map and a list of nearby cafes, simple toggle filters, a page for each cafe and a bottom menu for Home, Favourites and Profile.",
      },
      {
        title: "Map the app",
        text: "Everything branches from Home. Profile holds settings and preferences. Search & Filters covers what students look for: open now, open early, open late, Wi-Fi, outlets and a quiet space. Each Cafe Detail Page shows hours, location, photos, reviews, price and a link to the website, and Favourites keeps your saved cafes.",
        image: "/work/cafe/sitemap.webp",
        alt: "Site map: Home leads to Profile, Search and Filters, Cafe Detail Page and Favourites, each with its own list",
      },
      {
        title: "Design it in Illustrator",
        text: "I designed the cafe page first, because it holds the most information: a big rounded photo, then the name, rating and address, tags, the cafe's story, hours and more photos, on a calm cream background so the photos stand out.",
        image: "/work/cafe/illustrator.webp",
        alt: "Illustrator design of the ICHA TEA cafe page",
        tall: true,
      },
      {
        title: "Turn it into code",
        text: "Then I rebuilt the designs as a phone-sized site with HTML, CSS and Bootstrap 5, kept the same palette and spacing as my Illustrator files, and published it on GitHub Pages so anyone can try it.",
        image: "/work/cafe/cafe.webp",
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
      "A working app you can open today, built from a brief I wrote around a real problem in my own student life. Version 2 turned it into a real map of 69 Toronto cafes. Next, I'd like to add verified opening hours, the Wi-Fi and outlet filters from my brief, and test it with classmates who study late.",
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
      // newest first; a little of the original stays below it
      versions: [
        {
          label: "Version 2 · Updated",
          status: "#66281F",
          text: "I came back and rebuilt it: an interactive map with 69 real Toronto cafes, an Explore page, saved cafes and a profile, in the same warm palette with more berry red.",
          items: [
            { title: "Home", text: "A greeting, search, quick categories like Coffee, Matcha & tea and Pastries, and a map of nearby cafes.", image: "/work/cafe/v2/home.webp", alt: "Updated Cafe Finder home screen with search, four category cards and a map" },
            { title: "The map", text: "Every cafe pinned on a live map of Toronto, with a pull-up list and filters underneath.", image: "/work/cafe/v2/map.webp", alt: "Updated map screen with cafe pins across Toronto and a list below" },
            { title: "Explore", text: "Search your collection by name, street or type, and save cafes with one tap.", image: "/work/cafe/v2/explore.webp", alt: "Explore screen with search, filter chips and cafe cards" },
            { title: "Cafe page", text: "Photo, type, address and tags, with Directions, Save, Favourite and View on map.", image: "/work/cafe/v2/cafe.webp", alt: "Updated ICHA TEA cafe page with Directions, Save, Favourite and View on map buttons" },
          ],
        },
        {
          label: "Version 1 · The original",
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
    links: [
      { label: "Open the app", href: "https://101579898.github.io/Cafefind/" },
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
    // From Kiara's HCI Trends paper: the bigger trend this proposal sits in.
    chapters: [
      {
        eyebrow: "The bigger trend",
        title: "Why rehab is moving home",
        lead: "Most of physical therapy happens outside the clinic. Patients go home with exercises to do between appointments, and the ones who keep them up recover better. But home exercises are repetitive and nobody is watching, so many people stop.",
        paragraphs: [
          "One way the industry is trying to fix this is with exergames: video games you play by moving your body. They are part of mobile health, or mHealth, which uses phones, tablets and apps to care for people outside the clinic and keep patients and providers in touch.",
          "Many of these apps use gamification, adding game features like points, levels, progress bars and challenges to something that isn't a game, so people feel more motivated to keep going. Regular games show how strong this can be. Pokémon GO wasn't made as a health app, but it still raised daily step counts by 25% across more than 32,000 users.",
          "Rehab apps are still early with game features, and there isn't strong proof yet that they help patients heal. That's exactly why the HCI design matters so much.",
        ],
        stats: [
          { value: "350K+", label: "health apps available in app stores worldwide" },
          { value: "+25%", label: "daily steps from Pokémon GO, across 32,000+ users" },
          { value: "80%+", label: "of VR rehab research published in the last ten years" },
          { value: "US$2.3B", label: "expected virtual rehab market by 2030, growing about 24.4% a year" },
        ],
        statsNote: "Exergaming research jumped after 2010 and peaked in 2020 to 2021 (Kayhan et al., 2025). Market estimate from P&S Intelligence.",
      },
      {
        eyebrow: "Who's investing",
        title: "The industry is already here",
        cards: [
          { title: "Penumbra", text: "Makes the REAL y-Series, a full-body VR rehab system, and has teamed up with the U.S. Veterans Health Administration to test, build and roll out VR rehab tools." },
          { title: "Hinge Health", text: "Uses motion tracking to guide people through exercise therapy at home. It went public in May 2025, raised about $437 million and grew its revenue by 51% that year." },
          { title: "Clinics", text: "Therapists are starting to use game features like levelling up, feedback and task-based challenges as a way to deliver therapy, not replace it (Exergame Fitness, 2026)." },
        ],
      },
      {
        eyebrow: "Designing for patients",
        title: "What good rehab HCI needs",
        lead: "These tools only work if they're designed with the patient in mind. If an app is confusing, patients will quit it the same way they quit their home exercises.",
        cards: [
          { title: "Easy to use", text: "Simple screens and clear steps, so patients spend their energy on the exercise, not the interface." },
          { title: "Clear about what to do", text: "Show exactly which movement comes next and whether it was done right." },
          { title: "Fun, not too much", text: "Points and challenges should motivate without overwhelming or distracting." },
          { title: "Made for every body", text: "Many rehab patients are older, in pain or can't move very well. The app has to work for them, not just for people who already like video games." },
          { title: "Supports the therapist", text: "A game can track movement, but it doesn't have a therapist's experience or personal connection. It should help therapy, never replace it." },
        ],
      },
      {
        eyebrow: "What's next",
        title: "Where AI could help",
        paragraphs: [
          "Some healthcare facilities are looking into AI tools that compare a patient's movements to data from healthy people (Patel, 2026). Since every body and injury is different, this could help therapists build plans that fit each patient, faster than they could by hand.",
          "AI could also correct a patient's form in real time and predict how their recovery will go. For someone exercising alone at home, that means knowing right away if a movement is wrong, and fixing it before they get hurt.",
          "If designers, developers and therapists work together, exergames and AI can help solve the real problem: keeping patients motivated after they leave the clinic.",
        ],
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
    hue: 210,
  },
];
