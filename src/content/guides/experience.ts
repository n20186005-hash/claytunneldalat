import type { GuidePage } from "./types";

/** Eight on-site pages: what the sculptures are, the signature features, and how to photograph them. */
export const experienceGuides: GuidePage[] = [
  {
    slug: "clay-sculptures",
    group: "experience",
    title: "Clay Sculptures at Da Lat's Sculpture Tunnel: What You'll See",
    description:
      "What the provincial directory describes at Đường Hầm Điêu Khắc: unbaked-clay architectural and landscape reproductions, how the route is organised, and material care rules.",
    h1: "The clay sculptures of Da Lat",
    lead:
      "The attraction's identity is the material: unbaked clay shaped into architectural and landscape scenes rather than carved stone or cast bronze.",
    updated: "Directory description checked 30 October 2026",
    photo: "tunnel",
    photoAlt: "Red clay relief and figures along the sculpture route in Da Lat (historic image)",
    facts: [
      { label: "Material", value: "Unbaked clay (per provincial directory)" },
      { label: "Subjects", value: "Da Lat and Vietnamese landmarks, landscapes" },
      { label: "Route style", value: "Outdoor sculpture path" },
      { label: "Touch policy", value: "Do not touch or climb" },
    ],
    sections: [
      {
        title: "A material that changes the rules",
        paragraphs: [
          "Clay is soft before firing and remains vulnerable after drying. That is why the most important rule here is also the simplest: look, photograph, do not touch.",
          "Rain darkens the surface and can soften exposed edges. Any figure behind a barrier or under cover is being protected, not hidden.",
        ],
      },
      {
        title: "Subjects and scale",
        paragraphs: [
          "The provincial tourism directory describes reproductions of Da Lat and Vietnamese architecture and landscapes. Expect scenes that condense landmarks into walkable tableaux rather than isolated statues on plinths.",
          "Treat every scene as an artistic interpretation. A clay church or station is not a historic building, and proportions are deliberately compressed for effect.",
        ],
        bullets: [
          "Architectural scenes: buildings and streetscapes recreated at reduced scale.",
          "Landscape scenes: hills, water and planting built into the route.",
          "Figurative work: faces, animals and human groups worked in relief.",
        ],
      },
      {
        title: "How to read the route",
        paragraphs: [
          "Walk one direction and photograph on the return leg. That halves the crowd problem and lets you see which scenes deserve more time.",
          "Groups tend to stop at the first large subject, so the middle of the route is often quieter than the entrance.",
        ],
      },
      {
        title: "Care and etiquette",
        paragraphs: [
          "Stay on the path, keep children off plinths, and do not sit or lean on figures for a photograph. Follow staff direction where a section is roped off.",
        ],
        bullets: [
          "No climbing, no sitting on sculptures.",
          "No wet hands or drinks held over the clay.",
          "Ask before photographing other visitors or staff.",
          "Take litter out with you.",
        ],
      },
      {
        title: "What is not verified",
        paragraphs: [
          "Detailed authorship, construction dates, the number of figures and any restoration programme are not documented in the sources used here. Descriptions that present exact counts or artist names should be treated cautiously.",
        ],
      },
    ],
    faq: [
      {
        q: "What are the sculptures made of?",
        a: "The provincial tourism directory describes unbaked clay used for architectural and landscape reproductions.",
      },
      {
        q: "Can I touch the sculptures?",
        a: "No. Clay marks and softens easily, so keep hands off and follow barriers and staff instructions.",
      },
      {
        q: "Are they copies of real Da Lat buildings?",
        a: "They are artistic representations of landmarks and landscapes, not replicas built to architectural scale.",
      },
      {
        q: "How many sculptures are there?",
        a: "No verified count is published. Treat specific numbers in third-party articles with caution.",
      },
    ],
    related: ["what-to-see", "miniature-dalat", "history", "photo-spots"],
  },
  {
    slug: "infinity-lake",
    group: "experience",
    title: "Infinity Lake at Clay Tunnel Da Lat: What to Expect",
    description:
      "Infinity Lake is the water-and-face feature visitors ask about at Clay Tunnel Da Lat. What is known, how to photograph it, and what still needs checking on site.",
    h1: "Infinity Lake at Clay Tunnel Da Lat",
    lead:
      "The water feature known as Infinity Lake is the attraction's most photographed subject. Details of its construction and any access rules are not documented publicly.",
    updated: "Feature details not independently verified",
    photo: "lake",
    photoAlt: "Water feature and clay sculptures in the Da Lat sculpture park (historic image)",
    facts: [
      { label: "What it is", value: "Water feature with sculpted faces" },
      { label: "Access", value: "Included in the site visit (confirm on arrival)" },
      { label: "Best light", value: "Overcast or early morning" },
      { label: "Verified dimensions", value: "None published" },
    ],
    sections: [
      {
        title: "Why it draws a crowd",
        paragraphs: [
          "Water, reflection and large sculpted faces create the kind of image that works on a phone screen without editing. That is also why the viewpoint queues.",
          "The feature is part of the sculpture landscape rather than a separate ticketed attraction. Confirm at the entrance that the area is open on your visit day.",
        ],
      },
      {
        title: "Photographing it",
        paragraphs: [
          "Reflections need still water and a low angle. Shoot low, keep the horizon level and include one strong vertical element so the frame does not read as flat colour.",
          "On bright days the water blows out to white. Overcast light or early morning gives you detail in both the faces and the surface.",
        ],
        bullets: [
          "Wipe the lens: spray from the water lands on front elements.",
          "Bracket exposure if your phone allows it.",
          "Avoid stepping onto wet edges or over barriers for a lower angle.",
        ],
      },
      {
        title: "Etiquette around the water",
        paragraphs: [
          "Do not enter the water, stand on the sculpted edge or hold a child over the feature for a photograph. Wet clay and wet stone are both slippery.",
          "Keep group shots short at the main viewpoint so others can use it, and move to a secondary angle for the individual portraits.",
        ],
      },
      {
        title: "What to verify on site",
        paragraphs: [
          "Opening status of the water feature, any maintenance closure, and whether tripods or commercial shoots need permission are all unconfirmed in public sources.",
          "Ask staff before using large equipment or props. A standard entrance ticket should not be assumed to authorise commercial photography.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Infinity Lake inside Clay Tunnel Da Lat?",
        a: "It is a feature of the sculpture landscape rather than a separate attraction, but confirm the area is open when you arrive.",
      },
      {
        q: "Do I need a separate ticket for Infinity Lake?",
        a: "No separate ticket is published. The site is visited on one entrance ticket; check what is included at the window.",
      },
      {
        q: "When is the best time to photograph it?",
        a: "Early morning or overcast light. Midday sun flattens the faces and blows out the water surface.",
      },
      {
        q: "Can I fly a drone over the lake?",
        a: "No drone permission is published. Ask the venue and check Vietnamese drone rules before flying anywhere.",
      },
    ],
    related: ["photo-spots", "photography-guide", "clay-sculptures", "visit-duration"],
  },
  {
    slug: "miniature-dalat",
    group: "experience",
    title: "Miniature Da Lat: The Clay City Inside the Sculpture Tunnel",
    description:
      "Clay versions of Da Lat landmarks — station, churches, streetscapes — and how the miniature city connects to the real buildings you can still visit in town.",
    h1: "Miniature Da Lat in clay",
    lead:
      "One of the route's pleasures is recognising real Da Lat buildings at reduced scale, then meeting the originals later in your trip.",
    updated: "Descriptions checked 10 November 2026",
    photo: "hero",
    photoAlt: "Clay architectural models in a landscaped setting in Da Lat (historic image)",
    facts: [
      { label: "Theme", value: "Da Lat landmarks in clay" },
      { label: "Real counterparts", value: "Station, churches, city landmarks" },
      { label: "Scale", value: "Compressed, artistic" },
      { label: "Best for", value: "Visitors who know Da Lat" },
    ],
    sections: [
      {
        title: "What a miniature city does",
        paragraphs: [
          "Reducing a city to tableaux makes relationships visible: hills, lake, church spires and station roof lines read as one composition instead of separate stops.",
          "The models are interpretations. Roof pitches, colours and proportions are adjusted for the setting, so do not use them as architectural references.",
        ],
      },
      {
        title: "Landmarks you can still visit",
        paragraphs: [
          "Da Lat Railway Station, the city's churches and the market area all exist as working places in town. Seeing a clay version first is a useful orientation, not a substitute for the building.",
        ],
        bullets: [
          "Da Lat Railway Station: the 1930s station and its short cog line to Trai Mat.",
          "Da Lat Cathedral: the cathedral known for its spire and hilltop position.",
          "Lam Vien Square: the city-centre plaza with its artichoke-bud forms.",
          "Da Lat Market: the practical morning and night market hub.",
        ],
      },
      {
        title: "Reading the scenes with children",
        paragraphs: [
          "A miniature city is a good way to keep children engaged: ask them to find the church spire, the station roof or the lake in the scene.",
          "Keep the game on the path. Pointing is fine; climbing on the models is not.",
        ],
      },
      {
        title: "Photographing scale models",
        paragraphs: [
          "Shoot from a low angle close to the model to make it read as a building rather than a toy, and avoid including the barrier in the frame.",
          "A slightly longer lens compresses the scene and hides the surrounding park, which makes the miniature look more convincing.",
        ],
      },
      {
        title: "What is not documented",
        paragraphs: [
          "Which specific buildings are represented, and whether the selection changes, is not published. Build your expectations around the theme, not a checklist.",
        ],
      },
    ],
    faq: [
      {
        q: "Which buildings are recreated in clay?",
        a: "The provincial directory describes Da Lat and Vietnamese architectural and landscape reproductions without listing each building. Expect recognisable city landmarks.",
      },
      {
        q: "Are the miniatures accurate models?",
        a: "No. They are artistic interpretations with adjusted scale and detail, not measured replicas.",
      },
      {
        q: "Can I visit the real buildings afterwards?",
        a: "Yes. The railway station, cathedral, market and Lam Vien Square are separate city attractions with their own hours and access.",
      },
      {
        q: "Is this section good for children?",
        a: "It is the easiest part of the route for children to enjoy, as long as they stay off the models.",
      },
    ],
    related: ["clay-sculptures", "nearby/dalat-railway-station", "nearby/dalat-cathedral", "what-to-see"],
  },
  {
    slug: "history",
    group: "experience",
    title: "Clay Tunnel Da Lat History: What Is Actually Documented",
    description:
      "Construction dates, founders and expansion history for Đường Hầm Điêu Khắc are poorly documented. What the provincial directory establishes and what remains unverified.",
    h1: "History of the Clay Tunnel",
    lead:
      "Most online histories of this site repeat each other without citations. Here is what the provincial directory establishes, and where the record simply stops.",
    updated: "Source review 30 October 2026",
    photo: "tunnel2",
    photoAlt: "Clay relief detail on the sculpture route in Da Lat (historic image)",
    facts: [
      { label: "Operator named in directory", value: "Công ty cổ phần Sao Đà Lạt" },
      { label: "Location recorded", value: "Tuyen Lam tourism area" },
      { label: "Opening date", value: "Not documented in reviewed sources" },
      { label: "Founder / artist", value: "Not documented in reviewed sources" },
    ],
    sections: [
      {
        title: "What the directory does establish",
        paragraphs: [
          "The Lam Dong provincial tourism directory lists the attraction, associates it with Công ty cổ phần Sao Đà Lạt, and places it on Đường Hoa Hồng in the Tuyen Lam tourism area.",
          "It describes the site as architectural and landscape reproductions made with unbaked clay. That is the core of the verifiable description.",
        ],
      },
      {
        title: "What is not established",
        paragraphs: [
          "No reviewed source gives a construction date, a founding story, the number of figures, a designer's name or a documented expansion timeline.",
          "Articles that supply exact years and biographies without citations may be repeating an earlier marketing text. They are not treated as fact here.",
        ],
        bullets: [
          "Opening year: unverified.",
          "Original designer or sculptor: unverified.",
          "Construction duration and later additions: unverified.",
          "Any record-breaking claim: unverified.",
        ],
      },
      {
        title: "Context: Da Lat as a resort city",
        paragraphs: [
          "Da Lat developed as a French-era hill station, and its mild climate, pine landscape and lake remain the basis of its tourism economy. A clay park fits that pattern: a constructed landscape built for visits and photographs.",
          "That broader context is well documented; the specific history of this attraction is not.",
        ],
      },
      {
        title: "How to use an unverified history",
        paragraphs: [
          "If a detail matters to you — a date for a school project, an artist's name for an article — ask the operator directly and cite them, rather than repeating a blog.",
          "This guide will update the page if a dated, attributable source becomes available.",
        ],
      },
    ],
    faq: [
      {
        q: "When was Clay Tunnel Da Lat built?",
        a: "No construction date is documented in the reviewed sources. Treat specific years in third-party articles as unverified.",
      },
      {
        q: "Who built it?",
        a: "The provincial directory associates the attraction with Công ty cổ phần Sao Đà Lạt. Individual designers or artists are not documented.",
      },
      {
        q: "Is it a natural cave?",
        a: "No. It is a constructed sculpture landscape; the name does not describe a natural tunnel.",
      },
      {
        q: "Why is it called a tunnel?",
        a: "The Vietnamese name refers to a sculpted passage through the site. The route is outdoors rather than a covered cave.",
      },
    ],
    related: ["clay-sculptures", "what-to-see", "nearby/dalat-railway-station", "opening-hours"],
  },
  {
    slug: "photo-spots",
    group: "experience",
    title: "Clay Tunnel Da Lat Photo Spots: Where to Stand",
    description:
      "Where to shoot at Clay Tunnel Da Lat: the water feature, clay streetscapes, framed archways and long-path compositions, with crowd timing for each.",
    h1: "Photo spots at Clay Tunnel Da Lat",
    lead:
      "Where to stand is a different question from how to shoot. This page covers positions and timing; the photography guide covers settings and light.",
    updated: "Positions described from public sources; verify on site",
    photo: "lake2",
    photoAlt: "Wide view of the sculpture park route in Da Lat (historic image)",
    facts: [
      { label: "Signature shot", value: "Water feature and sculpted faces" },
      { label: "Quietest time", value: "First hour after opening" },
      { label: "Best light", value: "Morning side light, overcast midday" },
      { label: "Tripods", value: "Ask before use" },
    ],
    sections: [
      {
        title: "The water feature",
        paragraphs: [
          "The reflective pool with sculpted faces is the shot most visitors come for. Stand low and slightly off-axis so the reflection is not broken by your own silhouette.",
          "Expect a queue at the obvious position. A two-metre shift to the side often gives a cleaner frame with nobody behind you.",
        ],
      },
      {
        title: "Clay streetscapes and archways",
        paragraphs: [
          "Framing a clay building through an arch or between two figures gives depth that a flat frontal shot lacks. Use the route's own structures as a frame rather than adding props.",
          "Watch the edges: barriers, signage and other visitors creep into wide frames. Take one step forward and re-check.",
        ],
      },
      {
        title: "The long path",
        paragraphs: [
          "A path receding between sculptures is the reliable 'place' photograph. Shoot from knee height with the path entering from a corner, and wait for a gap in people.",
          "Early morning gives you both the empty path and long shadows; midday gives you heat haze and hard edges.",
        ],
      },
      {
        title: "Portraits",
        paragraphs: [
          "For people pictures, put the sculpture behind and to one side, then expose for the face. Clay is mid-toned and forgiving; the sky is not.",
          "Avoid standing on plinths or leaning on figures. A slightly lower camera position is safer and usually better.",
        ],
      },
      {
        title: "Crowd timing by spot",
        paragraphs: [
          "The entrance scenes fill first, the water feature second, and the far end of the route stays quiet longest. Walk to the back, shoot forward, and finish at the entrance as groups arrive.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the best photo spot at Clay Tunnel Da Lat?",
        a: "The water feature with sculpted faces is the signature subject, followed by the clay streetscapes and the long path between figures.",
      },
      {
        q: "When are the photo spots least crowded?",
        a: "In the first hour after opening on a weekday. Coach groups tend to arrive later in the morning.",
      },
      {
        q: "Can I use a tripod?",
        a: "No tripod policy is published. Ask staff before setting one up, and never block the path.",
      },
      {
        q: "Is there a fee for photography?",
        a: "No separate photography fee is published, but commercial shoots usually need permission. Ask before bringing professional equipment.",
      },
    ],
    related: ["photography-guide", "infinity-lake", "best-time-to-visit", "couples-guide"],
  },
  {
    slug: "photography-guide",
    group: "experience",
    title: "Photography Guide for Clay Tunnel Da Lat (Phone & Camera)",
    description:
      "Camera and phone settings for clay subjects in Da Lat: exposure for red earth, wide versus long lenses, wet-weather shooting, portraits and editing.",
    h1: "Photographing Clay Tunnel Da Lat",
    lead:
      "Clay is a mid-tone, high-texture subject that punishes overexposure and rewards side light. These settings work with a phone or a camera.",
    updated: "Technique guide, 10 November 2026",
    photo: "tunnel2",
    photoAlt: "Textured clay surface detail in Da Lat (historic image)",
    facts: [
      { label: "Best light", value: "Early side light or overcast" },
      { label: "Exposure bias", value: "−0.3 to −0.7 in sun" },
      { label: "Useful lens", value: "24–35mm wide, 50–85mm for detail" },
      { label: "Main risk", value: "Blown highlights on pale clay" },
    ],
    sections: [
      {
        title: "Exposure and colour",
        paragraphs: [
          "Red clay reflects warm light and pale surfaces clip early. Dial in −0.3 to −0.7 EV in direct sun and check the histogram rather than the preview.",
          "Auto white balance drifts warm in late afternoon. Shoot raw if you can, or set a daylight preset and correct later.",
        ],
      },
      {
        title: "Lens choice",
        paragraphs: [
          "A 24–35mm equivalent gets the whole scene and the path; a 50–85mm compresses figures and isolates faces. Ultra-wide exaggerates gaps between sculptures, which helps small spaces but distorts faces at the edges.",
          "On a phone, avoid digital zoom: move closer, or switch to the main lens and crop later.",
        ],
        bullets: [
          "Wide: path scenes, water feature, group shots.",
          "Standard: streetscapes and architectural models.",
          "Telephoto: face details and compressed rows of figures.",
        ],
      },
      {
        title: "Shooting in rain and overcast",
        paragraphs: [
          "Overcast light removes hard shadows and saturates the clay, which suits relief work. Wet surfaces add contrast and reflections but also spray on the lens.",
          "Carry a microfibre cloth, shoot from shelter, and avoid changing lenses in the open. Rain drops on the front element read as soft grey blobs across the frame.",
        ],
      },
      {
        title: "People and portraits",
        paragraphs: [
          "Expose for faces, not the sculpture. Put the sun behind the subject and use the clay as a warm reflector, or find shade where the light is even.",
          "Ask before photographing other visitors, and never direct anyone to climb on a figure for a better composition.",
        ],
      },
      {
        title: "Editing without lying",
        paragraphs: [
          "Lift shadow detail, control highlights and keep the red hue natural. Heavy saturation turns clay orange and makes the image look like a different place.",
          "Do not composite extra sculptures or remove barriers in a way that misrepresents the site.",
        ],
      },
    ],
    faq: [
      {
        q: "What camera settings work at Clay Tunnel Da Lat?",
        a: "Aperture priority at f/5.6–f/8 in daylight, ISO 100–400, and −0.3 to −0.7 EV compensation in direct sun.",
      },
      {
        q: "Is a wide lens or a telephoto better?",
        a: "Both. Wide for the path and water feature, short telephoto for faces and details. A 24–70mm equivalent covers most of it.",
      },
      {
        q: "Can I shoot in the rain?",
        a: "Yes, with protection. Overcast light suits clay, but keep water off the lens and avoid lens changes outdoors.",
      },
      {
        q: "Do I need permission for photos?",
        a: "Personal photography is normally expected, but tripods, props and commercial work should be cleared with staff.",
      },
    ],
    related: ["photo-spots", "rainy-day-guide", "infinity-lake", "best-time-to-visit"],
  },
  {
    slug: "couples-guide",
    group: "experience",
    title: "Clay Tunnel Da Lat for Couples: A Slow Half-Day Plan",
    description:
      "A relaxed couples' route at Clay Tunnel Da Lat and the Tuyen Lam Lake area: timing, photo pairing, café stops and what to book in advance.",
    h1: "Clay Tunnel Da Lat for couples",
    lead:
      "The site works best as a slow morning rather than a tick-box stop: walk the route early, then use the lake area for the rest of the half-day.",
    updated: "Plan checked 10 November 2026",
    photo: "lake",
    photoAlt: "Water and sculpture setting in the Da Lat hills (historic image)",
    facts: [
      { label: "Suggested start", value: "Morning, near opening" },
      { label: "Time on site", value: "About 90 minutes" },
      { label: "Then", value: "Tuyen Lam Lake area" },
      { label: "Book ahead", value: "Return transport" },
    ],
    sections: [
      {
        title: "Why morning works",
        paragraphs: [
          "Quiet paths mean you can photograph each other without a queue behind you, and the light is softer on faces. It also leaves the lake area free for lunch.",
          "Go on a weekday if your dates allow it; weekend coach traffic changes the mood of the whole site.",
        ],
      },
      {
        title: "A simple running order",
        paragraphs: [
          "Walk to the far end first, then work back through the scenes as the entrance area fills. Take the water feature when it is quietest, usually early.",
        ],
        bullets: [
          "Arrive at opening, buy tickets, walk the far end first.",
          "Photograph the water feature before the first group reaches it.",
          "Slow loop back through the clay streetscapes.",
          "Leave for the lake area before midday heat.",
        ],
      },
      {
        title: "Photos of each other",
        paragraphs: [
          "Use the sculpture as background rather than the subject, stand in open shade, and shoot slightly low. A phone at 2× is more flattering than an ultra-wide held close.",
          "Take a few frames of the same pose at different distances; one will have the crowd gap you wanted.",
        ],
      },
      {
        title: "After the sculptures",
        paragraphs: [
          "The Tuyen Lam Lake area has viewpoints, cafés and the Truc Lam monastery. Each is a separate place with its own hours, so do not treat them as one attraction.",
          "If you want a boat or a cable car, check current operation and pricing directly; no third-party price should be assumed.",
        ],
      },
      {
        title: "Practical notes",
        paragraphs: [
          "Agree the return ride before you start, especially in the late afternoon. Bring a layer for cool mornings and grip shoes if the ground is wet.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Clay Tunnel Da Lat good for couples?",
        a: "Yes, as a slow morning combined with the lake area. Early weekday visits are the calmest for photos together.",
      },
      {
        q: "How long should we plan?",
        a: "About 90 minutes on site, then two to three hours in the Tuyen Lam Lake area.",
      },
      {
        q: "Can we book a photographer?",
        a: "No on-site photography service is published. Arrange an independent photographer and confirm the venue's commercial photography rules.",
      },
      {
        q: "What should we bring?",
        a: "Grip shoes, a light layer, water and a cloth for the lens. Keep bags light for narrow sections.",
      },
    ],
    related: ["photo-spots", "itineraries/half-day", "nearby/tuyen-lam-lake", "photography-guide"],
  },
  {
    slug: "what-to-see",
    group: "experience",
    title: "What to See at Clay Tunnel Da Lat: A Priority Order",
    description:
      "A practical order of the main subjects at Clay Tunnel Da Lat, how long each deserves, and what to skip if you arrive late or in bad weather.",
    h1: "What to see at Clay Tunnel Da Lat",
    lead:
      "If you only have an hour, the order matters more than the checklist. Start at the far end and work back toward the entrance.",
    updated: "Route order checked 10 November 2026",
    photo: "tunnel",
    photoAlt: "Clay figures lining the visitor route in Da Lat (historic image)",
    facts: [
      { label: "Priority 1", value: "Water feature with sculpted faces" },
      { label: "Priority 2", value: "Clay architectural scenes" },
      { label: "Priority 3", value: "Relief and figurative details" },
      { label: "Skip first if late", value: "Repeat viewpoints" },
    ],
    sections: [
      {
        title: "The five things worth your time",
        paragraphs: [
          "The site rewards looking closely rather than collecting viewpoints. These are the subjects that justify the walk.",
        ],
        bullets: [
          "The water feature: reflections, sculpted faces and the site's signature image.",
          "Clay architectural scenes: recognisable Da Lat and Vietnamese landmarks at reduced scale.",
          "Landscape construction: how hills, planting and water are built into the route.",
          "Figurative reliefs: faces, animals and human groups worked into walls and panels.",
          "The long path itself: the composition of the route as a whole, best seen from either end.",
        ],
      },
      {
        title: "The order that works",
        paragraphs: [
          "Walk to the furthest point you intend to reach, then photograph on the way back. Groups cluster near the entrance, so the rear of the route is quietest when you arrive.",
          "Do the water feature early if it is your priority. It is the one subject where a queue changes the experience.",
        ],
      },
      {
        title: "If you have 45 minutes",
        paragraphs: [
          "Water feature, one architectural scene, and the path view. Skip duplicate subjects and do not wait for a perfectly empty frame.",
        ],
      },
      {
        title: "If it is raining",
        paragraphs: [
          "Keep to firm surfaces and the closest scenes, then leave. Wet steps and soft clay are not worth a complete loop, and overcast light will still give you a usable photograph at the water.",
        ],
      },
      {
        title: "What is missing from most lists",
        paragraphs: [
          "Most articles list subjects without saying what is verified. The number of sculptures, the identity of every building and any 'largest in Vietnam' claim are not documented in the sources used here.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the main thing to see?",
        a: "The water feature with sculpted faces, followed by the clay architectural scenes and the route's landscape construction.",
      },
      {
        q: "How should I walk the route?",
        a: "Go to the far end first and work back toward the entrance, photographing on the return leg.",
      },
      {
        q: "What can I skip if I am short of time?",
        a: "Repeated viewpoints and secondary figures. Prioritise the water feature and one architectural scene.",
      },
      {
        q: "Is there a map of the route?",
        a: "No route map is published. Ask at the entrance whether a site plan is displayed.",
      },
    ],
    related: ["clay-sculptures", "infinity-lake", "visit-duration", "opening-hours"],
  },
];
