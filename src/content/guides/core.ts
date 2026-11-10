import type { GuidePage } from "./types";

/** Eight core planning pages: hours, timing, arrival, weather, children, access, duration. */
export const coreGuides: GuidePage[] = [
  {
    slug: "opening-hours",
    group: "plan",
    title: "Clay Tunnel Da Lat Opening Hours & Last Entry Guide",
    description:
      "What the provincial directory (06:00–18:00) and the 30 October 2026 Maps snapshot (closing 17:00) say about Clay Tunnel Da Lat opening hours, last entry and holiday checks.",
    h1: "Clay Tunnel Da Lat opening hours",
    lead:
      "Two public listings disagree: the provincial tourism directory gives 06:00–18:00 without an effective date, while the dated Maps snapshot showed a 17:00 closing. Neither is a live opening guarantee.",
    updated: "Sources checked 30 October 2026",
    photo: "tunnel2",
    photoAlt: "Clay reliefs along the sculpture path at Sculpture Tunnel, Da Lat (historic image)",
    facts: [
      { label: "Directory listing", value: "06:00–18:00 (undated)" },
      { label: "Maps snapshot", value: "Closing 17:00 (30 Oct 2026)" },
      { label: "Last entry", value: "Not published — confirm on arrival" },
      { label: "Holiday hours", value: "Not published — ask before travelling" },
    ],
    sections: [
      {
        title: "What each source actually says",
        paragraphs: [
          "The Lam Dong provincial tourism directory lists the attraction as open 06:00–18:00. That entry carries no effective date and no note about seasonal changes, so it describes a listing, not a confirmed schedule for the day you arrive.",
          "A manual snapshot of the Google Maps listing on 30 October 2026 showed the closing time displayed as 17:00. Maps hours are crowd- and owner-supplied and can lag behind reality in either direction.",
        ],
        bullets: [
          "Directory: 06:00–18:00, undated, no last-entry rule stated.",
          "Maps: closing 17:00 on the snapshot date only.",
          "No source publishes a cut-off for ticket sales or gate entry.",
        ],
      },
      {
        title: "Why the two times can both be right",
        paragraphs: [
          "A site can close its gate at 17:00 while its published operating window runs to 18:00, because the last hour is used for visitors already inside. Equally, the directory may simply be out of date.",
          "Treat 17:00 as the safer planning assumption for a same-day visit and 06:00–18:00 as the outer envelope. If you intend to arrive after 16:00, contact the venue first rather than relying on either figure.",
        ],
      },
      {
        title: "Holidays, Tet and school breaks",
        paragraphs: [
          "Vietnamese public holidays and the Tet period commonly change opening times and staffing at Da Lat attractions. No holiday schedule for this site is published in the sources used here.",
          "If your trip overlaps Tet, 30 April–1 May, 2 September or a Da Lat festival weekend, confirm hours and ticket availability directly before setting out.",
        ],
      },
      {
        title: "How to confirm before you travel",
        paragraphs: [
          "Call the number listed in the provincial directory, or ask your hotel or driver to call on your behalf if you do not speak Vietnamese. Ask three things: today's closing time, the last time a ticket is sold, and whether any area is closed.",
          "Keep the answer tied to a date. A verbal \"we are open until six\" is useful for that day only.",
        ],
        bullets: [
          "Phone listed in the provincial directory: +84 947 289 269 (directory record, not independently verified as a current booking line).",
          "Google Maps listing: check the day-of-hours panel, then confirm by phone.",
          "Your accommodation in Da Lat is usually the fastest local-language check.",
        ],
      },
      {
        title: "If you arrive and the gate is shut",
        paragraphs: [
          "The surrounding Tuyen Lam area still has public roads, lake viewpoints and other attractions, but none of them is a substitute for this site and none is included in its ticket.",
          "Do not climb fences or enter service areas for a photograph. Ask staff or a local operator what is open instead.",
        ],
      },
    ],
    faq: [
      {
        q: "What time does Clay Tunnel Da Lat open?",
        a: "The provincial tourism directory lists 06:00–18:00 without an effective date. No source confirms a current opening time, so check on the morning of your visit.",
      },
      {
        q: "What time does it close?",
        a: "The 30 October 2026 Maps snapshot displayed a 17:00 closing; the undated directory says 18:00. Plan around 17:00 and confirm by phone if you are arriving late.",
      },
      {
        q: "Is there a last-entry time?",
        a: "Neither source publishes one. Ask when the last ticket is sold, not only when the gate closes.",
      },
      {
        q: "Are hours different on public holidays?",
        a: "No holiday schedule is published. Tet and national holidays commonly change hours at Da Lat attractions, so confirm for your exact dates.",
      },
    ],
    related: ["best-time-to-visit", "visit-duration", "ticket-price", "taxi-grab-guide"],
  },
  {
    slug: "best-time-to-visit",
    group: "plan",
    title: "Best Time to Visit Clay Tunnel Da Lat (Weather & Crowds)",
    description:
      "Da Lat's dry and rainy seasons, morning light, weekday crowds and holiday timing for a Clay Tunnel visit, with what each season changes on an open-air sculpture path.",
    h1: "Best time to visit Clay Tunnel Da Lat",
    lead:
      "Da Lat's highland weather matters more here than at an indoor museum: the sculpture route is outdoors, so light, rain and mud decide how comfortable the visit feels.",
    updated: "Climate notes checked 10 November 2026",
    photo: "lake",
    photoAlt: "Sculpture park and water feature area in Da Lat (historic image)",
    facts: [
      { label: "Dry season", value: "Roughly November–April" },
      { label: "Rainy season", value: "Roughly May–October" },
      { label: "Quietest window", value: "Weekday mornings" },
      { label: "Busiest", value: "Weekends, holidays, Tet" },
    ],
    sections: [
      {
        title: "Season by season",
        paragraphs: [
          "Da Lat sits on a highland plateau and does not have a tropical lowland pattern. The drier stretch generally runs from late November into April, with cooler mornings and clearer light; May to October brings more frequent rain, often as afternoon showers rather than all-day drizzle.",
          "These are regional tendencies, not a forecast. Check the local forecast for your dates on the site's weather section, which loads a regional model rather than claiming on-site observation.",
        ],
        bullets: [
          "December–March: cool, dry, good visibility, cold mornings — bring a layer.",
          "April–May: warm and transitional, build-up showers possible.",
          "June–September: greenest scenery, highest chance of a wet afternoon.",
          "October–November: mixed, with occasional heavy rain and fresh evenings.",
        ],
      },
      {
        title: "Time of day",
        paragraphs: [
          "Morning is generally the better photographic window: softer side light, fewer people in the frame and a lower chance of the afternoon build-up. Arriving near opening also gives you a buffer if the gate closes earlier than the directory suggests.",
          "Midday flattens the clay surfaces and puts hard shadows across faces and reliefs. Late afternoon light is attractive but leaves little margin before the 17:00 closing shown in the Maps snapshot.",
        ],
      },
      {
        title: "Crowds",
        paragraphs: [
          "Domestic tourism peaks at weekends, school holidays and around Tet, when Da Lat fills and groups arrive by coach. A weekday morning in the dry season is the least crowded combination.",
          "Photographers who want empty frames should be at the gate before the first coach, and should still expect other visitors at the most obvious viewpoints.",
        ],
      },
      {
        title: "What rain changes",
        paragraphs: [
          "The clay figures are outdoors. Rain darkens the surfaces, makes paths and steps slippery and can soften exposed clay edges, which is one reason barriers and no-touch rules matter.",
          "A wet day is not wasted, but plan a shorter loop, wear shoes with grip, protect your camera and keep to surfaced paths. See the rainy-day guide for the full checklist.",
        ],
      },
      {
        title: "Matching the visit to your trip",
        paragraphs: [
          "If this is your only Da Lat outing, choose a dry-weather morning and pair the site with the Tuyen Lam Lake area rather than rushing back to the city centre.",
          "If your dates are fixed in the rainy season, keep the visit flexible within the day: go when the radar is clear rather than committing to a fixed hour.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the best month to visit Clay Tunnel Da Lat?",
        a: "The drier stretch from late November to April usually gives the most reliable conditions. December to March is cool and clearer, but mornings can be cold.",
      },
      {
        q: "Is it worth visiting in the rainy season?",
        a: "Yes, with adjustments: shorter loop, grippy shoes, rain cover for your camera, and timing around showers rather than a fixed itinerary.",
      },
      {
        q: "What time of day is best for photos?",
        a: "Morning, close to opening, gives softer light and fewer people. Midday creates hard shadows on the clay reliefs.",
      },
      {
        q: "When is it most crowded?",
        a: "Weekends, Vietnamese school holidays and the Tet period. Weekday mornings outside those windows are usually calmer.",
      },
    ],
    related: ["opening-hours", "rainy-day-guide", "photo-spots", "how-to-get-there"],
  },
  {
    slug: "parking",
    group: "plan",
    title: "Parking at Clay Tunnel Da Lat: What to Confirm First",
    description:
      "No parking tariff, capacity or coach rule for Clay Tunnel Da Lat is verified. What drivers and riders should confirm about the Đường Hoa Hồng entrance before arriving.",
    h1: "Parking at Clay Tunnel Da Lat",
    lead:
      "There is no verified public information on parking charges, capacity or vehicle restrictions here. Treat parking as something to confirm with the venue, not something to assume.",
    updated: "No verified parking data as of 10 November 2026",
    photo: "tunnel2",
    photoAlt: "Sculpture route entrance area in Da Lat (historic image)",
    facts: [
      { label: "Verified tariff", value: "None published" },
      { label: "Capacity", value: "Not published" },
      { label: "Coach policy", value: "Not published" },
      { label: "Address for navigation", value: "Đường Hoa Hồng, Khu du lịch Hồ Tuyền Lâm" },
    ],
    sections: [
      {
        title: "What is actually known",
        paragraphs: [
          "The provincial directory gives the address as Đường Hoa Hồng, Khu du lịch Hồ Tuyền Lâm, Phường Xuân Hương–Đà Lạt, Lâm Đồng. That is an address, not a parking plan: it does not state where cars stop, whether a fee applies or how many vehicles fit.",
          "The Maps listing marks an accessible entrance. It does not publish a car park, a tariff or a coach bay.",
        ],
      },
      {
        title: "For self-drivers",
        paragraphs: [
          "Navigate to the attraction by name plus the Đường Hoa Hồng address, then follow on-site direction rather than parking on the approach road. Roads in the Tuyen Lam tourism area can be narrow and used by coaches.",
          "Ask at the entrance about the fee, the collection point and the closing time for parked vehicles. If you arrive near the end of the day, confirm you will not be locked in.",
        ],
        bullets: [
          "Do not block gates, service lanes or the road while waiting.",
          "Keep valuables out of sight; do not assume a supervised car park.",
          "If a fee is quoted, ask for the official rate rather than an ad-hoc amount.",
        ],
      },
      {
        title: "For motorbikes and scooters",
        paragraphs: [
          "Riders should confirm where bikes may be left and whether a small fee applies. Helmet storage is not guaranteed at the entrance.",
          "Wet-season riding on the approach roads needs care: surfaces can be slick under trees and after rain.",
        ],
      },
      {
        title: "For coaches and groups",
        paragraphs: [
          "Group tours usually have a drop-off arrangement made in advance. Independent travellers arriving by coach should confirm the return meeting point and time with the driver before dispersing.",
          "No coach bay, turning circle or group entrance is verified here, so a group organiser should call ahead rather than arriving with a fixed assumption.",
        ],
      },
      {
        title: "If parking turns out to be unavailable",
        paragraphs: [
          "Ask the driver to wait at a lawful stopping point, or use a ride-hailing car with a short wait. Do not leave a vehicle on a shoulder where it obstructs traffic.",
          "The safer fallback is to be dropped off and collected, which also avoids any uncertainty about a return space later in the day.",
        ],
      },
    ],
    faq: [
      {
        q: "Is there parking at Clay Tunnel Da Lat?",
        a: "No parking facility, capacity or tariff is published in the sources used here. Ask the venue directly or plan a drop-off instead.",
      },
      {
        q: "How much does parking cost?",
        a: "No official rate is verified. If you are quoted a fee on arrival, ask for the official rate and a receipt.",
      },
      {
        q: "Can a coach park on site?",
        a: "Coach policy is not published. Group organisers should call ahead and agree a drop-off and collection point.",
      },
      {
        q: "Where should I navigate to?",
        a: "Use the attraction name with Đường Hoa Hồng, Khu du lịch Hồ Tuyền Lâm, Phường Xuân Hương–Đà Lạt, and confirm the actual entrance with staff or your driver.",
      },
    ],
    related: ["taxi-grab-guide", "how-to-get-there", "accessibility", "opening-hours"],
  },
  {
    slug: "taxi-grab-guide",
    group: "plan",
    title: "Getting to Clay Tunnel Da Lat by Taxi or Grab",
    description:
      "How to set the pickup and drop-off for Clay Tunnel Da Lat, what to agree with the driver, and why the return ride from the Tuyen Lam area needs planning.",
    h1: "Clay Tunnel Da Lat by taxi or Grab",
    lead:
      "A ride-hailing car is the simplest way to reach the Tuyen Lam tourism area, but the return trip is the part most visitors under-plan.",
    updated: "Transport notes checked 10 November 2026",
    photo: "lake2",
    photoAlt: "Visitor path through the sculpture area in Da Lat (historic image)",
    facts: [
      { label: "Address to give the driver", value: "Đường Hoa Hồng, Khu du lịch Hồ Tuyền Lâm" },
      { label: "Alternative name", value: "Đường Hầm Điêu Khắc / Làng Đất Sét" },
      { label: "Fixed fare", value: "None published — agree or use the meter" },
      { label: "Return ride", value: "Plan ahead; availability varies" },
    ],
    sections: [
      {
        title: "Setting the destination correctly",
        paragraphs: [
          "Give the driver both the Vietnamese name, Đường Hầm Điêu Khắc, and the address in the Tuyen Lam tourism area. Maps pins can land on an approach road rather than the gate, so confirm the entrance as you approach.",
          "Older references may still use Ward 4. If the driver is unsure, the provincial directory address is the reliable string to show.",
        ],
        bullets: [
          "Show the pin on your phone rather than reading a translated name aloud.",
          "Ask for the drop-off at the visitor entrance, not the road shoulder.",
          "Agree the collection point before you leave the car.",
        ],
      },
      {
        title: "Fares and meters",
        paragraphs: [
          "No fixed fare from Da Lat city centre is published in the sources used here, and ride-hailing prices vary with demand, weather and time of day. Use the app quote or insist on the meter for a metered taxi.",
          "Agree any waiting time and the return price before starting, or you may find the return leg priced separately at a less convenient moment.",
        ],
      },
      {
        title: "The return trip",
        paragraphs: [
          "The site sits in a tourism area rather than on a busy city street, so a passing empty car is not guaranteed, especially in the late afternoon or in rain.",
          "Two workable options: keep the driver waiting for a fixed fee agreed in advance, or book a return car before you enter. Save the driver's number if you use a local taxi.",
        ],
      },
      {
        title: "Ride-hailing practicalities",
        paragraphs: [
          "Ride-hailing apps operate in Da Lat, but coverage at a specific rural pin depends on drivers nearby. Check the app before you rely on it, and have a fallback.",
          "Drivers may ask you to walk to a main road for pickup. Confirm the meeting point on the map rather than agreeing vaguely.",
        ],
      },
      {
        title: "Timing your arrival",
        paragraphs: [
          "Aim to arrive in the morning. That leaves room for the sculpture route, a stop at the lake area and a comfortable return before the closing time shown in the Maps snapshot.",
          "If you are combining several stops, agree the order with the driver first so the return leg does not become a second negotiation.",
        ],
      },
    ],
    faq: [
      {
        q: "How do I get a Grab to Clay Tunnel Da Lat?",
        a: "Set the destination by the Vietnamese name and the Đường Hoa Hồng address in the Tuyen Lam tourism area, then confirm the entrance with the driver on arrival.",
      },
      {
        q: "How much is a taxi from Da Lat city centre?",
        a: "No fixed fare is published here. Use the app quote or the meter, and agree the return arrangement before you set off.",
      },
      {
        q: "Is it easy to get a ride back?",
        a: "Not guaranteed. The area is not a busy street, so either keep the driver waiting or book a return car before entering.",
      },
      {
        q: "Can I visit by bus?",
        a: "No public bus route, fare or journey time to this entrance is verified. Treat bus travel as unconfirmed and ask locally.",
      },
    ],
    related: ["how-to-get-there", "parking", "itineraries/half-day", "nearby/tuyen-lam-lake"],
  },
  {
    slug: "rainy-day-guide",
    group: "plan",
    title: "Clay Tunnel Da Lat in the Rain: What Changes",
    description:
      "The sculpture route is outdoors. How wet weather affects footing, clay surfaces, cameras and timing at Clay Tunnel Da Lat, and how to adjust the visit.",
    h1: "Visiting Clay Tunnel Da Lat in the rain",
    lead:
      "Clay, slopes and rain are a poor combination. A wet visit is still possible, but it needs different shoes, a shorter plan and realistic expectations about photographs.",
    updated: "Guidance checked 10 November 2026",
    photo: "tunnel",
    photoAlt: "Clay sculptures beside a walking path in Da Lat (historic image)",
    facts: [
      { label: "Route type", value: "Outdoor sculpture path" },
      { label: "Main risk", value: "Slippery surfaces and softened clay" },
      { label: "Suggested footwear", value: "Grippy shoes, not smooth soles" },
      { label: "Visit length in rain", value: "Shorter than a dry-day loop" },
    ],
    sections: [
      {
        title: "Why rain matters more here",
        paragraphs: [
          "The attraction is a sculpture landscape rather than a covered museum. The provincial directory describes clay architectural and landscape reproductions; those surfaces are exposed to weather.",
          "Wet clay is softer and more easily marked, which is why touching, climbing and leaning on figures is a bad idea in any weather and worse after rain.",
        ],
      },
      {
        title: "Footing and shoes",
        paragraphs: [
          "Paths, steps and compacted ground can become slick. Smooth-soled trainers, sandals and flip-flops are the wrong choice on a wet day.",
          "Walk on the surfaced line, use handrails where provided, and skip any section that looks muddy or roped off. No full accessibility audit of this route exists, so judge surfaces yourself.",
        ],
        bullets: [
          "Grippy soles with tread; avoid leather soles and fashion sandals.",
          "A light rain shell rather than an umbrella if it is windy.",
          "A dry bag or plastic cover for phone and camera.",
        ],
      },
      {
        title: "What rain does to the photographs",
        paragraphs: [
          "Overcast light is actually flattering for clay: it removes the harsh midday shadows that flatten relief work. Wet surfaces also deepen the red-earth colour.",
          "The trade-off is water on the lens, mist on distant figures and fewer dry places to change lenses. Bring a microfibre cloth and shoot from under shelter where possible.",
        ],
      },
      {
        title: "Adjusting the plan",
        paragraphs: [
          "Cut the loop rather than pushing through every section. Keep the visit to the parts with firm footing, then retreat to the lake area or a café if the rain sets in.",
          "In the wet season, watch the radar and go when there is a clear window. Committing to a fixed hour in advance is the main reason people end up walking a slippery route in heavy rain.",
        ],
      },
      {
        title: "Safety basics",
        paragraphs: [
          "Avoid water edges, do not shelter under clay structures, and keep children close on wet steps. Thunderstorms are common in the rainy season; move to a solid building if you hear thunder.",
          "If staff close a section, treat that as final. Do not step over barriers for a photograph.",
        ],
      },
    ],
    faq: [
      {
        q: "Can you visit Clay Tunnel Da Lat when it rains?",
        a: "Usually yes, but the route is outdoors. Expect slippery surfaces, shorter usable time and fewer photo options, and check that the site is open before travelling.",
      },
      {
        q: "What should I wear on a wet day?",
        a: "Shoes with real tread, a light rain shell and a dry bag for electronics. Avoid smooth soles and open sandals.",
      },
      {
        q: "Is rain good for photos?",
        a: "Overcast light suits clay reliefs and wet surfaces look richer, but you will need to protect the lens and shoot from shelter.",
      },
      {
        q: "Does rain close the attraction?",
        a: "No published rain closure policy exists. Confirm locally, and follow staff instructions about closed sections.",
      },
    ],
    related: ["best-time-to-visit", "photography-guide", "accessibility", "opening-hours"],
  },
  {
    slug: "family-with-kids",
    group: "plan",
    title: "Clay Tunnel Da Lat with Kids: Tickets, Safety & Timing",
    description:
      "Child ticket rules are not published for Clay Tunnel Da Lat. What families should confirm about pricing, strollers, slippery paths, supervision and visit length.",
    h1: "Clay Tunnel Da Lat with children",
    lead:
      "Children generally enjoy the scale of the clay figures, but no child ticket price, height threshold or family discount is published — plan to confirm at the gate.",
    updated: "Family notes checked 10 November 2026",
    photo: "tunnel2",
    photoAlt: "Large clay figures viewed from the walking route in Da Lat (historic image)",
    facts: [
      { label: "Child ticket", value: "Not published" },
      { label: "Height rule", value: "Not published" },
      { label: "Stroller suitability", value: "Not verified" },
      { label: "Suggested time with kids", value: "60–90 minutes" },
    ],
    sections: [
      {
        title: "Tickets for children",
        paragraphs: [
          "The provincial directory gives a single undated 30,000–60,000 VND range with no categories. That means no child rate, height threshold or free-entry rule can be quoted from a verified source.",
          "Ask at the ticket window for the current child policy before paying, and check whether the quoted price includes any optional area.",
        ],
      },
      {
        title: "Supervision on the route",
        paragraphs: [
          "The figures are large, inviting to climb and made of clay that marks easily. Keep children on the path, off plinths and away from barriers.",
          "Wet-season steps are the main hazard. Hold hands on slopes and avoid pushing a stroller up anything that looks muddy or stepped.",
        ],
        bullets: [
          "Agree a meeting point at the entrance before you start.",
          "Dress children in shoes with grip, not sandals.",
          "Carry water; highland sun is strong even when the air is cool.",
        ],
      },
      {
        title: "Strollers and carriers",
        paragraphs: [
          "Whether the loop is stroller-friendly is not verified. Expect steps, uneven ground and narrow sections between figures.",
          "A carrier is the safer assumption for toddlers. If you bring a stroller, be ready to leave it at the entrance.",
        ],
      },
      {
        title: "Toilets, food and shade",
        paragraphs: [
          "Toilet and refreshment availability is not published in the sources used here. Ask on arrival rather than promising a child a toilet you have not seen.",
          "Shade is limited along an outdoor sculpture path. Plan the visit for the morning and keep it shorter than an adult-only photo session.",
        ],
      },
      {
        title: "A realistic family plan",
        paragraphs: [
          "Sixty to ninety minutes covers the main figures without exhausting younger children. Add a lake stop nearby for a rest, and keep the return ride arranged in advance.",
          "If your child needs a low-stimulus environment, go early on a weekday; coach groups arrive in waves and the entrance area gets busy.",
        ],
      },
    ],
    faq: [
      {
        q: "Do children get a discount at Clay Tunnel Da Lat?",
        a: "No child rate or height threshold is published. The directory gives one undated 30,000–60,000 VND range without categories, so ask at the ticket window.",
      },
      {
        q: "Is the site suitable for a stroller?",
        a: "Not verified. Expect steps and uneven ground, so a carrier is the safer choice.",
      },
      {
        q: "How long should a family visit take?",
        a: "Roughly 60–90 minutes for the main route, longer if you stop for photos or a lake visit.",
      },
      {
        q: "Can children climb on the sculptures?",
        a: "No. The clay marks easily and barriers exist for a reason; keep children on the path and follow staff instructions.",
      },
    ],
    related: ["ticket-price", "visit-duration", "itineraries/family-day", "nearby/tuyen-lam-lake"],
  },
  {
    slug: "accessibility",
    group: "plan",
    title: "Clay Tunnel Da Lat Accessibility: What Is Verified",
    description:
      "Google Maps marks an accessible entrance at Clay Tunnel Da Lat. Route surfaces, gradients, steps and assistance are unaudited — what to ask before relying on access.",
    h1: "Accessibility at Clay Tunnel Da Lat",
    lead:
      "One verified fact and one honest limit: Maps marks an accessible entrance, but no independent audit of the full route exists.",
    updated: "Access notes checked 30 October 2026",
    photo: "lake2",
    photoAlt: "Walking route between clay sculptures in Da Lat (historic image)",
    facts: [
      { label: "Entrance", value: "Marked accessible on Maps" },
      { label: "Full route audit", value: "None available" },
      { label: "Gradients / steps", value: "Not published" },
      { label: "On-site assistance", value: "Not confirmed" },
    ],
    sections: [
      {
        title: "What the accessible entrance marker means",
        paragraphs: [
          "The Maps listing for the attraction, in the 30 October 2026 snapshot, marked an accessible entrance. That is a listing attribute describing an entrance, not a statement that the whole visitor route is step-free.",
          "A sculpture landscape built on sloping ground will usually include steps, compacted paths and narrow gaps between figures. None of these has been measured here, so they cannot be described as wheelchair-friendly or otherwise.",
        ],
      },
      {
        title: "Questions to ask before you rely on access",
        paragraphs: [
          "Call or ask your hotel to call, and be specific. General questions get general answers.",
        ],
        bullets: [
          "Is there a step-free entrance, and where is it?",
          "How long is the main route, and how many steps are on it?",
          "Are there accessible toilets, and are they open?",
          "Can staff assist a wheelchair user or a visitor with limited walking range?",
          "Is a shorter route available that avoids slopes?",
        ],
      },
      {
        title: "Realistic planning",
        paragraphs: [
          "If walking distance or balance is a concern, plan a short visit rather than a complete loop, and bring a companion. Consider a wheelchair with larger wheels only if you have confirmed the surfaces.",
          "The highland climate adds a factor: sun exposure on open ground and cool, damp mornings. Allow more time than the distance suggests.",
        ],
      },
      {
        title: "If access is not workable",
        paragraphs: [
          "Ask whether a companion can walk the route with a phone call or video, or choose a viewpoint near the entrance. Do not enter service areas or off-path ground to compensate.",
          "Alternative Da Lat stops with easier surfaces exist, but each has its own access conditions; check them individually rather than assuming.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Clay Tunnel Da Lat wheelchair accessible?",
        a: "Not established. Maps marks an accessible entrance, but the full route, gradients, surfaces and toilets have not been audited.",
      },
      {
        q: "Are there steps on the route?",
        a: "Likely, given the sloping sculpture landscape, but no count or gradient is published. Ask before buying a ticket.",
      },
      {
        q: "Can staff help visitors with limited mobility?",
        a: "Not confirmed. Ask directly when you call, and bring a companion if assistance is essential.",
      },
      {
        q: "How long is the walking route?",
        a: "No verified length is published. Plan for a short loop rather than a fixed distance.",
      },
    ],
    related: ["visit-duration", "family-with-kids", "parking", "opening-hours"],
  },
  {
    slug: "visit-duration",
    group: "plan",
    title: "How Long to Spend at Clay Tunnel Da Lat (60, 90 or 120 Minutes)",
    description:
      "Three realistic visit lengths for Clay Tunnel Da Lat: a quick sculpture loop, a photo-focused hour and a half, and a half-day that includes the Tuyen Lam Lake area.",
    h1: "How long does a Clay Tunnel visit take?",
    lead:
      "No official route length or recommended duration is published, so plan by what you want from the visit rather than by a number on a sign.",
    updated: "Planning notes checked 10 November 2026",
    photo: "tunnel",
    photoAlt: "Sculpture path with clay figures in Da Lat (historic image)",
    facts: [
      { label: "Quick visit", value: "About 60 minutes" },
      { label: "Photo-focused", value: "About 90 minutes" },
      { label: "With lake area", value: "Half a day" },
      { label: "Official duration", value: "Not published" },
    ],
    sections: [
      {
        title: "The 60-minute visit",
        paragraphs: [
          "Enough for the main sculpture groups, a handful of photographs and a stop at the best-known viewpoint. This works for families with young children, coach groups and anyone visiting in the middle of a hot or wet day.",
          "Move steadily, skip duplicate subjects and do not queue long for a single frame.",
        ],
      },
      {
        title: "The 90-minute visit",
        paragraphs: [
          "The comfortable option for photography: time to wait for gaps in the crowd, shoot the same subject in two directions and walk the route without hurrying.",
          "Add ten minutes at the entrance for tickets, bags and a look at the site plan if one is displayed.",
        ],
        bullets: [
          "Arrive early; the first hour is the quietest.",
          "Walk to the far end first and photograph on the way back.",
          "Keep a buffer before the 17:00 closing shown in the Maps snapshot.",
        ],
      },
      {
        title: "The half-day version",
        paragraphs: [
          "Combine the sculpture route with the Tuyen Lam Lake area: a lake viewpoint, a café stop and, if it fits your interests, the Truc Lam monastery or the cable car.",
          "Check each place's own hours and access; a ticket here covers nothing else. Distances within the tourism area are not walkable in every case.",
        ],
      },
      {
        title: "What stretches a visit",
        paragraphs: [
          "Queues at the signature figures, group arrivals, rain shelters and slow ticket processing all add time. A 60-minute plan can become 90 minutes on a busy holiday.",
          "Photographers with tripods and manual settings should double their estimate, and should confirm photography rules first.",
        ],
      },
      {
        title: "What shortens it",
        paragraphs: [
          "Heat, slippery steps, tired children and a late arrival all argue for a shorter loop. If you arrive after 16:00, treat the visit as a quick look rather than a full walk.",
        ],
      },
    ],
    faq: [
      {
        q: "How long does it take to walk around Clay Tunnel Da Lat?",
        a: "No official route length is published. Most visitors spend about 60–90 minutes; photographers and families often take longer.",
      },
      {
        q: "Is one hour enough?",
        a: "Enough for the main figures and a few photos. Add 30 minutes if photography is the point of the visit.",
      },
      {
        q: "Can I combine it with Tuyen Lam Lake?",
        a: "Yes, as a half-day. Check each site's own hours and arrange transport between them.",
      },
      {
        q: "Does the ticket have a time limit?",
        a: "No time limit is published. Closing time is the practical constraint.",
      },
    ],
    related: ["opening-hours", "itineraries/half-day", "nearby/tuyen-lam-lake", "best-time-to-visit"],
  },
];
