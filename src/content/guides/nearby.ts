import type { GuidePage } from "./types";

/** Ten nearby places, split honestly between the lake area and Da Lat city. */
export const nearbyGuides: GuidePage[] = [
  {
    slug: "nearby/tuyen-lam-lake",
    group: "nearby",
    title: "Tuyen Lam Lake Near Clay Tunnel Da Lat: Visit & Combine",
    description:
      "Tuyen Lam Lake sits in the same tourism area as the Clay Tunnel. What the lake offers, how it differs from the sculpture site, and how to combine both without over-scheduling.",
    h1: "Tuyen Lam Lake",
    lead:
      "The clay sculpture site sits within the Tuyen Lam tourism area, but the lake is a separate place with its own access, activities and hours.",
    updated: "Area notes checked 10 November 2026",
    photo: "lake",
    photoAlt: "Still water and pine-covered hills in the Da Lat highlands (historic image)",
    facts: [
      { label: "Type", value: "Reservoir lake in pine country" },
      { label: "Distance from city centre", value: "Short drive; no fixed time published" },
      { label: "Separate ticket", value: "Lake access and boat trips are separate" },
      { label: "Best for", value: "Views, cafés, slow half-day" },
    ],
    sections: [
      {
        title: "What the lake is",
        paragraphs: [
          "Tuyen Lam is a reservoir south of Da Lat, surrounded by pine hills and market gardens. It is the anchor of the tourism area that also contains the sculpture attraction, the Truc Lam monastery and the cable car.",
          "It is not a beach or a swimming site. Water activities depend on operators and current rules, so confirm locally rather than assuming a boat is running.",
        ],
      },
      {
        title: "How it differs from the sculpture site",
        paragraphs: [
          "The clay route is a ticketed, structured walk; the lake is a landscape you move around by road, with separate stops. A ticket for one does not cover the other.",
          "Expect to use a vehicle between the sculpture entrance and lake viewpoints. Walking between them is not a verified or comfortable option on most routes.",
        ],
      },
      {
        title: "A workable combination",
        paragraphs: [
          "Do the sculptures first, early, then take a lake viewpoint and a café stop. If you add the monastery or the cable car, that fills a half-day or more.",
        ],
        bullets: [
          "Morning: sculpture route, 60–90 minutes.",
          "Late morning: lake viewpoint or café.",
          "Optional: Truc Lam monastery, cable car or a boat trip.",
          "Return before the afternoon build-up in the wet season.",
        ],
      },
      {
        title: "Practical notes",
        paragraphs: [
          "There is no verified public bus route to specific lake stops. Arrange a car, taxi or ride-hailing trip with a clear return plan.",
          "Lakeside ground can be uneven and wet. Keep children away from the water edge and do not enter the lake.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Tuyen Lam Lake included with the Clay Tunnel ticket?",
        a: "No. They are separate places with separate access; the sculpture ticket covers the sculpture site only.",
      },
      {
        q: "Can I walk from the Clay Tunnel to the lake?",
        a: "Not on a verified pedestrian route. Plan a vehicle between stops.",
      },
      {
        q: "Is there a boat trip on the lake?",
        a: "Boat operations exist in the area but are not verified here. Check current operation and pricing locally.",
      },
    ],
    related: ["itineraries/half-day", "nearby/truc-lam-monastery", "nearby/happy-hill", "food/tuyen-lam-lake-cafes"],
  },
  {
    slug: "nearby/truc-lam-monastery",
    group: "nearby",
    title: "Truc Lam Zen Monastery: Visiting from the Clay Tunnel Area",
    description:
      "Thiền Viện Trúc Lâm above Tuyen Lam Lake: what to expect, dress and conduct rules, and how it fits with the sculpture route and cable car.",
    h1: "Truc Lam Zen Monastery",
    lead:
      "A working Zen monastery on the hills above Tuyen Lam Lake — a quiet, active religious site rather than a photo set.",
    updated: "Area notes checked 10 November 2026",
    photo: "lake2",
    photoAlt: "Hillside setting above a lake in the Da Lat area (historic image)",
    facts: [
      { label: "Type", value: "Working Zen monastery" },
      { label: "Location", value: "Hills above Tuyen Lam Lake" },
      { label: "Access", value: "Road or cable car; separate from the sculpture site" },
      { label: "Dress", value: "Modest clothing required" },
    ],
    sections: [
      {
        title: "What it is",
        paragraphs: [
          "Thiền Viện Trúc Lâm is a Zen monastery in the Truc Lam lineage, set on a hill overlooking the lake and pine forest. Visitors may walk the grounds and main halls when open, but it remains a place of practice.",
          "It is not part of the sculpture attraction and has its own rules, hours and access arrangements.",
        ],
      },
      {
        title: "Conduct and dress",
        paragraphs: [
          "Cover shoulders and knees, remove hats inside halls, keep voices low and do not photograph monks or worshippers without permission.",
          "Some areas may be closed for ceremonies. Treat a closed door as final rather than a photography obstacle.",
        ],
        bullets: [
          "No smoking, no alcohol, no loud music.",
          "Do not sit on statues or touch altars.",
          "Keep children calm and close.",
        ],
      },
      {
        title: "Getting there and combining stops",
        paragraphs: [
          "The monastery can be reached by road or, when operating, by the cable car from the Robin Hill side. Check current cable-car hours and prices directly; they change.",
          "A sensible half-day: sculpture route early, monastery late morning, lake café on the way back. Adding Datanla as well usually makes the day too long.",
        ],
      },
      {
        title: "Photography",
        paragraphs: [
          "Landscape photography from the grounds is generally accepted; photographing people at prayer is not. Ask before using tripods or drones, and follow any posted restrictions.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the monastery free to enter?",
        a: "No current entry policy is verified here. Check locally, and note that the cable car is a separate paid service.",
      },
      {
        q: "Can I visit in shorts?",
        a: "No. Cover shoulders and knees out of respect; some halls may refuse entry otherwise.",
      },
      {
        q: "How long should I allow?",
        a: "About 45–60 minutes for the grounds and main halls without a ceremony.",
      },
    ],
    related: ["nearby/dalat-cable-car", "nearby/tuyen-lam-lake", "itineraries/half-day", "nearby/robin-hill"],
  },
  {
    slug: "nearby/datanla-waterfall",
    group: "nearby",
    title: "Datanla Waterfall: Adding It to a Clay Tunnel Day",
    description:
      "Datanla Waterfall south of Da Lat: the alpine coaster, walking routes, separate tickets, and why it usually needs its own time slot.",
    h1: "Datanla Waterfall",
    lead:
      "A waterfall and adventure site on the Prenn pass road south of Da Lat, with its own ticketing and a very different pace from the sculpture park.",
    updated: "Area notes checked 10 November 2026",
    photo: "tunnel2",
    photoAlt: "Forest and water in the Da Lat highlands (historic image)",
    facts: [
      { label: "Type", value: "Waterfall and adventure park" },
      { label: "Location", value: "South of Da Lat on the Prenn pass road" },
      { label: "Tickets", value: "Separate from the sculpture site" },
      { label: "Time needed", value: "Two hours or more" },
    ],
    sections: [
      {
        title: "What to expect",
        paragraphs: [
          "Datanla is a multi-level waterfall in forest, developed with an alpine coaster and other activities. Entry, coaster rides and activities are ticketed separately, and prices change.",
          "It is a commercial adventure site rather than a wild trek, which makes it easy to visit but busier than the name suggests.",
        ],
      },
      {
        title: "Fitness and footwear",
        paragraphs: [
          "Paths to the lower falls involve steps and steep sections, and the ground is wet near the water. Wear shoes with grip and expect to climb back up.",
          "The coaster is a ride, not transport: check height and age rules at the ticket office before promising it to children.",
        ],
      },
      {
        title: "Combining with the Clay Tunnel",
        paragraphs: [
          "Both sit south of the city, but the sculpture route and the waterfall each need real time. A half-day for both is tight and usually means rushing one of them.",
          "A better order is waterfall early (cooler, fewer queues) and sculptures later, or the reverse if you want the quietest sculpture light.",
        ],
      },
      {
        title: "What is not verified",
        paragraphs: [
          "Current ticket prices, coaster operating status and activity availability are not verified here. Check at the gate or the operator's own channels rather than relying on an old blog.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Datanla Waterfall near the Clay Tunnel?",
        a: "Both are south of Da Lat city, but they are separate sites with separate tickets and need a vehicle between them.",
      },
      {
        q: "Do I need a ticket for the waterfall?",
        a: "Yes, Datanla has its own ticketing, and the coaster or other activities cost extra. Prices are not verified here.",
      },
      {
        q: "How long does Datanla take?",
        a: "Allow at least two hours, more if you ride the coaster or walk to the lower falls.",
      },
    ],
    related: ["itineraries/full-day", "nearby/dalat-cable-car", "best-time-to-visit", "visit-duration"],
  },
  {
    slug: "nearby/dalat-cable-car",
    group: "nearby",
    title: "Da Lat Cable Car: Robin Hill to Truc Lam Monastery",
    description:
      "The Da Lat cable car links Robin Hill with the Truc Lam monastery above Tuyen Lam Lake. What to check on hours, tickets and combining it with the Clay Tunnel.",
    h1: "Da Lat cable car",
    lead:
      "A short scenic cable car across pine hills and lake water, useful as transport to the monastery and as a viewpoint in its own right.",
    updated: "Operating details not verified",
    photo: "lake",
    photoAlt: "Pine hills and water seen from height in the Da Lat area (historic image)",
    facts: [
      { label: "Route", value: "Robin Hill ↔ Truc Lam monastery" },
      { label: "Type", value: "Scenic gondola, separate ticket" },
      { label: "Hours", value: "Change seasonally — check on the day" },
      { label: "Weather", value: "May suspend in high wind or storms" },
    ],
    sections: [
      {
        title: "Why ride it",
        paragraphs: [
          "The line crosses pine forest and the lake basin, giving an overview of the geography that road travel does not. It also saves the climb to the monastery.",
          "It is a paid attraction in its own right, not part of any sculpture-site ticket.",
        ],
      },
      {
        title: "What to confirm before you go",
        paragraphs: [
          "Cable cars close for maintenance, wind and lightning. Check the operating status on the day, and have a road alternative to the monastery.",
        ],
        bullets: [
          "Current operating hours and last boarding time.",
          "Return ticket versus one-way options.",
          "Whether luggage or large bags are allowed in the cabin.",
          "Accessibility of the boarding stations.",
        ],
      },
      {
        title: "Combining with the Clay Tunnel",
        paragraphs: [
          "The cable car base at Robin Hill is on the city side; the sculpture site is in the lake tourism area. A car is still needed between them.",
          "A realistic half-day: sculpture route early, drive to Robin Hill, cable car to the monastery, return the same way.",
        ],
      },
      {
        title: "Practical notes",
        paragraphs: [
          "Cabins can be warm in direct sun and cold in mist. Carry water and a layer, and keep children seated while boarding.",
        ],
      },
    ],
    faq: [
      {
        q: "Where does the Da Lat cable car go?",
        a: "Between Robin Hill and the Truc Lam monastery area above Tuyen Lam Lake.",
      },
      {
        q: "Is the cable car included in the Clay Tunnel ticket?",
        a: "No. It is a separate paid attraction with its own ticketing.",
      },
      {
        q: "Does it run in the rain?",
        a: "Operation can be suspended in high wind or storms. Check on the day rather than assuming.",
      },
    ],
    related: ["nearby/robin-hill", "nearby/truc-lam-monastery", "itineraries/half-day", "nearby/tuyen-lam-lake"],
  },
  {
    slug: "nearby/robin-hill",
    group: "nearby",
    title: "Robin Hill Da Lat: Viewpoint and Cable Car Base",
    description:
      "Robin Hill above Da Lat: the lookout over the city and lake basin, the cable car station, and how to fit it into a sculpture-tunnel itinerary.",
    h1: "Robin Hill",
    lead:
      "A hilltop lookout on the city side of the lake basin, best known as the lower station of the cable car to Truc Lam.",
    updated: "Area notes checked 10 November 2026",
    photo: "lake2",
    photoAlt: "Elevated view over pine country near Da Lat (historic image)",
    facts: [
      { label: "Role", value: "Viewpoint and cable car station" },
      { label: "Tickets", value: "Separate from the sculpture site" },
      { label: "Time needed", value: "30–60 minutes" },
      { label: "Best light", value: "Morning or late afternoon" },
    ],
    sections: [
      {
        title: "What is there",
        paragraphs: [
          "The hill gives an elevated view across pine slopes toward the lake basin, plus access to the cable car. It is a short stop rather than a destination in itself.",
          "Facilities, gardens and any paid attractions at the top change over time; check on arrival rather than planning around an old description.",
        ],
      },
      {
        title: "Fitting it into the day",
        paragraphs: [
          "Robin Hill works as the start or end of a loop: drive up, ride the cable car to the monastery, return, then continue to the sculpture site or back to the city.",
          "If the cable car is closed, the hill is still a viewpoint, but the monastery then needs a road transfer.",
        ],
      },
      {
        title: "Photography",
        paragraphs: [
          "Morning haze softens the layers of pine ridges; late afternoon gives warmer light but shorter usable time. A short telephoto compresses the ridge lines better than a wide lens.",
        ],
      },
      {
        title: "What is not verified",
        paragraphs: [
          "Parking charges, opening hours and any entrance fee for the hill area are not verified here. Confirm before driving up.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Robin Hill worth a stop?",
        a: "As a viewpoint and cable car base, yes, for 30–60 minutes. It is not a full attraction on its own.",
      },
      {
        q: "Do I pay to enter Robin Hill?",
        a: "Any entrance or parking fee is not verified here. Check on arrival.",
      },
      {
        q: "Can I walk from Robin Hill to the Clay Tunnel?",
        a: "No verified walking route. Use a vehicle between the two.",
      },
    ],
    related: ["nearby/dalat-cable-car", "nearby/truc-lam-monastery", "itineraries/photo-day", "nearby/tuyen-lam-lake"],
  },
  {
    slug: "nearby/happy-hill",
    group: "nearby",
    title: "Happy Hill Da Lat: Lakeside Stop Near the Clay Tunnel",
    description:
      "Happy Hill is a lakeside leisure and photo spot in the Tuyen Lam area. What to expect, how it differs from the sculpture park, and what to check first.",
    h1: "Happy Hill Da Lat",
    lead:
      "A lakeside leisure spot in the Tuyen Lam area built around viewpoints and photo installations — closer in spirit to a garden café than to a sculpture route.",
    updated: "Area notes checked 10 November 2026",
    photo: "lake",
    photoAlt: "Lakeside leisure area in the Da Lat highlands (historic image)",
    facts: [
      { label: "Type", value: "Lakeside leisure and photo spot" },
      { label: "Location", value: "Tuyen Lam lake area" },
      { label: "Tickets", value: "Separate from the sculpture site" },
      { label: "Time needed", value: "45–90 minutes" },
    ],
    sections: [
      {
        title: "What it is",
        paragraphs: [
          "Happy Hill is one of several developed viewpoints around Tuyen Lam, with landscaped terraces, seating and photo setups aimed at visitors who want a lake view without a hike.",
          "It is a commercial leisure space, so expect entrance arrangements, food service and opening hours that differ from the public lake shore.",
        ],
      },
      {
        title: "How it fits with the sculptures",
        paragraphs: [
          "Use it as the rest stop after the clay route: coffee, a view and a slower hour. It does not replace the sculpture visit and is not included in its ticket.",
        ],
      },
      {
        title: "What to confirm",
        paragraphs: [
          "Entrance fee, opening hours, whether food service is running and whether any installation is closed for maintenance are all unverified here.",
        ],
        bullets: [
          "Current entrance charge, if any.",
          "Whether the site is open in the evening.",
          "Parking or drop-off arrangement.",
          "Any minimum spend for seating with a lake view.",
        ],
      },
      {
        title: "A note on expectations",
        paragraphs: [
          "Photo-installation sites change quickly. Arrive without a fixed shot list and check what is actually open rather than hunting for an image from an old post.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Happy Hill part of the Clay Tunnel?",
        a: "No. It is a separate lakeside leisure site in the same tourism area with its own access.",
      },
      {
        q: "Do I need to book?",
        a: "No booking requirement is verified. Check opening status and any entrance charge on the day.",
      },
      {
        q: "How long should I stay?",
        a: "About 45–90 minutes, typically as a café and viewpoint stop.",
      },
    ],
    related: ["nearby/tuyen-lam-lake", "food/tuyen-lam-lake-cafes", "itineraries/half-day", "nearby/truc-lam-monastery"],
  },
  {
    slug: "nearby/dalat-railway-station",
    group: "nearby",
    title: "Da Lat Railway Station: Visiting Before or After the Tunnel",
    description:
      "The 1930s Da Lat station and its short cog railway to Trai Mat: architecture, current train service checks, and why it pairs with a city afternoon.",
    h1: "Da Lat Railway Station",
    lead:
      "A French-era station with art-deco lines and a short heritage rail line — a city stop, not a lake-area one.",
    updated: "General description checked 10 November 2026",
    photo: "hero",
    photoAlt: "Heritage railway architecture in the Da Lat highlands (historic image)",
    facts: [
      { label: "Built", value: "1930s French period" },
      { label: "Known for", value: "Art-deco station building and cog railway" },
      { label: "Route", value: "Short line toward Trai Mat" },
      { label: "Location", value: "Da Lat city, not the lake area" },
    ],
    sections: [
      {
        title: "Architecture",
        paragraphs: [
          "The station building is one of Da Lat's recognisable French-period structures, with a stepped roofline and high, coloured glazing. It is still a working station, not a museum piece behind glass.",
          "The platform and old rolling stock are the reason most people visit, and the building is best photographed in the morning when the light hits the gable.",
        ],
      },
      {
        title: "The heritage train",
        paragraphs: [
          "A short tourist service runs toward Trai Mat village. Schedules, fares and whether the service is operating are not verified here and change with demand and maintenance.",
          "Check at the ticket window on the day. Do not plan a tight connection around a departure you have not confirmed.",
        ],
      },
      {
        title: "Combining with the Clay Tunnel",
        paragraphs: [
          "The station is in the city; the sculpture site is in the Tuyen Lam area. They work on the same day only with a vehicle and a realistic time budget.",
          "A natural pair is station plus market or Lam Vien Square in the afternoon, after a morning at the sculptures.",
        ],
      },
      {
        title: "Practical notes",
        paragraphs: [
          "Respect the working parts of the station: do not walk on tracks beyond permitted areas, and follow staff instructions around moving trains.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the train still running?",
        a: "A short tourist service toward Trai Mat has operated in recent years, but current schedules and fares are not verified here. Check on the day.",
      },
      {
        q: "Is there an entrance fee?",
        a: "A platform or attraction fee has been charged at times. Confirm the current arrangement at the station.",
      },
      {
        q: "How far is it from the Clay Tunnel?",
        a: "It is in Da Lat city rather than the lake tourism area, so allow a vehicle transfer plus traffic time.",
      },
    ],
    related: ["nearby/dalat-market", "nearby/lam-vien-square", "itineraries/one-day-dalat", "miniature-dalat"],
  },
  {
    slug: "nearby/dalat-cathedral",
    group: "nearby",
    title: "Da Lat Cathedral: Visiting the City's Hilltop Church",
    description:
      "Da Lat Cathedral, known for its spire and hilltop position: visiting etiquette, photography, and how it fits an afternoon in the city centre.",
    h1: "Da Lat Cathedral",
    lead:
      "An active Catholic church on a rise above the city centre, known for its tower and the weathervane that gives it a familiar nickname.",
    updated: "General description checked 10 November 2026",
    photo: "tunnel",
    photoAlt: "Church architecture among pines in the Da Lat highlands (historic image)",
    facts: [
      { label: "Type", value: "Active Catholic cathedral" },
      { label: "Known for", value: "Spire and hilltop setting" },
      { label: "Location", value: "Da Lat city centre" },
      { label: "Visit time", value: "20–40 minutes" },
    ],
    sections: [
      {
        title: "What visitors see",
        paragraphs: [
          "The cathedral's tower, stained glass and elevated position make it one of the city's most photographed buildings. The nickname visitors use refers to the weathervane on the spire.",
          "It is a parish church with services, so access to the interior depends on the time of day.",
        ],
      },
      {
        title: "Etiquette",
        paragraphs: [
          "Dress modestly, keep quiet during services, and do not use flash or tripods inside. If a service is in progress, wait outside or leave.",
        ],
        bullets: [
          "Cover shoulders and knees.",
          "No photography of worshippers without permission.",
          "Do not block the entrance steps for portraits.",
        ],
      },
      {
        title: "Photography",
        paragraphs: [
          "Morning light falls on the front elevation; late afternoon gives a warmer side light. The building is large, so a wide lens or a phone at 0.5× from across the forecourt is usually needed.",
        ],
      },
      {
        title: "In a city afternoon",
        paragraphs: [
          "Pair the cathedral with the market and Lam Vien Square. These are close enough in the centre to link on foot or with a short ride, unlike the lake-area sites.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I go inside Da Lat Cathedral?",
        a: "Usually outside service times. Access depends on parish arrangements, so check at the door and respect any closure.",
      },
      {
        q: "Is there an entrance fee?",
        a: "No entrance fee is verified for the church. Any donation is voluntary.",
      },
      {
        q: "Why is it called the chicken church?",
        a: "The nickname comes from the weathervane on the spire, not from the building's official name.",
      },
    ],
    related: ["nearby/dalat-market", "nearby/lam-vien-square", "miniature-dalat", "itineraries/one-day-dalat"],
  },
  {
    slug: "nearby/dalat-market",
    group: "nearby",
    title: "Da Lat Market: Food, Produce and Evening Shopping",
    description:
      "Cho Da Lat in the city centre: what is sold, when it is busiest, food-safety basics, and how to pair it with a sculpture-tunnel morning.",
    h1: "Da Lat Market",
    lead:
      "The city's central market is where Da Lat's produce, preserves and street food concentrate — busiest in the evening, most useful in the morning.",
    updated: "General description checked 10 November 2026",
    photo: "lake2",
    photoAlt: "Market street scene in the Da Lat highlands (historic image)",
    facts: [
      { label: "Type", value: "Central market and night food stalls" },
      { label: "Location", value: "Da Lat city centre" },
      { label: "Best time", value: "Morning for produce, evening for food" },
      { label: "Tickets", value: "None" },
    ],
    sections: [
      {
        title: "What is sold",
        paragraphs: [
          "Fresh produce from the surrounding highlands, dried fruit, coffee, jam, flowers and clothing, plus prepared food in and around the market building.",
          "Prices are negotiable in the market in the usual way; ask before buying and check weight where it matters.",
        ],
      },
      {
        title: "Eating there",
        paragraphs: [
          "Street food is part of the experience. Choose stalls with a quick turnover, eat food that is cooked to order, and drink bottled or boiled water if you are sensitive.",
          "Evening is the busiest and most atmospheric time, with grilled food and hot soy milk around the market edges.",
        ],
        bullets: [
          "Carry small notes; change can be scarce at busy stalls.",
          "Confirm the price before ordering.",
          "Watch bags in crowds.",
        ],
      },
      {
        title: "Timing with the sculpture visit",
        paragraphs: [
          "A morning at the sculpture site followed by an afternoon in the city works well: market, cathedral and Lam Vien Square are all central.",
          "Do not plan to return to the market after a late lake-area visit; stalls close at different times and the centre gets quiet.",
        ],
      },
      {
        title: "Practical notes",
        paragraphs: [
          "Parking in the centre is limited and traffic is dense in the evening. Use a ride-hailing car rather than driving yourself if you are staying nearby.",
        ],
      },
    ],
    faq: [
      {
        q: "What time is Da Lat Market open?",
        a: "The market operates through the day with the busiest food activity in the evening. Individual stalls set their own hours.",
      },
      {
        q: "Is the market good for souvenirs?",
        a: "Yes, for coffee, jam, dried fruit, flowers and local clothing. Compare prices between stalls.",
      },
      {
        q: "Can I visit after the Clay Tunnel?",
        a: "Yes, but it needs a vehicle transfer back to the city centre; the market is not in the lake area.",
      },
    ],
    related: ["nearby/lam-vien-square", "nearby/dalat-cathedral", "food/near-clay-tunnel", "itineraries/one-day-dalat"],
  },
  {
    slug: "nearby/lam-vien-square",
    group: "nearby",
    title: "Lam Vien Square: Da Lat's Central Lakeside Plaza",
    description:
      "Lam Vien Square by Xuan Huong Lake: the artichoke-bud structures, evening atmosphere, events, and how to end a Da Lat day there.",
    h1: "Lam Vien Square",
    lead:
      "A wide plaza beside Xuan Huong Lake, marked by two glass artichoke-bud structures — the city's easiest evening gathering point.",
    updated: "General description checked 10 November 2026",
    photo: "lake",
    photoAlt: "Lakeside plaza in central Da Lat (historic image)",
    facts: [
      { label: "Location", value: "Central Da Lat, beside Xuan Huong Lake" },
      { label: "Known for", value: "Artichoke-bud glass structures" },
      { label: "Best time", value: "Late afternoon and evening" },
      { label: "Tickets", value: "None for the public plaza" },
    ],
    sections: [
      {
        title: "What it is",
        paragraphs: [
          "Lam Vien Square is a public open space at the edge of the city's central lake, with the two sculptural glass forms that have become a Da Lat signature. Street food, performers and events gather around it in the evening.",
          "It is free to walk through and works as a meeting point rather than a ticketed attraction.",
        ],
      },
      {
        title: "Best time to go",
        paragraphs: [
          "Late afternoon gives you the lake light, and early evening brings the food stalls and cooler air. Midday is exposed and empty.",
        ],
      },
      {
        title: "Photography",
        paragraphs: [
          "The glass structures photograph best at dusk when interior light balances the sky. A phone's night mode and a steady hand are enough; avoid blocking walkways with a tripod.",
        ],
      },
      {
        title: "Pairing with other city stops",
        paragraphs: [
          "The square, the market and the cathedral are all central and can be linked in one afternoon after a morning at the sculpture site.",
          "It is not walkable from the Tuyen Lam lake area; plan a ride back into town.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Lam Vien Square free?",
        a: "The public plaza is free to walk through. Individual events or services may charge separately.",
      },
      {
        q: "When is it liveliest?",
        a: "Early evening, when food stalls and visitors gather and the structures light up.",
      },
      {
        q: "Can I walk there from the market?",
        a: "Yes, both are in the city centre and close enough to link on foot, depending on your hotel location.",
      },
    ],
    related: ["nearby/dalat-market", "nearby/dalat-cathedral", "itineraries/one-day-dalat", "stay/dalat-city-vs-tuyen-lam"],
  },
];
