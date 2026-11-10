import type { GuideSection } from "../types";

/**
 * Final per-page additions, written only for pages that were still under the
 * editorial length target after the first expansion pass. No shared paragraph
 * is reused: every section answers a question specific to its own page.
 */
export const extraSections: Record<string, GuideSection[]> = {
  parking: [
    {
      title: "Leaving again without a second search",
      paragraphs: [
        "The end of the visit is when parking problems usually surface, because everyone leaves within the same short window and the light is changing. Walk back to the vehicle by the same route you arrived on, and keep the pin and a photo of the bay or drop-off point rather than relying on memory. A lake-area road can look quite different in late-afternoon light.",
        "If a member of the group needs a slower walk out, let the driver bring the vehicle to the agreed point while the rest wait somewhere visible. Do not split the group across two different exits; a single clear meeting point is worth more than a few minutes saved.",
      ],
      bullets: [
        "Note the bay or drop-off point when you arrive.",
        "Check the hourly forecast before a late departure.",
        "Keep the return pin saved offline.",
      ],
    },
  ],
  "rainy-day-guide": [
    {
      title: "Small kit that changes the whole day",
      paragraphs: [
        "A rainy visit is rarely ruined by the rain itself; it is ruined by wet feet, a fogged phone lens and no dry layer for the ride back. Shoes with real grip, a spare pair of socks, a small cloth for the lens, a bag for electronics and a light waterproof layer are enough. An umbrella is useful in drizzle but awkward on steps and in wind.",
        "Pack for two temperatures. A highland afternoon can be warm before a shower and noticeably cool afterwards, and children feel that change faster than adults. A dry top in a sealed bag is the item people are most glad to have brought.",
      ],
      bullets: [
        "Grip-first footwear over anything photographed well.",
        "A cloth for the lens, kept dry.",
        "One sealed dry layer per person.",
      ],
    },
  ],
  "family-with-kids": [
    {
      title: "Keeping mixed ages together",
      paragraphs: [
        "Siblings rarely walk at the same pace, and a sculpture route with interesting edges gives the faster child plenty of reasons to run ahead. Set a simple rule before starting — stay within sight of a named adult — and give the older child a small job, such as choosing the next photo stop. A role is more effective than a repeated warning.",
        "For a toddler or a child who needs carrying, plan the rest stops around shade and seating rather than around the most photogenic point. A break that works for the slowest member of the group is the one that keeps the whole morning calm.",
      ],
      bullets: [
        "Agree a stay-within-sight rule at the entrance.",
        "Give an older child a harmless job.",
        "Choose rest stops for shade, not for the view.",
      ],
    },
  ],
  accessibility: [
    {
      title: "Questions worth sending before you travel",
      paragraphs: [
        "A vague message such as 'is it accessible?' tends to produce a yes that tells you nothing. Ask four specific questions: is there a step-free route from where vehicles stop to the ticket point; are there steps within the sculpture path; is there a handrail or seating along that path; and where is the accessible toilet. Ask whether a companion may remain with you throughout.",
        "A useful answer names particular places rather than giving a general assurance. If the reply is uncertain, treat the first section as the confirmed part of the visit and keep the rest optional. That way a partial route is a planned outcome rather than a disappointment.",
      ],
      bullets: [
        "Ask about each stage of the visit separately.",
        "Request specific details: steps, surface, handrails, seating, toilets.",
        "Keep the reply with a date so it can be re-checked.",
      ],
    },
  ],
  "visit-duration": [
    {
      title: "Adding one nearby stop without doubling the day",
      paragraphs: [
        "If the sculpture visit finishes early, the easiest addition is one lake-area viewpoint or one café, not a monastery, a waterfall and a hill viewpoint. Choose the stop closest to your return route, give it a fixed end time, and confirm the vehicle before sitting down. A single flexible stop absorbs spare time; three fixed ones recreate the schedule pressure you had just escaped.",
        "Keep the buffer you built at the end of the visit. That spare twenty minutes is what pays for a queue, a shower or a slow walk back, and it is the reason a 90-minute plan often feels more relaxed than a tightly packed two-hour one.",
      ],
      bullets: [
        "One stop, on the way back, with a fixed end time.",
        "Confirm the ride before settling in.",
        "Keep the twenty-minute buffer unused.",
      ],
    },
  ],
  "nearby/truc-lam-monastery": [
    {
      title: "Getting there and back without a timed assumption",
      paragraphs: [
        "The monastery sits within the wider Tuyen Lam area, so the practical question is not just how far it is but which stop precedes it and how you leave afterwards. Decide the order before you set off, save the pin, and ask at the entrance or at your accommodation whether the road or the cable car is currently the workable connection.",
        "No service schedule, ride duration or ticket arrangement is asserted here. Those are operator details that change, and a plan built on an old timetable tends to fail at the return leg rather than on the way out. Keep a road-based backup and a little unallocated time.",
      ],
      bullets: [
        "Save the pin and confirm the return pickup point.",
        "Check whether the connection you plan to use is operating today.",
        "Keep one road-based alternative.",
      ],
    },
  ],
  "nearby/datanla-waterfall": [
    {
      title: "Wet-season judgment calls",
      paragraphs: [
        "Rain changes this kind of stop more than it changes an indoor one. Spray makes steps and railings slick, a lower viewpoint can be less pleasant than the upper one, and the climb back takes longer than the descent. In light rain the site can still be enjoyable from a sheltered upper point; in sustained heavy rain, skip it entirely.",
        "Ask at the entrance what is open that day rather than assuming every path and activity is available. Operators adjust access for safety and maintenance, and a closed lower path is a reason to shorten the visit, not to look for an unofficial way down.",
      ],
      bullets: [
        "Check which viewpoints are open before descending.",
        "Keep a dry layer for the climb back.",
        "Skip the stop in heavy or continuous rain.",
      ],
    },
  ],
  "nearby/dalat-cable-car": [
    {
      title: "If service is suspended",
      paragraphs: [
        "A cable-car plan needs a fallback because weather can stop operation with very little notice. Before you travel, work out the road alternative between the hill side and the lake side, and confirm that your driver or app can pick you up at the station you would actually be standing at. A suspended ride is an inconvenience; being stranded at the wrong end of the hill is a lost half day.",
        "If the service is running but the view is gone, reconsider the trip. The outlook is the main reason to ride, and low cloud can remove it completely while the sculpture route below still photographs well in flat light.",
      ],
      bullets: [
        "Confirm operating status before building the day around it.",
        "Know the road alternative and the correct pickup pin.",
        "Move to the sculpture or city plan if the cloud is low.",
      ],
    },
  ],
  "nearby/robin-hill": [
    {
      title: "Photographing the view honestly",
      paragraphs: [
        "A highland viewpoint is easy to over-edit. Haze flattens distance, and heavy saturation or an aggressive dehaze filter can turn a soft pine slope into something that never existed. Take one clean frame with the phone's standard lens, then a wider one if you want the foreground; keep the original so you still have an accurate record of the day's conditions.",
        "Include a familiar object — a railing, a tree, a person — for scale. A view with no reference point is hard to read later, and the point of this stop is to show how the city sits among the hills, not to produce a dramatic but unrecognisable landscape.",
      ],
      bullets: [
        "Keep an unedited frame.",
        "Use the standard lens for honest proportions.",
        "Include one object that gives the scene scale.",
      ],
    },
  ],
  "nearby/happy-hill": [
    {
      title: "What an ordinary weekday looks like",
      paragraphs: [
        "Leisure terraces around the lake are most dependent on the day of the week. On a quiet weekday morning a garden stop can be genuinely peaceful, with staff setting up and few other visitors; on a weekend or holiday the same space may be busy and organised around a paid experience. Neither is better in itself, but they are different visits.",
        "No entry fee, opening window or installation list is published here. Check the current listing and recent photos on the morning you plan to go, and be willing to change the plan if the site is closed for a private event or maintenance.",
      ],
      bullets: [
        "Check the day's opening and any entry charge.",
        "Judge recent photos, not the promotional gallery.",
        "Have a second café in mind on a weekday morning.",
      ],
    },
  ],
  "nearby/dalat-railway-station": [
    {
      title: "A working building, not a museum set",
      paragraphs: [
        "Railway buildings have thresholds, platforms and operational areas that are not part of a visitor route. Stay within the spaces that are open, follow any barrier or sign, and do not step onto a track or platform to improve a photograph. If a service is due, the building becomes busier and a slow architectural look becomes difficult.",
        "Steps and uneven surfaces may matter for a pushchair or a wheelchair, and no accessibility audit is available here. Ask at the entrance which parts are step-free before committing to a full circuit, and keep the visit short if only part of the building is usable.",
      ],
      bullets: [
        "Follow barriers and posted access rules.",
        "Ask which areas are step-free.",
        "Check service times separately if you intend to ride.",
      ],
    },
  ],
  "nearby/dalat-cathedral": [
    {
      title: "When the door is closed",
      paragraphs: [
        "A closed cathedral is not a failed stop. The exterior, the roofline and the way the building sits against the city are worth ten minutes, and they can be photographed without disturbing anyone. Use that time to compare the real proportions with the miniature you may have seen at the sculpture park.",
        "Then move on rather than waiting indefinitely for a door to open. The square, a nearby café or the market are all short walks, and keeping the city afternoon flexible is more useful than reorganising the whole day around one uncertain opening time.",
      ],
      bullets: [
        "Photograph the façade and roofline from a respectful distance.",
        "Do not photograph through windows into a service.",
        "Keep the next city stop within a short walk.",
      ],
    },
  ],
  "nearby/dalat-market": [
    {
      title: "Taking highland produce home",
      paragraphs: [
        "Fresh produce, flowers and preserved foods are the reason many visitors shop here, but they travel differently. Ask what needs refrigeration, how long something keeps, and whether a vendor can pack it for a flight or a long bus ride. For anything sold by weight, agree the price and watch the scale before paying.",
        "Avoid judging a stall by a single display. Walk one full aisle first, compare a few prices and buy from the place that is busy with local shoppers. That habit is more reliable than any named recommendation, which would go out of date quickly.",
      ],
      bullets: [
        "Agree weight and price before paying.",
        "Ask about refrigeration and shelf life.",
        "Keep receipts for packaged goods.",
      ],
    },
  ],
  "nearby/lam-vien-square": [
    {
      title: "A cold or wet evening fallback",
      paragraphs: [
        "Highland evenings can be cool and windy even after a warm day, and an open square offers little shelter. If the weather turns, use the square as a meeting point rather than a destination: agree where to gather, then move the group to a nearby café, a restaurant or the sheltered part of the market.",
        "That flexibility is the square's real value. It is central, easy to find and has no ticket or schedule, so it can anchor an evening without committing anyone to staying outdoors when the temperature drops.",
      ],
      bullets: [
        "Fix a meeting point before splitting up.",
        "Bring a layer for a cool evening.",
        "Move indoors rather than waiting out heavy rain.",
      ],
    },
  ],
  "itineraries/half-day": [
    {
      title: "A checklist before you leave the vehicle",
      paragraphs: [
        "Four things are worth settling before the group walks off: the hours posted at the gate, the point where the car will return, the hourly rain forecast and whether anyone needs the toilet now rather than in twenty minutes. Each takes a few seconds and prevents the most common causes of a half day going wrong.",
        "Keep small cash accessible for a ticket or a drink, and put the phone with the saved pin in one person's pocket rather than assuming everyone has it. A short, shared check at the start replaces several interrupted conversations later.",
      ],
      bullets: [
        "Gate hours, return point, forecast, facilities.",
        "One person holds the pin and the contact numbers.",
        "Small cash kept separate from the main bag.",
      ],
    },
  ],
  "itineraries/full-day": [
    {
      title: "Deciding which afternoon stop survives",
      paragraphs: [
        "By early afternoon, choose the remaining stop using three signals: the weather, the group's energy and the return vehicle. A clear sky and a confirmed car favour the hill viewpoint; low cloud or tired children favour a monastery visit at a slow pace or simply a longer lunch. There is no prize for completing the original list.",
        "State the decision out loud and set an end time. A full day tends to drift when everyone assumes someone else has decided what comes next, and an unspoken plan is how a relaxed afternoon becomes two extra transfers.",
      ],
      bullets: [
        "Weather first, then energy, then transport.",
        "Choose one stop and name its end time.",
        "Drop the rest without renegotiating later.",
      ],
    },
  ],
  "itineraries/family-day": [
    {
      title: "Splitting the group without losing the day",
      paragraphs: [
        "Families with a wider age range sometimes need two speeds. One adult can take an older child a little further along the sculpture path while the other stays at a shaded rest point with a younger child, provided both halves have a clear meeting place and time. A ten-minute split is usually enough; anything longer turns into two separate outings.",
        "Agree the rule that nobody moves the meeting point by themselves, and keep phones charged. The aim is to let the faster walkers see one more sculpture group without making the slower ones feel they are holding everyone back.",
      ],
      bullets: [
        "One fixed meeting point and a short, named time window.",
        "An adult with each subgroup.",
        "No unilateral changes to the plan.",
      ],
    },
    {
      title: "A rain-day version for families",
      paragraphs: [
        "On a wet morning, shorten the sculpture route to one section, keep the seated rest under proper shelter and replace the lake stop with an early lunch. Wet steps, a damp stroller and a cold child are a combination that no extra viewpoint can justify. A warm, dry meal at eleven thirty is a legitimate success.",
        "Keep the afternoon unbooked as planned. If the rain stops, a short city walk or a café can be added at the last minute; if it continues, nobody has to cancel anything. The family-day plan is designed to work in either case without being rewritten.",
      ],
    },
  ],
  "itineraries/photo-day": [
    {
      title: "A two-shot list for each stop",
      paragraphs: [
        "At every location on this itinerary, take one honest establishing frame and one detail, then move on. The establishing frame shows where the subject sits; the detail shows why you stopped. This keeps the day moving, limits time spent at a crowded viewpoint and produces a set of images that can actually be edited into a coherent story.",
        "Record the order of the frames in a short note. By the afternoon it is easy to forget which relief was photographed in which light, and a dated caption is more useful than a clever title when you come to publish the images.",
      ],
      bullets: [
        "One wide frame, one detail, then move.",
        "Note the time and light for each stop.",
        "Keep originals before any crop or edit.",
      ],
    },
    {
      title: "When to abandon the afternoon plan",
      paragraphs: [
        "If heavy rain sets in, if the morning images need a second attempt, or if the group has been waiting more than a few minutes at each viewpoint, stop adding locations. Return for the better frame or take the sheltered city option. A day with six good photographs is more satisfying than one with sixty mediocre ones from nine stops.",
        "Photography days fail through accumulation, not through a single bad decision. Every extra stop adds a transfer, a wait and a lighting compromise; deciding early which one to remove is the skill that keeps the day enjoyable.",
      ],
    },
  ],
  "itineraries/one-day-dalat": [
    {
      title: "If you only manage one southern stop",
      paragraphs: [
        "When a late start, a delayed car or a long lunch eats the morning, keep the sculpture route and drop the lake viewpoint. The sculptures are the reason most visitors travel south, and they are the stop most affected by the unresolved closing-time discrepancy. A lake view can be replaced by a city walk or saved for another trip; a closed gate cannot.",
        "Tell the group what has been dropped so nobody spends the afternoon expecting a stop that is no longer in the plan. A visible, deliberate cut is easier to accept than a schedule that quietly fails one item at a time.",
      ],
      bullets: [
        "Protect the time-sensitive ticketed stop.",
        "Drop the flexible viewpoint first.",
        "Say explicitly what has been removed.",
      ],
    },
    {
      title: "A version for late risers",
      paragraphs: [
        "Starting at eleven changes the day more than most guides admit. Swap the sculpture route and the city architecture block, have lunch in the centre first, then travel south for a single unhurried sculpture visit. Check the entrance hours before leaving town and accept that the lake stop is gone.",
        "Do not compensate by hurrying the city stops. A short station visit and a cathedral exterior are enough; the market and square can be combined into one evening walk. A late-start day works when it is honest about having fewer stops.",
      ],
    },
    {
      title: "If the day ends earlier than expected",
      paragraphs: [
        "An efficient morning can leave you back in the centre by mid-afternoon with the plan finished. That is a good outcome, not a gap to fill. Take a long coffee, revisit a building you only photographed from the outside, or simply rest before dinner; a one-day trip is tiring precisely because it compresses two areas into a few hours.",
        "Resist adding the monastery or the waterfall at that point. Both sit in the southern area you have just left, and a second return transfer would undo the time you saved. Keep the evening walkable, and let the two-day itinerary handle the stops you chose to leave out.",
      ],
      bullets: [
        "A finished plan is a successful day.",
        "Stay central once you have returned.",
        "Save the southern extras for a second day.",
      ],
    },
  ],
  "itineraries/two-days-dalat": [
    {
      title: "Handling a late checkout on moving day",
      paragraphs: [
        "If you split your stay between the centre and the lake area, the hotel move will consume part of a morning. Ask about luggage storage and checkout time before you plan Day 2, and put the transfer in the least valuable light window rather than the early one. A bag held at reception for two hours is simpler than a rushed second sculpture visit.",
        "Keep the morning after a move light: one viewpoint, one long lunch, then the main stop in the afternoon. Trying to fit both a hotel change and a full southern circuit into the same morning is the most common way a two-day plan loses its advantage.",
      ],
      bullets: [
        "Confirm luggage storage and checkout time first.",
        "Schedule the transfer in flat midday light.",
        "Keep one morning stop, not three.",
      ],
    },
    {
      title: "Visiting the sculptures twice",
      paragraphs: [
        "Two days make a repeat sculpture visit realistic, and photographers gain the most from it. Use the first visit for wide establishing frames and a general sense of the route; use the second, shorter visit for details, a calmer water-feature reflection and any frame the weather spoiled the first time.",
        "A repeat visit is still an option, not an obligation. If the group would rather spend the time at a café or a city stop, take that instead. The benefit of a two-day plan is that the second morning has room for a preference rather than a checklist.",
      ],
    },
    {
      title: "One check on the second morning",
      paragraphs: [
        "Before leaving on Day 2, re-confirm the entrance hours, the hourly forecast and the return vehicle. The directory and Maps snapshot still disagree about closing, and a second day is exactly when people relax and stop checking. Thirty seconds of confirmation protects the whole morning.",
      ],
      bullets: [
        "Gate hours, hourly rain, return pickup.",
        "Keep the afternoon unbooked as planned.",
      ],
    },
  ],
};
