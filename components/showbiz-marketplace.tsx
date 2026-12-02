"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Check, ChevronDown, Clock3, Compass, Headphones, MapPin, Mic2, Minus, Plus, Search, Sparkles, Star, Truck, Users, Video, X, Utensils, WandSparkles, BriefcaseBusiness } from "lucide-react"
import { categories, type Category, type Provider } from "@/lib/showbiz-data"
import { getCategoryFromSlug } from "@/lib/service-catalog"
import { formatMarketPrice, getMarketByCode, type MarketCode, markets } from "@/lib/markets"
import { useEventPackage } from "@/components/event-package-provider"
import { BookingCheckout } from "@/components/booking-checkout"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const categoryIcons: Record<string, typeof Headphones> = { "All services": Compass, "Tents & Audio": Headphones, MCs: Mic2, PAs: BriefcaseBusiness, Vans: Truck, DJs: WandSparkles, OBs: Video, Chefs: Utensils }
const img = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export function ShowbizMarketplace({ marketCode = "KE", initialCategory }: { marketCode?: MarketCode; initialCategory?: Category }) {
  const market = getMarketByCode(marketCode) ?? markets[0]
  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory ?? "All services")
  const [location, setLocation] = useState("All locations")
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<Provider | null>(null)
  const { items: packageItems, addProviders, removeProvider, catalog } = useEventPackage()
  const [cartOpen, setCartOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [eventType, setEventType] = useState("Corporate event")
  const [guests, setGuests] = useState("100–250 guests")
  const [date, setDate] = useState("")

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get("cart") === "1") setCartOpen(true)
    setActiveCategory(initialCategory ?? "All services")
    setLocation("All locations")
  }, [marketCode, initialCategory])

  const filtered = useMemo(() => catalog.filter((provider) => {
    if (provider.countryCode !== market.code) return false
    const matchesCategory = activeCategory === "All services" || provider.category === activeCategory
    const matchesLocation = location === "All locations" || provider.location.toLowerCase().includes(location.toLowerCase())
    const query = search.toLowerCase().trim()
    const matchesSearch = !query || `${provider.name} ${provider.category} ${provider.tags.join(" ")} ${provider.location}`.toLowerCase().includes(query)
    return matchesCategory && matchesLocation && matchesSearch
  }), [catalog, market.code, activeCategory, location, search])

  const addToPackage = (provider: Provider) => {
    addProviders([provider])
    setSelected(null)
  }
  const removeFromPackage = (id: string) => removeProvider(id)
  const packageTotals = packageItems.reduce<Partial<Record<MarketCode, number>>>((totals, item) => ({
    ...totals,
    [item.countryCode]: (totals[item.countryCode] ?? 0) + item.price,
  }), {})
  const packageTotalLabel = markets
    .map(({ code }) => {
      const amount = packageTotals[code]
      return amount === undefined ? "" : formatMarketPrice(amount, code)
    })
    .filter(Boolean)
    .join(" · ")
  const homePlannerHref = market.code === "KE" ? "/ai-planner" : `/markets/${market.slug}/services`

  return <main className="min-h-screen bg-[#0b0b0b] text-white selection:bg-[#f3b940] selection:text-black">
    <SiteHeader marketSlug={market.slug} actions={<button className="package-trigger" onClick={() => setCartOpen(true)} aria-label={`Open event package, ${packageItems.length} providers`}><span className="bag-icon"><BriefcaseBusiness size={17}/>{packageItems.length > 0 && <i>{packageItems.length}</i>}</span><span>My package</span></button>} />

    <section className="hero" id="top">
      <div className="hero-photo" aria-hidden="true"><Image src="/showbiz-hero.png" alt="" fill priority className="hero-img" sizes="100vw"/></div>
      <div className="hero-shade"/>
      <div className="hero-inner">
        <div className="eyebrow"><span className="live-dot"/> {market.name.toUpperCase()} EVENT MARKETPLACE <span className="eyebrow-line"/></div>
        <h1>{market.code === "KE" ? <>Make it a night<br/>they <em>talk about.</em></> : <>{market.name}, let’s make<br/>it <em>memorable.</em></>}</h1>
        <p className="hero-copy">The people, the production, the moments.<br className="desktop-break"/> Bring your entire event together in one place.</p>
        {market.code === "KE" && <div className="hero-proof"><div className="proof-avatars"><span>W</span><span>K</span><span>A</span><span>+</span></div><p><b>2,400+</b> events brought to life <i>·</i> Nairobi to the Coast</p></div>}
        <div className="search-panel" role="search">
          <label className="search-field"><span>EVENT TYPE</span><select aria-label="Event type" value={eventType} onChange={(e) => setEventType(e.target.value)}><option>Corporate event</option><option>Wedding</option><option>Birthday party</option><option>Concert / festival</option><option>Private dinner</option></select><ChevronDown size={14}/></label>
          <label className="search-field"><span>LOCATION</span><select aria-label="Location" value={location} onChange={(e) => setLocation(e.target.value)}><option>All locations</option>{market.locations.map((place) => <option key={place}>{place}</option>)}</select><MapPin size={15}/></label>
          <label className="search-field date-field"><span>EVENT DATE</span><input type="date" aria-label="Event date" value={date} onChange={(e) => setDate(e.target.value)}/><CalendarDays size={15}/></label>
          <label className="search-field guest-field"><span>GUESTS</span><select aria-label="Guest count" value={guests} onChange={(e) => setGuests(e.target.value)}><option>Under 100</option><option>100–250 guests</option><option>250–500 guests</option><option>500+ guests</option></select><Users size={15}/></label>
          <button className="search-submit" onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}><Search size={18}/><span>Find your crew</span></button>
        </div>
        <div className="hero-note"><Sparkles size={13}/> Curated for the moments that matter</div>
        <a className="hero-planner-cta" href={homePlannerHref}>{market.code === "KE" ? <><Sparkles size={14}/> Build my AI event package</> : <>Explore {market.name} services</>} <ArrowRight size={14}/></a>
      </div>
      <div className="hero-side-note"><span>01 / 04</span><i/> NAIROBI AFTER DARK</div>
      <div className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></div>
    </section>

    <section className="service-section" id="services">
      <div className="section-kicker"><span>THE LINEUP</span><span className="kicker-dash"/> <span>GOOD EVENTS START HERE</span></div>
      <div className="section-heading-row"><div><h2>Your event.<br/><em>Your dream team.</em></h2></div><p className="section-intro">From the first beat to the last call, find the people who make it happen.</p></div>
      <div className="directory-tools"><div className="category-scroll" role="tablist" aria-label="Filter providers by category">{categories.map((category) => { const Icon = categoryIcons[category]; return <button key={category} role="tab" aria-selected={activeCategory === category} className={`category-tab ${activeCategory === category ? "active" : ""}`} onClick={() => setActiveCategory(category)}><Icon size={15}/>{category}</button> })}</div><label className="directory-search"><Search size={15}/><input value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search services" placeholder="Search providers or specialties"/><kbd>⌘ K</kbd></label></div>
      <div className="results-meta"><span><b>{filtered.length.toString().padStart(2, "0")}</b> {filtered.length === 1 ? "local provider" : "local providers"}</span><button className="sort-btn">Recommended <ArrowDown size={13}/></button></div>
      {filtered.length ? <div className="provider-grid">{filtered.map((provider, index) => <ProviderCard key={provider.id} provider={provider} index={index} inPackage={packageItems.some((item) => item.id === provider.id)} onOpen={() => setSelected(provider)} onAdd={() => addToPackage(provider)}/>)}</div> : <div className="no-results"><Compass size={24}/><h3>No providers in this lineup yet</h3><p>Try another category or location to discover more of the crew.</p><button onClick={() => {setActiveCategory("All services"); setLocation("All locations"); setSearch("")}}>Clear filters</button></div>}
      <div className="browse-more"><div><span className="browse-orbit">✳</span><p><b>Good things are happening.</b><br/>More incredible local talent, every week.</p></div><button onClick={() => {setActiveCategory("All services"); setLocation("All locations"); setSearch("")}}>Explore all talent <ArrowRight size={15}/></button></div>
    </section>

    {market.code === "KE" ? <section className="planner-band" id="planner"><div className="planner-glow"/><div className="planner-icon"><Sparkles size={20}/></div><div><span className="planner-kicker">THE SHOWBIZ EVENT PLANNER</span><h2>Big idea. <em>We&apos;ll make it real.</em></h2><p>Tell us the vibe. Get a head start on the perfect lineup.</p></div><a href="/ai-planner">Plan my event <ArrowUpRight size={16}/></a><span className="planner-index">01 — AI ASSISTED</span></section> : <section className="planner-band" id="planner"><div className="planner-glow"/><div className="planner-icon"><MapPin size={20}/></div><div><span className="planner-kicker">THE SHOWBIZ EVENT PLANNER</span><h2>Planning in {market.name}?</h2><p>Tell our team what you’re bringing to life and we’ll help connect you with local options.</p></div><a href="/contact">Talk to our team <ArrowUpRight size={16}/></a><span className="planner-index">LOCAL SUPPORT</span></section>}
    <section className="trust-strip" id="insights"><span>MADE FOR THE MOMENTS THAT MOVE YOU</span><div><span><BadgeCheck size={16}/> Local talent</span><span><Clock3 size={16}/> One easy enquiry</span><span><MapPin size={16}/> Proudly {market.name}</span></div></section>
    <SiteFooter marketSlug={market.slug} />

    {packageItems.length > 0 && !cartOpen && <button className="floating-package" onClick={() => setCartOpen(true)}><BriefcaseBusiness size={18}/><span>My event package</span><b>{packageItems.length}</b><span className="floating-total">{packageTotalLabel}</span><ArrowUpRight size={15}/></button>}
    {cartOpen && <div className="overlay" onMouseDown={(e) => {if(e.target === e.currentTarget) setCartOpen(false)}}><aside className="package-drawer" role="dialog" aria-modal="true" aria-labelledby="package-title"><div className="drawer-head"><div><span className="drawer-kicker">YOUR EVENT, COMING TOGETHER</span><h2 id="package-title">The <em>lineup.</em></h2></div><button className="icon-close" onClick={() => setCartOpen(false)} aria-label="Close package"><X/></button></div><p className="drawer-sub">A beautiful event takes a brilliant crew. Start building yours.</p>{packageItems.length ? <><div className="package-list">{packageItems.map((item) => <div className="package-item" key={item.id}><Image src={img(item.image, 200)} alt="" width={62} height={62}/><div className="package-item-info"><span>{item.category}</span><b>{item.name}</b><small>{formatMarketPrice(item.price, item.countryCode)} / {item.unit}</small></div><button onClick={() => removeFromPackage(item.id)} aria-label={`Remove ${item.name}`}><X size={15}/></button></div>)}</div><div className="drawer-total"><span>ESTIMATED PACKAGE TOTAL</span><b>{packageTotalLabel}<small>+ any applicable fees; totals grouped by currency</small></b></div><button className="quote-button" onClick={() => setBookingOpen(true)}>Request Consolidated Booking <ArrowRight size={16}/></button><p className="drawer-footnote">No commitment. Providers will confirm final availability and pricing.</p></> : <div className="package-empty"><div><BriefcaseBusiness size={26}/></div><h3>Your crew starts here.</h3><p>Add providers from the lineup and we&apos;ll bring your event quote together.</p><button onClick={() => setCartOpen(false)}>Explore providers <ArrowRight size={14}/></button><span>IDEAS FOR YOUR LINEUP</span><div className="suggestions">{["Tents & Audio", "DJs", "Chefs"].map((name) => <button key={name} onClick={() => {setActiveCategory(name as Category); setCartOpen(false); document.getElementById("services")?.scrollIntoView({behavior:"smooth"})}}>{name}<Plus size={13}/></button>)}</div></div>}</aside></div>}
    {bookingOpen && <BookingCheckout providerIds={packageItems.map((item) => item.id)} onClose={() => { setBookingOpen(false); setCartOpen(false) }}/>}
    {selected && <div className="overlay" onMouseDown={(e) => {if(e.target === e.currentTarget) setSelected(null)}}><div className="provider-modal" role="dialog" aria-modal="true" aria-labelledby="provider-modal-title"><button className="icon-close modal-close" onClick={() => setSelected(null)} aria-label="Close provider details"><X/></button><div className="modal-image"><Image src={img(selected.image, 1000)} alt={`${selected.category} by ${selected.name}`} fill sizes="(max-width: 700px) 100vw, 600px"/><span className="modal-category">{selected.category}</span></div><div className="modal-content"><div className="modal-name-row"><div><h2 id="provider-modal-title">{selected.name}</h2><p><MapPin size={13}/>{selected.location}</p></div><span className="rating"><Star size={14} fill="currentColor"/>{selected.rating} <small>({selected.reviews})</small></span></div><p className="modal-bio">{selected.bio}</p><div className="modal-tags">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="modal-bottom"><div><span>STARTING FROM</span><b>{formatMarketPrice(selected.price, selected.countryCode)}<small> / {selected.unit}</small></b></div><button className={`add-button ${packageItems.some((item) => item.id === selected.id) ? "added" : ""}`} onClick={() => addToPackage(selected)}>{packageItems.some((item) => item.id === selected.id) ? <><Check size={15}/> Added to package</> : <><Plus size={15}/> Add to event package</>}</button></div></div></div></div>}
  </main>
}

