import type { GuidePage } from "./types";

/** Six route plans. Times are planning estimates, not measured journey times. */
export const itineraryGuides: GuidePage[] = [
  {
    slug: "itineraries/half-day",
    group: "itinerary",
    title: "Clay Tunnel Half-Day Itinerary (Lake Area, 4–5 Hours)",
    description:
      "A half-day plan for Clay Tunnel Da Lat plus Tuyen Lam Lake: order of stops, approximate time at each, and what to drop if you are running late.",
    h1: "Clay Tunnel half-day itinerary",
    lead:
      "A morning that fits the sculpture route, a lake viewpoint and a café — without pretending the monastery, cable car and waterfall all belong in the same four hours.",
    updated: "Plan checked 10 November 2026",
    photo: "lake",
    photoAlt: "Lake and pine hills in the Tuyen Lam area near Da Lat (historic image)",
    facts: [
      { label: "Start", value: "About 08:00 from Da Lat city" },
      { label: "Total time", value: "4–5 hours including transfers" },
      { label: "Transport", value: "Car, taxi or ride-hailing" },
      { label: "Fitness", value: "Easy walking, some uneven ground" },
    ],
    sections: [
      {
        title: "The running order",
        paragraphs: [
          "Times are planning estimates. Transfer durations depend on traffic and your starting point, so treat each block as a target rather than a schedule.",
        ],
        bullets: [
          "08:00 — Leave the city centre toward the Tuyen Lam tourism area.",
          "08:30–10:00 — Clay Tunnel: walk to the far end first, photograph on the way back.",
          "10:15–11:15 — Tuyen Lam Lake viewpoint and a short walk; keep children off the water edge.",
          "11:15–12:15 — Café stop in the lake area, or return to the city for lunch.",
          "12:30 — Back in Da Lat for the afternoon.",
        ],
      },
      {
        title: "Why this order",
        paragraphs: [
          "The sculpture site is the only stop with a closing-time risk, so it goes first. Lake light is still good late morning, and the café stop absorbs any delay without breaking the plan.",
          "Doing the monastery first reverses the logic: you would arrive at the sculptures with the coach groups.",
        ],
      },
      {
        title: "What to drop when you are late",
        paragraphs: [
          "Drop the café first, then the lake viewpoint. Keep the sculpture route intact and return to the city.",
        ],
      },
      {
        title: "What this plan deliberately excludes",
        paragraphs: [
          "The cable car, the monastery interior and Datanla Waterfall. Each adds at least an hour with transfers, and stacking them turns a relaxed half-day into a rush.",
        ],
      },
      {
        title: "Practical checks",
        paragraphs: [
          "Confirm the sculpture site's opening time and last entry before leaving, agree the return ride in advance, and carry water. In the wet season, keep the order but shorten each stop.",
        ],
      },
    ],
    faq: [
      {
        q: "Is a half-day enough for the Clay Tunnel and the lake?",
        a: "Yes. About 90 minutes at the sculptures plus a lake viewpoint and a café fits comfortably in four to five hours including transfers.",
      },
      {
        q: "Can I add the cable car?",
        a: "Not comfortably. The cable car and monastery add at least an hour and a half with transfers; use the full-day plan instead.",
      },
      {
        q: "What time should I start?",
        a: "Around 08:00 from the city centre, so you reach the sculpture site before coach groups and before the midday heat.",
      },
    ],
    related: ["itineraries/full-day", "nearby/tuyen-lam-lake", "visit-duration", "taxi-grab-guide"],
  },
  {
    slug: "itineraries/full-day",
    group: "itinerary",
    title: "Clay Tunnel & Tuyen Lam Lake Full-Day Itinerary",
    description:
      "A full day in Da Lat's south: sculpture tunnel, lake, Truc Lam monastery and the cable car, in an order that avoids backtracking and late-afternoon squeezes.",
    h1: "Clay Tunnel and Tuyen Lam Lake day trip",
    lead:
      "A south-Da Lat day that keeps the sculpture route early, uses the cable car as transport rather than a detour, and leaves the evening free.",
    updated: "Plan checked 10 November 2026",
    photo: "lake2",
    photoAlt: "Road through pine country toward the lake area in Da Lat (historic image)",
    facts: [
      { label: "Start", value: "About 07:30 from Da Lat city" },
      { label: "Total time", value: "7–8 hours including meals" },
      { label: "Stops", value: "Sculptures, lake, monastery, cable car" },
      { label: "Difficulty", value: "Moderate: steps and uneven ground" },
    ],
    sections: [
      {
        title: "Morning: sculptures first",
        paragraphs: [
          "Arrive near opening, before coach groups. Walk to the far end and work back, then photograph the water feature on your return when the first wave has moved on.",
          "Allow about 90 minutes on site. If it is raining, cut this to a short loop and move on.",
        ],
      },
      {
        title: "Late morning: lake and lunch",
        paragraphs: [
          "Move to a lake viewpoint for 30–40 minutes, then eat in the lake area or drive back toward the city for a wider choice.",
          "Keep lunch unhurried: the afternoon depends on the cable car running, and a rushed meal buys you nothing.",
        ],
      },
      {
        title: "Afternoon: monastery and cable car",
        paragraphs: [
          "Drive to Robin Hill, ride the cable car across to the Truc Lam side and visit the monastery grounds with modest dress. Return the same way, or arrange a road pickup if the cable car stops running.",
          "If the cable car is closed for wind or maintenance, drive to the monastery instead and treat Robin Hill as a viewpoint.",
        ],
        bullets: [
          "Cable car: confirm hours, last boarding and one-way versus return tickets.",
          "Monastery: cover shoulders and knees, keep voices low, no photography of worshippers.",
          "Allow 45–60 minutes at the monastery and 30 minutes at Robin Hill.",
        ],
      },
      {
        title: "Late afternoon: choose one ending",
        paragraphs: [
          "Either return to the city for the market and Lam Vien Square, or stay for lake light if the weather is clear. Do not attempt both Datanla Waterfall and this plan on the same day.",
        ],
      },
      {
        title: "What makes this day fail",
        paragraphs: [
          "Starting late, adding Datanla, or relying on an unconfirmed cable car schedule. Each one turns a comfortable day into a sequence of rushed stops.",
        ],
      },
    ],
    faq: [
      {
        q: "How many hours do I need for this day?",
        a: "Seven to eight hours including lunch and transfers, starting around 07:30.",
      },
      {
        q: "Should I do the cable car or drive to the monastery?",
        a: "The cable car is scenic but weather-dependent. Check it is running; otherwise drive, and keep the same order.",
      },
      {
        q: "Can I add Datanla Waterfall?",
        a: "Not without dropping the monastery or cable car. Datanla needs two hours or more on its own.",
      },
    ],
    related: ["itineraries/half-day", "nearby/dalat-cable-car", "nearby/truc-lam-monastery", "nearby/tuyen-lam-lake"],
  },
  {
    slug: "itineraries/family-day",
    group: "itinerary",
    title: "Da Lat Family Day: Low-Strength Plan with Kids",
    description:
      "A family day built around short walks, toilets, food and a reliable return: sculptures, a lake stop and an early finish, with realistic alternatives for rain.",
    h1: "Da Lat family day itinerary",
    lead:
      "Built for children and grandparents: two short stops, a proper lunch, and no assumption that everyone can manage steps in the heat.",
    updated: "Plan checked 10 November 2026",
    photo: "tunnel2",
    photoAlt: "Sculpture figures viewed from the path in Da Lat (historic image)",
    facts: [
      { label: "Walking", value: "Two short blocks, under 1 km each" },
      { label: "Total time", value: "4–5 hours with a long lunch" },
      { label: "Stroller", value: "Not recommended; carrier better" },
      { label: "Rain plan", value: "Shorten to one stop" },
    ],
    sections: [
      {
        title: "Morning block",
        paragraphs: [
          "Start at the sculpture site close to opening, when it is cool and quiet. Walk only the nearer half of the route, let the children lead, and leave before fatigue sets in.",
          "Ask at the entrance about toilets before starting; availability is not published.",
        ],
      },
      {
        title: "Lunch and rest",
        paragraphs: [
          "Eat somewhere with seating and shade, ideally back toward the city or at a lake-area café. A sit-down hour resets the day for everyone.",
        ],
      },
      {
        title: "Afternoon block",
        paragraphs: [
          "Choose one: a lake viewpoint with a short flat walk, or a city-centre stop such as Lam Vien Square where children can move freely.",
          "Skip anything with a long staircase or a water edge. Datanla's lower falls are a poor fit for tired small children.",
        ],
      },
      {
        title: "Rain and heat adjustments",
        paragraphs: [
          "Wet weather: one stop only, grippy shoes, and a café with indoor seating. Heat: shift the outdoor block earlier and add a longer indoor break at midday.",
        ],
      },
      {
        title: "Logistics that matter",
        paragraphs: [
          "Book the return ride, carry water and snacks, and keep a change of clothes for small children. Confirm child ticket rules at the window; no child rate is published.",
        ],
      },
    ],
    faq: [
      {
        q: "Is this plan suitable for a 3-year-old?",
        a: "Yes with a carrier, a short route and an early finish. Strollers are not recommended on uneven ground.",
      },
      {
        q: "Are there toilets at the sculpture site?",
        a: "Availability is not published. Ask at the entrance before starting the route.",
      },
      {
        q: "What if it rains?",
        a: "Do one short stop with firm footing and move lunch earlier. Do not attempt a full loop on wet steps.",
      },
    ],
    related: ["family-with-kids", "rainy-day-guide", "nearby/lam-vien-square", "itineraries/half-day"],
  },
  {
    slug: "itineraries/photo-day",
    group: "itinerary",
    title: "Da Lat Photography Itinerary: Sculptures, Lake and City",
    description:
      "A light-driven photo day in Da Lat: sculpture tunnel at opening, lake reflections late morning, city architecture in the afternoon, and a dusk finish.",
    h1: "Da Lat photography itinerary",
    lead:
      "Ordered by light rather than by distance: clay at opening, water before the wind picks up, and city architecture when the sun drops.",
    updated: "Plan checked 10 November 2026",
    photo: "tunnel",
    photoAlt: "Clay relief detail in soft light in Da Lat (historic image)",
    facts: [
      { label: "Start", value: "At opening, about 06:00–07:00" },
      { label: "Key windows", value: "Early side light, overcast midday, dusk" },
      { label: "Gear", value: "24–70mm, cloth, rain cover" },
      { label: "Total time", value: "A full day with breaks" },
    ],
    sections: [
      {
        title: "First light at the sculptures",
        paragraphs: [
          "Arrive at opening. Side light rakes across the clay and the paths are empty; this is the only reliable window for a clean wide shot of the route.",
          "Walk to the far end before shooting, then work back so you are never fighting the crowd at the entrance.",
        ],
      },
      {
        title: "Water before the wind",
        paragraphs: [
          "Reflections need still water. Shoot the water feature before late morning, when breeze and visitors both increase.",
          "Use a low angle, a level horizon and a small aperture if you have a tripod; ask staff first.",
        ],
      },
      {
        title: "Midday: architecture and interiors",
        paragraphs: [
          "Move to the city when the light is hard. The railway station's glazing, the cathedral's shaded side and market interiors all work better under flat light.",
          "This is also the right time to eat and to back up cards.",
        ],
      },
      {
        title: "Dusk",
        paragraphs: [
          "Lam Vien Square's glass structures balance interior and sky light at dusk, and the market gives street-food frames after dark. Handheld night mode is enough; a tripod blocks walkways.",
        ],
      },
      {
        title: "Seasonal adjustments",
        paragraphs: [
          "In the wet season, put the sculpture block first and keep the rest flexible; a cleared afternoon can be worth more than a fixed itinerary. Overcast light is not a problem for clay.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the best time for photography at the Clay Tunnel?",
        a: "The first hour after opening, for empty paths and side light. Overcast midday also works for detail shots.",
      },
      {
        q: "Do I need a tripod?",
        a: "Not for most shots. Ask before using one; they are more useful at dusk in the city than on the sculpture route.",
      },
      {
        q: "Can I shoot the whole plan in one day?",
        a: "Yes, if you keep the sculpture and city blocks separate and do not add the waterfall or cable car.",
      },
    ],
    related: ["photo-spots", "photography-guide", "nearby/lam-vien-square", "nearby/dalat-railway-station"],
  },
  {
    slug: "itineraries/one-day-dalat",
    group: "itinerary",
    title: "One Day in Da Lat: South of the City, Then the Centre",
    description:
      "A single-day Da Lat plan that splits the south (sculpture tunnel and lake) from the centre (station, cathedral, market, Lam Vien Square) without backtracking.",
    h1: "One day in Da Lat",
    lead:
      "Da Lat rewards splitting the day by geography: the Tuyen Lam area in the morning, the city centre from afternoon into evening.",
    updated: "Plan checked 10 November 2026",
    photo: "lake2",
    photoAlt: "Pine hills and water on the southern side of Da Lat (historic image)",
    facts: [
      { label: "Morning", value: "Sculptures and lake area" },
      { label: "Afternoon", value: "City centre architecture" },
      { label: "Evening", value: "Market and Lam Vien Square" },
      { label: "Transport", value: "One vehicle for the morning, walking in town" },
    ],
    sections: [
      {
        title: "Morning south",
        paragraphs: [
          "Leave the city around 08:00 for the sculpture site, then add a lake viewpoint. If you want the monastery, take the cable car or drive; otherwise keep the morning to two stops.",
        ],
      },
      {
        title: "Afternoon centre",
        paragraphs: [
          "Return to the city for lunch, then the railway station and the cathedral. Both are short visits that suit the flatter afternoon light.",
        ],
        bullets: [
          "Station: 30–45 minutes, heritage train subject to the day's schedule.",
          "Cathedral: 20–40 minutes, outside service times.",
          "Coffee stop between the two.",
        ],
      },
      {
        title: "Evening",
        paragraphs: [
          "Market food, then Lam Vien Square as the light goes. Both are central and walkable if your hotel is nearby.",
        ],
      },
      {
        title: "What to leave out",
        paragraphs: [
          "Datanla Waterfall, the full monastery visit and a second lake stop. One day cannot hold them without turning the trip into a transfer marathon.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I see the Clay Tunnel and the city centre in one day?",
        a: "Yes. Morning in the Tuyen Lam area, afternoon and evening in the centre, with one vehicle transfer.",
      },
      {
        q: "Is this plan too rushed?",
        a: "It is full but workable if you keep each stop short and skip the waterfall.",
      },
      {
        q: "Do I need a car?",
        a: "For the southern morning, effectively yes. The city-centre afternoon can be done on foot or with short rides.",
      },
    ],
    related: ["itineraries/two-days-dalat", "nearby/dalat-market", "nearby/dalat-railway-station", "itineraries/half-day"],
  },
  {
    slug: "itineraries/two-days-dalat",
    group: "itinerary",
    title: "Two Days in Da Lat: A South-and-City Split",
    description:
      "A two-day Da Lat plan: day one for Tuyen Lam and the sculpture tunnel, day two for the city centre and the waterfall, with weather and rest built in.",
    h1: "Two days in Da Lat",
    lead:
      "Two days let you keep the south and the city apart, absorb a rainy afternoon without losing a headline stop, and still leave an evening free.",
    updated: "Plan checked 10 November 2026",
    photo: "lake",
    photoAlt: "Highland lake and forest in the Da Lat area (historic image)",
    facts: [
      { label: "Day 1", value: "Sculptures, lake, monastery or cable car" },
      { label: "Day 2", value: "City centre and waterfall" },
      { label: "Buffer", value: "One flexible afternoon" },
      { label: "Transport", value: "Vehicle day 1, mixed day 2" },
    ],
    sections: [
      {
        title: "Day one: the Tuyen Lam side",
        paragraphs: [
          "Sculpture route at opening, lake viewpoint late morning, then the monastery by cable car or road. Lunch in the lake area and an early return to the city.",
          "Keep the evening light: market food or Lam Vien Square, without another major stop.",
        ],
      },
      {
        title: "Day two: city and waterfall",
        paragraphs: [
          "Datanla early, before the coaster queues build, then back to the city for the station, cathedral and market. If the waterfall is rained out, swap it for the station and a long lunch.",
        ],
      },
      {
        title: "Where the buffer goes",
        paragraphs: [
          "Keep the second afternoon flexible. Da Lat's weather changes quickly, and one free block is worth more than a fifth fixed stop.",
        ],
      },
      {
        title: "If you only have one clear day",
        paragraphs: [
          "Choose the south: sculpture tunnel, lake and monastery. The city centre can be covered in a short evening instead.",
        ],
      },
    ],
    faq: [
      {
        q: "Is two days enough for Da Lat?",
        a: "Enough for the headline stops covered here, with a buffer. It is not enough for the wider province.",
      },
      {
        q: "How should I split the days?",
        a: "South on day one (sculptures, lake, monastery), city and waterfall on day two.",
      },
      {
        q: "What if it rains on day one?",
        a: "Swap the two days. The city-centre stops are more rain-tolerant than the sculpture path and the waterfall.",
      },
    ],
    related: ["itineraries/one-day-dalat", "itineraries/full-day", "rainy-day-guide", "stay/dalat-city-vs-tuyen-lam"],
  },
];
