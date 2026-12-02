"use client"

import { useState } from "react"
import { ArrowRight, Check, Copy, RefreshCw, X } from "lucide-react"
import { useEventPackage, type Booking } from "@/components/event-package-provider"
import { getBookingStatus } from "@/app/actions/marketplace"

const stages: Booking["status"][] = ["Pending Provider Confirmation", "Confirmed", "Event Live", "Completed"]

export function BookingCheckout({ onClose, providerIds }: { onClose: () => void; providerIds: string[] }) {
  const { createBooking } = useEventPackage()
  const [organization, setOrganization] = useState("")
  const [date, setDate] = useState("")
  const [venue, setVenue] = useState("")
  const [notes, setNotes] = useState("")
  const [created, setCreated] = useState<Booking | null>(null)
  const [copied, setCopied] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [checkingStatus, setCheckingStatus] = useState(false)
  const [trackingStatus, setTrackingStatus] = useState<Booking["status"]>("Pending Provider Confirmation")
  const [error, setError] = useState("")

  const refreshStatus = async () => {
    if (!created) return
    setCheckingStatus(true)
    setError("")
    try {
      const latest = await getBookingStatus(created.reference)
      if (latest) setTrackingStatus(latest.status)
    } catch {
      setError("We couldn't refresh the booking status. Please try again.")
    } finally {
      setCheckingStatus(false)
    }
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setError("")
    try {
      const booking = await createBooking({ organization: organization.trim(), date, venue: venue.trim(), notes: notes.trim(), providerIds })
      setCreated(booking)
      setTrackingStatus(booking.status)
    } catch {
      setError("We couldn't save your request. Please review the details and try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return <div className="overlay booking-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-heading">
      <div className="booking-modal-head"><div><span className="drawer-kicker">THE SHOWBIZ INTERNATIONAL</span><h2 id="booking-heading">{created ? "Request received." : <>Request your <em>booking.</em></>}</h2></div><button className="icon-close" onClick={onClose} aria-label="Close booking form"><X/></button></div>
      {!created ? <><p className="booking-intro">One request brings your selected event crew together. Providers will confirm availability and final pricing.</p><form className="booking-form" onSubmit={submit}>
        <label>CLIENT / ORGANIZATION NAME<input required maxLength={120} value={organization} onChange={(event) => setOrganization(event.target.value)} placeholder="e.g. Acme Kenya"/></label>
        <div className="booking-form-row"><label>EVENT DATE<input required type="date" min={new Date().toISOString().slice(0, 10)} value={date} onChange={(event) => setDate(event.target.value)}/></label><label>VENUE<input required maxLength={160} value={venue} onChange={(event) => setVenue(event.target.value)} placeholder="Venue and location"/></label></div>
        <label>NOTES FOR YOUR CREW <span className="optional-copy">OPTIONAL</span><textarea maxLength={1000} rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Share timing, event style, or anything providers should know"/></label>
        {error && <p className="booking-error" role="alert">{error}</p>}
        <button className="booking-submit" type="submit" disabled={submitting}>{submitting ? "Saving your request…" : "Submit consolidated request"} {!submitting && <ArrowRight size={16}/>}</button>
        <p className="booking-disclaimer">Submitting is a request only. No payment is taken at this stage.</p>
      </form></> : <div className="booking-confirmation"><div className="booking-success-icon"><Check size={21}/></div><p>Your request is now trackable. Keep this reference to check in with your event crew.</p><div className="booking-reference"><span>BOOKING REFERENCE</span><strong>{created.reference}</strong><button aria-label="Copy booking reference" onClick={() => { navigator.clipboard.writeText(created.reference); setCopied(true) }}><Copy size={14}/>{copied ? "Copied" : "Copy"}</button></div><p className="booking-current-status">CURRENT STATUS <strong>{trackingStatus}</strong></p><button type="button" className="booking-track-refresh" onClick={refreshStatus} disabled={checkingStatus}><RefreshCw size={13} className={checkingStatus ? "spinning" : ""}/>{checkingStatus ? "Checking status…" : "Refresh booking status"}</button>{error && <p className="booking-error" role="alert">{error}</p>}<ol className="booking-stages">{stages.map((stage, index) => { const currentStage = Math.max(0, stages.indexOf(trackingStatus)); return <li className={index === currentStage ? "current" : index < currentStage ? "complete" : ""} key={stage}><span className="stage-dot">{index <= currentStage ? <Check size={11}/> : index + 1}</span><span>{stage}</span>{index === currentStage && <small>CURRENT</small>}</li> })}</ol><button className="booking-submit" onClick={onClose}>Back to your package <ArrowRight size={16}/></button></div>}
    </section>
  </div>
}
