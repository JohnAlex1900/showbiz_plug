"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import useSWR from "swr"
import { ArrowLeft, ArrowRight, BadgeCheck, Check, ChevronRight, ClipboardList, Plus, Sparkles } from "lucide-react"
import { getProviderDashboard, type ProviderDashboardResponse } from "@/app/actions/marketplace"
import { useEventPackage } from "@/components/event-package-provider"
import { authClient, useSession } from "@/lib/auth-client"
import { categories, type Category } from "@/lib/showbiz-data"
import { formatMarketPrice, markets, type MarketCode } from "@/lib/markets"

const providerCategories = categories.filter((category): category is Exclude<Category, "All services"> => category !== "All services")

export function ProviderPortal() {
  const router = useRouter()
  const { data: session, isPending: sessionPending } = useSession()
  const { registerProvider, respondToRequest } = useEventPackage()
  const { data: dashboard, isLoading: dashboardLoading, mutate: refreshDashboard } = useSWR<ProviderDashboardResponse>(
    session?.user ? ["provider-dashboard", session.user.id] : null,
    getProviderDashboard,
  )
  const [view, setView] = useState<"dashboard" | "join">("dashboard")
  const [step, setStep] = useState(1)
  const [activeProviderId, setActiveProviderId] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState("")
  const [category, setCategory] = useState<Exclude<Category, "All services">>("Tents & Audio")
  const [countryCode, setCountryCode] = useState<MarketCode>("KE")
  const [location, setLocation] = useState("")
  const [rate, setRate] = useState("")
  const [unit, setUnit] = useState("event")
  const [skills, setSkills] = useState("")
  const [bio, setBio] = useState("")
  const [availability, setAvailability] = useState("Available for bookings")
  const [authMode, setAuthMode] = useState<"sign-in" | "sign-up">("sign-in")
  const [authName, setAuthName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [authError, setAuthError] = useState("")
  const [formError, setFormError] = useState("")
  const [busy, setBusy] = useState(false)

  const profiles = dashboard?.profiles ?? []
  const selectedProviderId = activeProviderId || profiles[0]?.id || ""
  const activeProvider = profiles.find((provider) => provider.id === selectedProviderId)
  const incoming = (Array.isArray(dashboard?.requests) ? dashboard.requests : []).filter(
    ({ request }) => request.providerId === selectedProviderId,
  )

  const submitAuth = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setAuthError("")
    try {
      const result = authMode === "sign-up"
        ? await authClient.signUp.email({ name: authName.trim(), email: email.trim(), password })
        : await authClient.signIn.email({ email: email.trim(), password })
      if (result.error) {
        setAuthError("We couldn't sign you in with those details. Check them and try again.")
        return
      }
      router.refresh()
    } catch {
      setAuthError("We couldn't sign you in with those details. Check them and try again.")
    } finally {
      setBusy(false)
    }
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (step < 3) { setStep((current) => current + 1); return }
    setBusy(true)
    setFormError("")
    try {
      const provider = await registerProvider({
        countryCode, name: name.trim(), category, location: location.trim(), price: Number(rate), unit,
        tags: skills.split(",").map((skill) => skill.trim()).filter(Boolean).slice(0, 8),
        image: category === "Chefs" ? "photo-1555939594-58d7cb561ad1" : category === "DJs" ? "photo-1571266028243-d220c9c3b99c" : "photo-1507504031003-b417219a0fde",
        accent: "amber", available: availability === "Available for bookings", bio: bio.trim(),
      })
      setActiveProviderId(provider.id)
      setSubmitted(true)
      setView("dashboard")
      await refreshDashboard()
    } catch {
      setFormError("We couldn't save your profile. Please review the details and try again.")
    } finally {
      setBusy(false)
    }
  }

  const updateRequest = async (bookingId: string, providerId: string, status: "Accepted" | "Declined") => {
    setBusy(true)
    try {
      await respondToRequest(bookingId, providerId, status)
      await refreshDashboard()
    } catch {
      setFormError("This request could not be updated. Refresh the inbox and try again.")
    } finally {
      setBusy(false)
    }
  }

  return <main className="provider-portal-page">
    <header className="provider-portal-header"><Link href="/marketplace" className="portal-back"><ArrowLeft size={15}/> Marketplace</Link><Link href="/" className="portal-brand"><span className="brand-mark">S<span>.</span></span><span className="brand-name">THE SHOWBIZ <b>INTERNATIONAL</b></span></Link><span className="portal-status"><i/> PROVIDER PORTAL</span></header>
    <div className="provider-portal-shell">
      <section className="provider-portal-intro"><div className="planner-kicker"><span/> THE SHOWBIZ INTERNATIONAL NETWORK</div><h1>Your talent deserves<br/><em>a bigger stage.</em></h1><p>Meet clients looking for the people who make great events happen. Join our crew and manage requests in one place.</p><div className="portal-stats"><div><b>07</b><span>SERVICE CATEGORIES</span></div><div><b>3</b><span>LOCAL CURRENCIES</span></div><div><b>01</b><span>SHARED BOOKING INBOX</span></div></div></section>
      <section className="portal-panel">
        {session?.user && <div className="portal-tabs" role="tablist" aria-label="Provider portal sections"><button role="tab" aria-selected={view === "dashboard"} className={view === "dashboard" ? "active" : ""} onClick={() => setView("dashboard")}><ClipboardList size={15}/> Mini-dashboard</button><button role="tab" aria-selected={view === "join"} className={view === "join" ? "active" : ""} onClick={() => { setView("join"); setStep(1) }}><Plus size={15}/> Join as a Provider</button><button className="portal-signout" onClick={async () => { await authClient.signOut(); router.refresh() }}>Sign out</button></div>}
        {sessionPending ? <div className="join-panel"><p className="portal-overline">SECURE PROVIDER ACCESS</p><h2>Checking your session…</h2></div> : !session?.user ? <div className="join-panel"><div className="join-heading"><div><span className="portal-overline">SECURE PROVIDER ACCESS</span><h2>{authMode === "sign-up" ? "Create your provider account." : "Welcome back."}</h2></div></div><p className="portal-auth-copy">Sign in to manage your profile and private booking requests, or create an account to join the network.</p><form className="provider-form" onSubmit={submitAuth}>{authMode === "sign-up" && <label>YOUR NAME<input required minLength={2} maxLength={100} autoComplete="name" value={authName} onChange={(event) => setAuthName(event.target.value)} placeholder="Business or professional name"/></label>}<label>EMAIL ADDRESS<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com"/></label><label>PASSWORD<input required type="password" minLength={8} autoComplete={authMode === "sign-up" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters"/></label>{authError && <p className="booking-error" role="alert">{authError}</p>}<div className="form-actions"><button className="portal-primary" type="submit" disabled={busy}>{busy ? "Please wait…" : authMode === "sign-up" ? "Create account" : "Sign in"}<ArrowRight size={15}/></button></div></form><button className="portal-auth-switch" onClick={() => { setAuthMode(authMode === "sign-up" ? "sign-in" : "sign-up"); setAuthError("") }}>{authMode === "sign-up" ? "Already have an account? Sign in" : "New to the network? Create a provider account"}</button></div> : view === "join" ? <div className="join-panel"><div className="join-heading"><div><span className="portal-overline">PROVIDER REGISTRATION · STEP {step} OF 3</span><h2>{submitted ? "You're on the lineup." : ["Tell us about your service.", "Set up your rate card.", "Share your craft & dates."][step - 1]}</h2></div><span className="step-count">0{step} / 03</span></div><div className="step-progress"><i style={{ width: `${step * 33.333}%` }}/></div><form className="provider-form" onSubmit={submit}>
          {step === 1 && <><label>BUSINESS / DISPLAY NAME<input required minLength={2} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} placeholder="Your business or professional name"/></label><label>COUNTRY<select value={countryCode} onChange={(event) => setCountryCode(event.target.value as MarketCode)}>{markets.map((market) => <option key={market.code} value={market.code}>{market.name}</option>)}</select></label><label>SERVICE CATEGORY<select value={category} onChange={(event) => setCategory(event.target.value as Exclude<Category, "All services">)}>{providerCategories.map((item) => <option key={item}>{item}</option>)}</select></label><label>BASE LOCATION<input required maxLength={100} value={location} onChange={(event) => setLocation(event.target.value)} placeholder={`e.g. ${markets.find((market) => market.code === countryCode)?.hub}`}/></label></>}
          {step === 2 && <><div className="provider-form-row"><label>STARTING RATE ({markets.find((market) => market.code === countryCode)?.currency})<input required type="number" min="1" max="100000000" step="1" value={rate} onChange={(event) => setRate(event.target.value)} placeholder="35000"/></label><label>RATE UNIT<select value={unit} onChange={(event) => setUnit(event.target.value)}><option value="event">Per event</option><option value="day">Per day</option><option value="person">Per person</option><option value="hour">Per hour</option></select></label></div><label>AVAILABILITY<select value={availability} onChange={(event) => setAvailability(event.target.value)}><option>Available for bookings</option><option>Limited dates</option></select></label><label>SHORT INTRODUCTION<textarea required maxLength={400} rows={4} value={bio} onChange={(event) => setBio(event.target.value)} placeholder="What makes your service special?"/></label></>}
          {step === 3 && <><label>EQUIPMENT & SKILLS <span className="portal-hint">Separate items with commas</span><textarea required maxLength={240} rows={4} value={skills} onChange={(event) => setSkills(event.target.value)} placeholder="Dome tents, line array, stage lighting"/></label><div className="registration-summary"><span>YOUR PROFILE PREVIEW</span><b>{name} · {category}</b><p>{location} · {formatMarketPrice(Number(rate) || 0, countryCode)} / {unit}</p><small>{skills || "Add your equipment and specialties above"}</small></div><p className="portal-terms">Profiles appear in the live marketplace immediately after submission. Newly listed providers are marked as not yet verified.</p></>}
          {formError && <p className="booking-error" role="alert">{formError}</p>}<div className="form-actions">{step > 1 && <button type="button" className="portal-secondary" onClick={() => setStep((current) => current - 1)}>Back</button>}<button className="portal-primary" type="submit" disabled={busy}>{busy ? "Saving profile…" : step === 3 ? <>Submit profile <Check size={15}/></> : <>Continue <ArrowRight size={15}/></>}</button></div>
        </form></div> : <div className="dashboard-panel"><div className="dashboard-heading"><div><span className="portal-overline">YOUR SHOWBIZ INBOX</span><h2>Booking requests</h2><p>Respond to client enquiries for your service.</p></div><span className="inbox-count">{incoming.filter(({ request }) => request.status === "Incoming").length.toString().padStart(2, "0")} OPEN</span></div>
          {dashboardLoading ? <div className="dashboard-empty"><h3>Loading your inbox…</h3></div> : activeProvider ? <div className="active-provider"><div><span>VIEWING AS</span><b>{activeProvider.name}</b><small>{activeProvider.category} · {activeProvider.location}</small></div><select aria-label="Select provider profile" value={selectedProviderId} onChange={(event) => setActiveProviderId(event.target.value)}>{profiles.map((provider) => <option key={provider.id} value={provider.id}>{provider.name}</option>)}</select></div> : <div className="dashboard-empty"><div><ClipboardList size={21}/></div><h3>Your inbox is ready.</h3><p>Join the provider network to publish your profile and start receiving consolidated booking requests.</p><button className="portal-primary" onClick={() => setView("join")}>Join as a Provider <ArrowRight size={15}/></button></div>}
          {activeProvider && incoming.length === 0 && <div className="dashboard-empty compact-empty"><div><Sparkles size={20}/></div><h3>No requests just yet.</h3><p>New requests for {activeProvider.name} will appear here as clients book event packages.</p><button className="portal-secondary" onClick={() => setView("join")}>Add another service</button></div>}
          {incoming.map(({ request, booking }) => <article className="booking-request-card" key={request.bookingId}><div className="request-card-top"><span className={`request-status ${request.status.toLowerCase()}`}>{request.status}</span><span>{new Date(booking.createdAt).toLocaleDateString()}</span></div><h3>{booking.organization}</h3><div className="request-details"><span>REFERENCE <b>{booking.reference}</b></span><span>DATE <b>{new Date(`${booking.date}T00:00:00`).toLocaleDateString()}</b></span><span>VENUE <b>{booking.venue}</b></span></div>{booking.notes && <p className="request-notes">“{booking.notes}”</p>}{request.status === "Incoming" ? <div className="request-actions"><button className="decline-button" disabled={busy} onClick={() => updateRequest(booking.id, selectedProviderId, "Declined")}>Decline</button><button className="accept-button" disabled={busy} onClick={() => updateRequest(booking.id, selectedProviderId, "Accepted")}>Accept request <ChevronRight size={15}/></button></div> : <div className={`request-response ${request.status.toLowerCase()}`}><BadgeCheck size={15}/>{request.status === "Accepted" ? "Accepted — booking confirmed" : "Declined — request closed"}</div>}</article>)}
        </div>}
      </section>
      <Link href="/marketplace" className="portal-footer-link">Back to the marketplace <ArrowRight size={13}/></Link>
    </div>
  </main>
}
