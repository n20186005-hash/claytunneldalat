import type { GuidePage } from "./types";

/**
 * Food and stay pages stay area-based on purpose: no business is recommended by
 * name unless its location and current operation could be verified.
 */
export const foodStayGuides: GuidePage[] = [
  {
    slug: "food/near-clay-tunnel",
    group: "food-stay",
    title: "Where to Eat Near Clay Tunnel Da Lat (Area Guide)",
    description:
      "Eating around the Tuyen Lam tourism area and back in Da Lat city: which option suits a post-sculpture lunch, what to check first, and why names are not listed here.",
    h1: "Eating near Clay Tunnel Da Lat",
    lead:
      "The area around the sculpture site has cafés and local restaurants, but openings change fast. This guide covers areas and checks rather than a stale list of names.",
    updated: "Area guidance, 10 November 2026",
    photo: "lake2",
    photoAlt: "Table setting with highland produce in the Da Lat area (historic image)",
    facts: [
      { label: "Closest option", value: "Lake-area cafés and local restaurants" },
      { label: "Widest choice", value: "Da Lat city centre" },
      { label: "Best timing", value: "Lunch after the sculpture route" },
      { label: "Verified merchants", value: "None recommended by name" },
    ],
    sections: [
      {
        title: "Two realistic choices",
        paragraphs: [
          "Eat in the Tuyen Lam area, which saves a transfer but limits choice and may mean a café menu rather than a full meal; or return to Da Lat city, where the range is wider and prices are easier to compare.",
          "For a half-day plan, a lake-area café after the sculptures is usually the better use of time. For a full day, return to town for a proper lunch.",
        ],
      },
      {
        title: "What Da Lat does well",
        paragraphs: [
          "The highlands supply vegetables, strawberries, avocado and artichoke, and the city's food culture reflects that. Typical dishes include noodle soups, grilled pork with rice paper, and hot soy milk in the evening.",
          "Vegetarian options exist in the city centre, including temple-adjacent restaurants, but availability varies by day.",
        ],
        bullets: [
          "Grilled rice paper and street snacks: quick, cheap, best in the evening.",
          "Noodle soups: breakfast and lunch staples.",
          "Highland produce and jam: buy at the market rather than a souvenir shop.",
        ],
      },
      {
        title: "How to check a place before committing",
        paragraphs: [
          "Open the listing, look at the most recent reviews rather than the star average, confirm the opening hours for that day, and check whether it is a sit-down restaurant or a takeaway counter.",
          "Ask your driver or hotel for a current recommendation; local knowledge beats a three-year-old blog post.",
        ],
        bullets: [
          "Recent photos, not the hero image.",
          "Hours shown for today, not the weekly summary.",
          "Distance from your next stop, not from the city centre.",
          "Cash or card, and whether prices are displayed.",
        ],
      },
      {
        title: "Practical notes",
        paragraphs: [
          "Lunch service in Vietnam often runs from about 11:00 to 14:00, and some kitchens close between services. Do not arrive at 15:00 expecting a full menu.",
          "If you have allergies or dietary restrictions, carry a translated note; highland cafés may not have English menus.",
        ],
      },
    ],
    faq: [
      {
        q: "Are there restaurants at the Clay Tunnel?",
        a: "Food and drink availability on site is not published. Plan a café or restaurant stop in the lake area or back in the city.",
      },
      {
        q: "Why are no restaurants named?",
        a: "Business names, locations and opening status could not be verified for this guide, and an out-of-date list is worse than none.",
      },
      {
        q: "What time do kitchens close?",
        a: "Lunch service commonly ends around 14:00 and dinner starts in the evening. Confirm the day's hours before travelling.",
      },
    ],
    related: ["food/tuyen-lam-lake-cafes", "itineraries/half-day", "nearby/dalat-market", "stay/dalat-city-vs-tuyen-lam"],
  },
  {
    slug: "food/tuyen-lam-lake-cafes",
    group: "food-stay",
    title: "Tuyen Lam Lake Cafés: What to Expect from a Lake Stop",
    description:
      "Lake-view cafés in the Tuyen Lam area: what a stop usually involves, how to judge a view before you commit, and what to confirm about hours and minimum spend.",
    h1: "Cafés around Tuyen Lam Lake",
    lead:
      "Lake-view coffee is one of the area's main draws. The view is reliable; the opening hours, minimum spend and menu are not.",
    updated: "Area guidance, 10 November 2026",
    photo: "lake",
    photoAlt: "Coffee service with a lake view in the Da Lat highlands (historic image)",
    facts: [
      { label: "Typical stop", value: "45–75 minutes" },
      { label: "Best light", value: "Late morning or late afternoon" },
      { label: "Cost", value: "Varies; confirm before ordering" },
      { label: "View quality", value: "Depends on the specific terrace" },
    ],
    sections: [
      {
        title: "What a lake café stop actually is",
        paragraphs: [
          "Most are landscaped terraces with seating aimed at the water or the pine hills, serving coffee, tea, juice and simple food. Some are garden cafés attached to a viewpoint; others are part of a larger leisure site.",
          "The lake is the point. Food is usually secondary, so do not plan a serious meal around a view terrace.",
        ],
      },
      {
        title: "Checking before you commit",
        paragraphs: [
          "A 'lake view' can mean a distant strip of water between trees. Look at recent visitor photos taken from the seating area, not the promotional shot.",
        ],
        bullets: [
          "Is the terrace on the water side or across the road?",
          "Is there a minimum spend for the view seats?",
          "Are the hours current for today?",
          "Is there parking or a drop-off point?",
        ],
      },
      {
        title: "Timing the light",
        paragraphs: [
          "Late morning gives flat, bright water; late afternoon gives warmer light and, in the wet season, a higher chance of rain. Both work, for different photographs.",
          "Midday is hot on an open terrace. If you are combining with the sculpture route, the café is the natural rest after the walk.",
        ],
      },
      {
        title: "Etiquette and practicalities",
        paragraphs: [
          "Keep voices low on shared terraces, do not move furniture to the water edge, and supervise children near the bank. Many terraces have unguarded drops or steps.",
          "Pay in cash if you can; card acceptance in the area is inconsistent.",
        ],
      },
    ],
    faq: [
      {
        q: "Are the lake cafés worth a detour?",
        a: "As a rest stop after the sculpture route, yes. As a standalone destination, only if you want a slow hour with a view.",
      },
      {
        q: "Do they charge an entrance fee?",
        a: "Some leisure sites charge entry or a minimum spend. Confirm before sitting down.",
      },
      {
        q: "When is the best time to go?",
        a: "Late morning or late afternoon for light and temperature. Avoid midday on an exposed terrace.",
      },
    ],
    related: ["nearby/tuyen-lam-lake", "nearby/happy-hill", "itineraries/half-day", "food/near-clay-tunnel"],
  },
  {
    slug: "stay/tuyen-lam-lake-hotels",
    group: "food-stay",
    title: "Staying Near Tuyen Lam Lake: What the Area Offers",
    description:
      "Lake-area stays near the Clay Tunnel: resort-style accommodation versus city hotels, transport realities, and what to confirm before booking a lakeside room.",
    h1: "Staying near Tuyen Lam Lake",
    lead:
      "The lake area suits a quiet, resort-style stay; the city suits walkable food and nightlife. Choosing between them changes how you visit the sculpture site.",
    updated: "Area guidance, 10 November 2026",
    photo: "lake2",
    photoAlt: "Lakeside accommodation setting in the Da Lat highlands (historic image)",
    facts: [
      { label: "Area character", value: "Quiet, spread out, resort-oriented" },
      { label: "Getting around", value: "Vehicle needed for most trips" },
      { label: "Food options", value: "Fewer than the city centre" },
      { label: "Best for", value: "Slow stays, couples, families with a car" },
    ],
    sections: [
      {
        title: "What the lake area is like",
        paragraphs: [
          "Accommodation around Tuyen Lam is generally larger-format and spread across the hills, with gardens and lake or pine views. That also means distances between reception, restaurants and the road.",
          "It is a poor base for walking to dinner. Expect to use a car or hotel shuttle for anything outside the property.",
        ],
      },
      {
        title: "What to confirm before booking",
        paragraphs: [
          "Promotional photography hides access realities. Ask direct questions about the parts of the stay that matter after dark.",
        ],
        bullets: [
          "Is there a shuttle into Da Lat city, and at what times?",
          "Can the hotel arrange a taxi or ride-hailing car reliably?",
          "How far is the room from reception and the restaurant, and is it stepped?",
          "Is breakfast included, and is there food service in the evening?",
          "What is the cancellation policy for weather disruption?",
        ],
      },
      {
        title: "Why it suits a sculpture visit",
        paragraphs: [
          "Staying in the lake area puts you close to the sculpture site at opening, which is the quietest and coolest window. It also makes an early lake walk possible before the day heats up.",
          "The trade-off is that everything else — market food, cathedral, station — needs a transfer.",
        ],
      },
      {
        title: "Cost expectations",
        paragraphs: [
          "No rates are quoted here. Lake-area properties range from guesthouse-simple to full resort, and prices move with weekends, holidays and Tet. Compare on current booking sites and check the total with taxes and service.",
        ],
      },
    ],
    faq: [
      {
        q: "Should I stay at Tuyen Lam Lake or in Da Lat city?",
        a: "Lake area for quiet and proximity to the sculpture site; city for walkable food and evening activity.",
      },
      {
        q: "Do I need a car if I stay by the lake?",
        a: "Practically yes, or a hotel that runs a reliable shuttle. The area is not walkable for daily needs.",
      },
      {
        q: "Are there budget options near the lake?",
        a: "Some smaller guesthouses exist in the wider area, but availability changes. Compare current listings rather than relying on an old guide.",
      },
    ],
    related: ["stay/dalat-city-vs-tuyen-lam", "nearby/tuyen-lam-lake", "itineraries/two-days-dalat", "food/near-clay-tunnel"],
  },
  {
    slug: "stay/dalat-city-vs-tuyen-lam",
    group: "food-stay",
    title: "Da Lat City or Tuyen Lam Lake: Where to Stay",
    description:
      "A practical comparison of staying in central Da Lat versus the Tuyen Lam lake area: transport, food, weather, noise and which visit pattern each one suits.",
    h1: "Da Lat city centre or Tuyen Lam Lake?",
    lead:
      "The right base depends on whether you want walkable evenings or an early start at the sculptures. Both are workable; neither is universally better.",
    updated: "Comparison, 10 November 2026",
    photo: "lake",
    photoAlt: "Central Da Lat lakeside in the evening (historic image)",
    facts: [
      { label: "City centre", value: "Walkable food, market, nightlife" },
      { label: "Lake area", value: "Quiet, spread out, resort-style" },
      { label: "Sculpture access", value: "Faster from the lake area" },
      { label: "Evening food", value: "Much easier in the city" },
    ],
    sections: [
      {
        title: "Choose the city centre if",
        paragraphs: [
          "You want to walk to dinner, browse the market at night and reach the cathedral or station without a car. Central Da Lat around Xuan Huong Lake is dense with hotels, cafés and restaurants.",
        ],
        bullets: [
          "Evening flexibility and street food.",
          "Short walks between city sights.",
          "Easier for travellers without a vehicle.",
          "More competition on price.",
        ],
      },
      {
        title: "Choose the lake area if",
        paragraphs: [
          "You want quiet, a view and an early sculpture visit, and you have a car or a hotel shuttle. It also suits families who want space rather than a street-facing room.",
        ],
        bullets: [
          "Early access to the sculpture site and lake.",
          "Gardens, space and quieter nights.",
          "Resort facilities on site.",
          "Fewer independent food options nearby.",
        ],
      },
      {
        title: "Weather and season",
        paragraphs: [
          "Da Lat is cool at night in the dry season, and both areas get cold after dark. The lake area is more exposed to wind and rain; the city centre has more shelter and indoor options.",
          "In the wet season, a city base gives you more to do when an outdoor plan fails.",
        ],
      },
      {
        title: "A split stay",
        paragraphs: [
          "With three or more nights, splitting between the two is reasonable: city first for food and orientation, lake area for the sculpture and monastery day.",
          "With two nights, pick one. Moving hotels costs more time than most visitors expect.",
        ],
      },
      {
        title: "What to check in either case",
        paragraphs: [
          "Confirm the actual address against the map, ask about heating or extra blankets in the cool season, and check whether the room has external noise. Reviews from the last three months are more useful than the star rating.",
        ],
      },
    ],
    faq: [
      {
        q: "Where should first-time visitors stay in Da Lat?",
        a: "The city centre, for walkable food and easy access to the market, cathedral and station.",
      },
      {
        q: "Is the lake area convenient without a car?",
        a: "Not really. You will depend on taxis, ride-hailing or a hotel shuttle.",
      },
      {
        q: "Can I do both in a short trip?",
        a: "Only with three or more nights. With two nights, one base is more efficient.",
      },
    ],
    related: ["stay/tuyen-lam-lake-hotels", "nearby/lam-vien-square", "nearby/dalat-market", "itineraries/two-days-dalat"],
  },
];
