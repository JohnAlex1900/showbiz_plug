import type { Category } from "@/lib/showbiz-data"

export type ServiceCategory = Exclude<Category, "All services">

export type ServicePage = {
  slug: string
  category: ServiceCategory
  eyebrow: string
  title: string
  summary: string
  description: string
  image: string
  imageAlt: string
  offerings: string[]
  planningTips: string[]
}

export const servicePages: ServicePage[] = [
  {
    slug: "tents-and-audio",
    category: "Tents & Audio",
    eyebrow: "THE SETTING & THE SOUND",
    title: "Build a space people remember.",
    summary: "Marquees, stages, sound and lighting, brought together for your event.",
    description:
      "Find production teams who can turn an open venue into a considered event space. Compare tent layouts, stage sizes, sound coverage and lighting styles before you request a quote. Share your venue access, guest count and running time so providers can plan delivery, setup, power and pack-down around the day.",
    image: "photo-1695393386569-cf141ff2c552",
    imageAlt: "Event production setup with staging and lighting",
    offerings: ["Marquees & tenting", "PA systems & line arrays", "Stages & dance floors", "Event lighting", "Power & production support"],
    planningTips: ["Share your venue and whether it is indoors or outdoors.", "Include the guest count and the kind of program you are hosting.", "Ask about delivery, setup, strike time and backup power."],
  },
  {
    slug: "mc-hosts",
    category: "MCs",
    eyebrow: "THE VOICE OF THE ROOM",
    title: "Give your gathering its own rhythm.",
    summary: "Find a confident host for the moments, transitions and people that matter.",
    description:
      "From a polished corporate program to a lively celebration, the right MC keeps the room connected and the schedule moving. Explore hosts by style, event type and language, then share the tone and key moments you want them to lead. A run sheet, speaker names and protocol notes help your host prepare a confident, natural delivery.",
    image: "photo-1772127822525-7eda37383b9f",
    imageAlt: "Event host on stage at a live event",
    offerings: ["Corporate event hosts", "Wedding and celebration MCs", "Bilingual hosting", "Panel and conference moderation", "Run-of-show coordination"],
    planningTips: ["Share your event tone: formal, relaxed or high-energy.", "Note the language, audience and any protocol requirements.", "Provide a draft program and pronunciation notes before the event."],
  },
  {
    slug: "event-assistants",
    category: "PAs",
    eyebrow: "DETAILS, TAKEN CARE OF",
    title: "Make every guest feel looked after.",
    summary: "Find practical, people-first support for event operations and guest experience.",
    description:
      "A prepared event assistant or protocol team helps keep the details in order, from guest arrivals and VIP care to registration and the running order. Describe where support is needed, how many guests you expect and any accessibility or protocol requirements. Clear roles and a day-of contact help the team coordinate with your venue and other suppliers.",
    image: "photo-1780682568331-2bc7318210ce",
    imageAlt: "Event coordination team preparing a venue",
    offerings: ["Guest registration", "Guest and VIP protocol", "Stage and speaker coordination", "Event-day assistants", "Run-of-show support"],
    planningTips: ["Estimate arrivals and peak registration times.", "List VIP, accessibility or protocol requirements.", "Share the schedule and a single day-of contact."],
  },
  {
    slug: "event-transport",
    category: "Vans",
    eyebrow: "GET EVERYONE THERE",
    title: "Keep the whole day moving.",
    summary: "Arrange guest, crew and equipment transport around your event schedule.",
    description:
      "Coordinate transport for airport arrivals, guest shuttles, production crews and VIPs. Share passenger numbers, pickup points, luggage needs and the event schedule so providers can recommend suitable vehicles and a practical route plan. Confirm waiting time, return journeys, traffic allowances and the day-of contact before booking.",
    image: "photo-1688054005456-466170816196",
    imageAlt: "Executive event transport vehicle",
    offerings: ["Guest shuttle services", "Executive and VIP transport", "Airport transfers", "Crew transport", "Event logistics runs"],
    planningTips: ["List pickup points, drop-off locations and return trips.", "Share the passenger count and luggage or equipment needs.", "Build in time for traffic, loading and venue access."],
  },
  {
    slug: "djs-and-music",
    category: "DJs",
    eyebrow: "SET THE MOOD",
    title: "Find the sound of your celebration.",
    summary: "Discover DJs and music talent who know how to read a room.",
    description:
      "From an easygoing reception to a full dance floor, find a music partner who understands your crowd, your schedule and the atmosphere you want to create. Compare music styles and event experience, then share must-play songs, no-play requests and key transitions. Confirm equipment, setup time, power access and venue sound limits in advance.",
    image: "photo-1594623930572-300a3011d9ae",
    imageAlt: "DJ performing at an evening event",
    offerings: ["Wedding and celebration DJs", "Corporate and brand events", "Afrobeats and Amapiano sets", "Sound and DJ equipment", "Live music coordination"],
    planningTips: ["Describe the audience and energy you want at each part of the event.", "Share must-play songs and any no-play requests.", "Confirm equipment, setup time, power and venue sound limits."],
  },
  {
    slug: "event-broadcast",
    category: "OBs",
    eyebrow: "BRING EVERYONE CLOSER",
    title: "Make your event visible beyond the room.",
    summary: "Explore multi-camera production, live streaming and event video coverage.",
    description:
      "Support an in-person event with clear, well-planned coverage for remote audiences, recordings and highlights. Compare camera coverage, streaming needs and delivery formats, then align crew positions and technical requirements with the venue. Confirm internet capacity, audio feeds, recording access and how the finished material may be used.",
    image: "photo-1615014672571-461f4f80db5a",
    imageAlt: "Multi-camera crew filming a live event",
    offerings: ["Multi-camera event coverage", "Live streaming", "Conference recording", "LED wall and screen feeds", "Highlight video production"],
    planningTips: ["Tell providers which platforms or audiences need access.", "Confirm venue internet, camera positions and power access.", "Clarify recording delivery, audio feeds and usage rights."],
  },
  {
    slug: "event-catering",
    category: "Chefs",
    eyebrow: "A TABLE WORTH GATHERING AROUND",
    title: "Serve a meal that feels like yours.",
    summary: "Find catering and chef-led experiences for intimate dinners and big celebrations.",
    description:
      "Explore menus and service styles shaped around your guests, venue and occasion. Compare plated meals, buffets and live stations, and share guest numbers, service times and dietary requirements early. Ask about kitchen access, serving equipment, staffing, setup and cleanup so the menu works smoothly on the day.",
    image: "photo-1681270496598-13c5365730c8",
    imageAlt: "Chef preparing food for an event",
    offerings: ["Buffet and plated dining", "Live grill and chef stations", "Canapés and reception menus", "Locally inspired menus", "Dietary-aware catering"],
    planningTips: ["Confirm guest numbers and service style.", "Share allergies, dietary needs and children’s meal requirements.", "Check kitchen access, serving equipment and cleanup arrangements."],
  },
]

export function getServiceBySlug(slug: string) {
  return servicePages.find((service) => service.slug === slug)
}

export function getServiceByCategory(category: Category) {
  return servicePages.find((service) => service.category === category)
}

export function getServiceUrl(category: ServiceCategory, marketSlug?: string) {
  const service = servicePages.find((item) => item.category === category)
  if (!service) return marketSlug ? `/markets/${marketSlug}/services` : "/services"
  return marketSlug
    ? `/markets/${marketSlug}/services/${service.slug}`
    : `/services/${service.slug}`
}

export function getCategoryFromSlug(slug: string) {
  return getServiceBySlug(slug)?.category
}