function ProviderCard({ provider, index, inPackage, onOpen, onAdd }: { provider: Provider; index: number; inPackage: boolean; onOpen: () => void; onAdd: () => void }) {
  return <article className="provider-card" style={{ animationDelay: `${index * 70}ms` }}><button className="card-image" onClick={onOpen} aria-label={`View ${provider.name} profile`}><Image src={img(provider.image)} alt={`${provider.category} service by ${provider.name}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"/><span className="image-shade"/><span className={`availability ${provider.available ? "available" : "busy"}`}><i/>{provider.available ? "Available" : "Limited dates"}</span><span className="card-category">{provider.category}</span><span className="card-arrow"><ArrowUpRight size={17}/></span><span className="image-count">01 <i>/</i> 04</span></button><div className="card-content"><div className="card-title-row"><button className="provider-name" onClick={onOpen}>{provider.name}</button><span className="rating"><Star size={13} fill="currentColor"/>{provider.rating} <small>({provider.reviews})</small></span></div><div className="provider-location"><MapPin size={12}/>{provider.location}<span>·</span><BadgeCheck size={13} className="verified-icon"/> Verified</div><div className="tag-row">{provider.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div><div className="card-footer"><div><span>FROM</span><b>{formatMarketPrice(provider.price, provider.countryCode)}<small> / {provider.unit}</small></b></div><button className={`quick-add ${inPackage ? "is-added" : ""}`} onClick={onAdd} aria-label={inPackage ? `${provider.name} already added` : `Add ${provider.name} to event package`}>{inPackage ? <Check size={16}/> : <Plus size={16}/>}</button></div></div></article>
}
