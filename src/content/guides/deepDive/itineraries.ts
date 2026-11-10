import type { GuideDeepDiveMap } from "../types";

/**
 * Timetables are planning windows, not measured journey times or operator
 * schedules. The "what to check" column keeps the unverified parts explicit.
 */
export const itineraryDeepDive: GuideDeepDiveMap = {
  "itineraries/half-day": {
    timetable: [
      { time: "08:00–08:30", stop: "Leave central Da Lat", detail: "Confirm the destination pin and that your return ride is not a one-way drop-off." },
      { time: "08:30–09:45", stop: "Sculpture route", detail: "Walk one continuous section; check the hours posted at the gate against the directory and Maps snapshot." },
      { time: "09:45–10:15", stop: "Water feature and photo stop", detail: "Wait for a clear frame, then step aside; surfaces may be slick after rain." },
      { time: "10:15–10:45", stop: "Second sculpture group", detail: "Only if the group still has energy; this is the first block to drop." },
      { time: "10:45–11:30", stop: "Lake-area café or viewpoint", detail: "Check today's hours and any minimum spend before sitting down." },
      { time: "11:30–12:15", stop: "Return or lunch", detail: "Confirm vehicle availability before committing to a longer stop." },
      { time: "12:15–13:00", stop: "Buffer", detail: "Left deliberately unbooked for rain, queues or a late pickup." },
    ],
    timetableNote:
      "These are suggested allocations, not published opening times, ticket windows or measured driving durations. Confirm every timed detail on the day.",
    sections: [
      {
        title: "Why this order works",
        paragraphs: [
          "The sculpture route comes first because it is the reason for the trip and because the directory and the Maps snapshot disagree about closing. An early start removes most of that uncertainty, gives softer light and leaves the flexible stops for later. A café or lake viewpoint can expand or shrink with the weather; a closed gate cannot.",
          "The café is placed after the walking, not before it, so a slow meal does not eat into the part of the day that actually needs daylight and dry footing. The buffer at the end is not a luxury: a one-way ride, a queue at a viewpoint and a short shower each absorb fifteen minutes without anyone noticing.",
        ],
        bullets: [
          "Put the ticketed, time-sensitive stop first.",
          "Keep the unbooked stop last.",
          "Do not add a second major attraction to this half day.",
        ],
      },
      {
        title: "If the morning runs long",
        paragraphs: [
          "Cut in this order: the second sculpture group, then the lake viewpoint, then the café. Never cut the return-transport check. A shorter visit that ends with a confirmed ride is a successful half day; a longer one that ends with the group waiting on a roadside is not.",
          "If rain arrives during the sculpture route, shelter and wait rather than pushing through wet steps. Twenty minutes of waiting is usually cheaper than a rushed, slippery walk, and the rest of the plan has enough slack to absorb it.",
        ],
      },
      {
        title: "What this plan deliberately assumes",
        paragraphs: [
          "It assumes you start from central Da Lat, use a vehicle for the outward and return legs, and have no timed activity immediately afterwards. It does not assume a verified fare, a measured driving time, a specific café, a child ticket rule or a step-free route. Those are the items in the 'what to check' column.",
          "Travellers staying near Tuyen Lam should shift the whole plan earlier and use the saved transfer time for a slower lake stop, not for another attraction. The full-day itinerary is the right place to add the monastery or the hill viewpoint.",
        ],
      },
    ],
  },
  "itineraries/full-day": {
    timetable: [
      { time: "07:45–08:30", stop: "Depart for the Tuyen Lam area", detail: "Agree a pickup point and check the hourly forecast before leaving." },
      { time: "08:30–10:00", stop: "Sculpture route", detail: "Confirm gate hours; no measured route length is assumed." },
      { time: "10:00–10:30", stop: "Water-feature photographs", detail: "Allow a short queue; keep clear of wet edges." },
      { time: "10:30–11:30", stop: "Tuyen Lam Lake viewpoint", detail: "Choose one segment of the lake rather than attempting a full circuit." },
      { time: "11:30–12:45", stop: "Lunch or café stop", detail: "Check kitchen hours; lunch service often ends in the early afternoon." },
      { time: "12:45–14:15", stop: "Truc Lam Monastery or Robin Hill", detail: "Pick one. Follow posted visiting rules and confirm current hours." },
      { time: "14:15–15:15", stop: "Rest and return transfer", detail: "Confirm the car before settling into another stop." },
      { time: "15:15 onwards", stop: "Unbooked city time", detail: "Use for the cathedral, market or square if energy allows." },
    ],
    timetableNote:
      "A full day still has a choice in it. Cable car operation, monastery hours, activity availability and exact transfer times are not verified here and must be checked on the day.",
    sections: [
      {
        title: "Pacing a full day in the southern area",
        paragraphs: [
          "The lake area is spread out, and the apparent short distances on a map hide transfer, parking and waiting time. A realistic full day contains two substantial stops, one light stop and one long meal or rest — not five attractions. This plan gives the sculpture route and one lake-side cultural or viewpoint stop that status, and treats everything else as optional.",
          "Keep the city stops for the end of the day rather than inserting them in the middle. Crossing back and forth between the centre and the southern hills is what turns a pleasant day into a sequence of car rides.",
        ],
        bullets: [
          "Two main stops, one light stop, one long rest.",
          "Confirm the return vehicle before the afternoon stop.",
          "Keep the evening in the city centre, where choices are walkable.",
        ],
      },
      {
        title: "A wet-weather version",
        paragraphs: [
          "If the forecast is poor, start with the sculpture route in the driest window you can find, photograph details rather than wide views, and replace the exposed lake viewpoint with a sheltered café. Move the monastery or hill stop to another day; both depend on a view or an unhurried outdoor walk.",
          "After rain, allow more time for the sculpture path and keep the afternoon shorter. Wet ground slows a group down even when the sun returns, and a full-day plan with no slack tends to lose its last stop anyway.",
        ],
      },
      {
        title: "Who should not use this plan",
        paragraphs: [
          "Families with very young children, travellers with a mobility need, and anyone on a fixed tour schedule will find a full day in this area too long. The family-day itinerary reduces the number of stops and adds rests; the half-day plan removes the afternoon entirely.",
          "Photographers may also prefer two short visits to the sculpture site over one long day of mixed stops, because the light at the water feature is worth returning for. A good itinerary is a tool, not a target to complete.",
        ],
      },
    ],
  },
  "itineraries/family-day": {
    timetable: [
      { time: "08:30–09:15", stop: "Breakfast and departure", detail: "Eat before leaving; on-site food availability is not published." },
      { time: "09:15–10:15", stop: "First sculpture section", detail: "Use the toilet before starting; ask about child tickets at the gate." },
      { time: "10:15–10:45", stop: "Seated rest", detail: "Water, snack, dry socks in the wet season." },
      { time: "10:45–11:30", stop: "Water feature, briefly", detail: "One photograph together, then move on; hold hands near edges." },
      { time: "11:30–12:30", stop: "Early lunch", detail: "Choose a sit-down place with confirmed hours, not a counter stop." },
      { time: "12:30–13:30", stop: "Short lake stop or return", detail: "Decide based on energy, not on the plan." },
      { time: "13:30 onwards", stop: "Nap or quiet city time", detail: "No more ticketed stops; keep the afternoon unbooked." },
    ],
    timetableNote:
      "Windows are suggested allocations. Child ticket categories, height rules, step-free access and facility availability are not established and must be checked at the entrance.",
    sections: [
      {
        title: "Keeping the effort low",
        paragraphs: [
          "A family day is won by reducing decisions, not by adding entertainment. Two short walking blocks with a seated rest between them work better than one continuous route, and a clear endpoint lets everyone relax. Tell the children the plan in one sentence before you arrive: a short walk, a rest, one photograph, then lunch.",
          "Choose the cooler morning and avoid a late start. A hungry, warm child at midday will not be rescued by a more interesting sculpture, and the rest of the day tends to follow that first difficult half hour.",
        ],
        bullets: [
          "Two short walking blocks, not one long loop.",
          "Toilet, water and snack before the route.",
          "A seated rest that is not also a photo stop.",
          "An early lunch with confirmed kitchen hours.",
        ],
      },
      {
        title: "Food, toilets and the unglamorous checks",
        paragraphs: [
          "The directory does not publish on-site food, toilet or seating information, and the Maps snapshot does not audit the route. Plan as though none of those facilities will be exactly where you need them: eat beforehand, carry water, and use facilities when you see them rather than waiting for a better moment.",
          "For lunch, pick a sit-down place with a display of prices and a current opening time. A counter snack is a poor substitute for a proper break, and a kitchen that has closed between services is a common cause of a difficult afternoon.",
        ],
      },
      {
        title: "When to end the day",
        paragraphs: [
          "End after lunch or the short lake stop, while the group is still in good spirits. The unbooked afternoon is a feature of the plan, not a gap to fill; it absorbs a nap, a shower, a delayed car or simply a slow coffee.",
          "If the morning has gone unusually well, resist adding a monastery or a waterfall. Both involve more steps and another transfer, and neither is worth the last tired hour. Keep them for the two-day plan.",
        ],
      },
    ],
  },
  "itineraries/photo-day": {
    timetable: [
      { time: "07:30–08:15", stop: "Arrive in the Tuyen Lam area", detail: "Check hourly cloud and rain before committing to a first location." },
      { time: "08:15–09:30", stop: "Sculpture path, wide frames", detail: "Low light gives reliefs depth; include a person early for scale." },
      { time: "09:30–10:15", stop: "Water-feature reflections", detail: "Wait for a clear frame; never step onto a wet edge." },
      { time: "10:15–11:00", stop: "Architectural miniatures", detail: "Photograph details you can compare with real city buildings later." },
      { time: "11:00–12:30", stop: "Rest and image review", detail: "Back up files and note which frames need a second attempt." },
      { time: "14:30–16:00", stop: "Lake or hill viewpoint", detail: "Choose based on cloud, not on a fixed 'best hour'." },
      { time: "16:00–17:30", stop: "City architecture", detail: "Station or cathedral exteriors; confirm any interior photography rules." },
    ],
    timetableNote:
      "Times are light-based planning windows. No golden-hour guarantee, operator schedule or measured transfer time is implied; weather may reverse the order of the afternoon stops.",
    sections: [
      {
        title: "A light-driven order, not a map-driven one",
        paragraphs: [
          "Shallow relief loses its form under hard midday sun, so the sculpture frames come first. The water feature works in soft light too, and a calm surface is more valuable than a dramatic sky. The middle of the day is the least useful for texture, which is why it is given over to rest, backup and file management rather than another viewpoint.",
          "The afternoon is deliberately undecided. If cloud builds over the hills, a city architectural subject is more reliable than a distant lake view; if the sky clears, the hill viewpoint earns its place. Decide after reviewing the morning images, not the night before.",
        ],
        bullets: [
          "Textured subjects early, distant views later.",
          "One rest block for backup and review.",
          "Keep two afternoon options, not five.",
        ],
      },
      {
        title: "Backup frames for flat or wet light",
        paragraphs: [
          "Overcast and post-rain conditions are not a failed photo day. They are good for close detail, wet clay colour, reflections broken by droplets and portraits with soft shadows. Swap the wide establishing frames for a shot list of surfaces, joins and hands at work, and keep the phone lens dry between frames.",
          "Heavy continuous rain is different. Shelter, protect the equipment and move the city interiors or a café into the schedule. No photograph is worth a slip on a wet edge.",
        ],
      },
      {
        title: "Equipment, captions and etiquette",
        paragraphs: [
          "A phone with a clean lens, a cloth, a dry bag and a small power bank is enough for this itinerary. Larger setups raise a permissions question: photography rules and commercial shoots are not published for the attraction, so keep equipment small and ask before doing anything that occupies a viewpoint.",
          "Caption images with the date and a neutral description. Avoid naming a specific sculpture unless signage confirms it, and avoid heavy saturation that changes the colour of the material. Accuracy is what makes a travel photograph useful a year later.",
        ],
      },
    ],
  },
  "itineraries/one-day-dalat": {
    timetable: [
      { time: "08:00–10:15", stop: "Sculpture route (southern area)", detail: "First, while hours and light are most reliable; confirm at the gate." },
      { time: "10:15–11:00", stop: "One Tuyen Lam Lake stop", detail: "A viewpoint or café, not a full lake circuit." },
      { time: "11:00–12:15", stop: "Lunch", detail: "Choose one area and stay there; check kitchen hours." },
      { time: "12:45–14:00", stop: "Railway station", detail: "Architectural stop; confirm any service details separately." },
      { time: "14:00–15:00", stop: "Cathedral exterior", detail: "Follow posted rules if the interior is open." },
      { time: "15:00–16:30", stop: "Market or Lam Vien Square", detail: "Daytime produce or a lower-effort open space." },
      { time: "16:30 onwards", stop: "Evening meal", detail: "Stay central; no further cross-town transfer." },
    ],
    timetableNote:
      "This is a choice-based plan, not a claim that every stop can be toured fully in one day. Exact transfer times, opening windows and operator schedules are unverified.",
    sections: [
      {
        title: "The trade-off you have to make",
        paragraphs: [
          "With one day, you can see the sculpture park properly and sample the city, or you can see the lake area in depth. You cannot do all three without spending the day in a vehicle. This plan chooses one southern anchor plus a compact city afternoon, and it explicitly leaves out the monastery, the waterfall and the cable car.",
          "That omission is the plan's most important feature. A list of everything Da Lat offers is not an itinerary; an itinerary says what you will not do, so the things you do have enough time.",
        ],
        bullets: [
          "One southern anchor, one compact city block.",
          "No monastery, waterfall or cable car on this day.",
          "Stay central after lunch to avoid another long transfer.",
        ],
      },
      {
        title: "A city-first alternative",
        paragraphs: [
          "If the forecast is poor in the morning and clears later, invert the day: station, cathedral and a long lunch first, then the sculpture route in the afternoon. This carries more risk because of the unresolved closing-time discrepancy, so check the entrance hours before committing and keep the lake stop as the item to drop.",
          "Travellers whose main interest is architecture rather than sculpture may also prefer to give the city the whole morning and shorten the southern visit to a single hour. The two-day plan is the honest answer if neither compromise appeals.",
        ],
      },
      {
        title: "What the plan assumes about you",
        paragraphs: [
          "It assumes a vehicle for the southern leg, no mobility constraint that makes steps difficult, and a group that is happy with short visits rather than exhaustive tours. It does not assume verified prices, a child rate, a measured journey time or a guaranteed opening window.",
          "If any of those assumptions fails, use the half-day or family-day plan instead. A shorter day that fits the group is better than a complete-looking schedule that nobody enjoys.",
        ],
      },
    ],
  },
  "itineraries/two-days-dalat": {
    timetable: [
      { time: "Day 1, 08:00–12:30", stop: "Southern area: sculptures + one lake stop", detail: "Morning sculpture route, lake viewpoint, unhurried lunch; confirm gate hours." },
      { time: "Day 1, 14:00–17:30", stop: "City architecture block", detail: "Station, cathedral, then a market or square stop." },
      { time: "Day 1 evening", stop: "Central dinner", detail: "Walkable evening, no cross-town transfer." },
      { time: "Day 2, 08:00–11:30", stop: "Monastery or hill viewpoint", detail: "Choose one; verify hours and any cable-car operation first." },
      { time: "Day 2, 11:30–13:00", stop: "Long lunch", detail: "The buffer that protects the rest of the day." },
      { time: "Day 2, 13:30–16:00", stop: "Waterfall or a second sculpture visit", detail: "Pick by weather and interest, not by checklist." },
      { time: "Day 2 evening", stop: "Open", detail: "Deliberately unbooked for rain, rest or a repeat visit." },
    ],
    timetableNote:
      "Blocks are planning allocations across two days, not published schedules. Hours, cable-car operation, activity availability and transfer times must be confirmed on each day.",
    sections: [
      {
        title: "Why two days changes the plan",
        paragraphs: [
          "Two days let you separate the southern hills from the city instead of alternating between them. Day 1 takes the sculpture park and one lake stop in the morning, then a compact, walkable city afternoon. Day 2 takes whichever southern experience was left out, with enough slack to repeat the sculpture route in better light.",
          "The separation also makes weather easier to handle. A wet morning can be exchanged for city interiors without losing the southern half of the trip, and a clear second morning is a genuine opportunity rather than a rushed make-up visit.",
        ],
        bullets: [
          "One area per half day, never both in the same block.",
          "Keep the second evening unbooked.",
          "Use the extra time for rest, not for two more attractions.",
        ],
      },
      {
        title: "Day 1 and Day 2, in detail",
        paragraphs: [
          "On Day 1, start early at the sculptures, add a single lake viewpoint or café, and have lunch before returning to the centre. The afternoon belongs to the station, the cathedral and a market or square stop — all close enough to walk between, and all easy to shorten. Dinner stays central so the day ends without another transfer.",
          "On Day 2, choose the monastery, the hill viewpoint or the waterfall according to the forecast, and give it a whole morning. A second, shorter sculpture visit in the afternoon is a legitimate option for photographers; it is also the first thing to drop if the group is tired.",
        ],
      },
      {
        title: "If the second day is wet",
        paragraphs: [
          "Move the city interiors and a long lunch into the morning, delay any outdoor stop until the rain eases, and accept that the waterfall is the least suitable choice in heavy rain. Wet steps, spray and a long climb back are a poor combination, and the exposed hill viewpoint offers little in low cloud.",
          "Because the second evening is unbooked, nothing else has to be cancelled. That is the practical benefit of a two-day plan: the weather changes the order, not the whole trip.",
        ],
      },
    ],
  },
};
