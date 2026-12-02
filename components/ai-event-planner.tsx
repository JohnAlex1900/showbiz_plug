"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Headphones,
  LoaderCircle,
  MapPin,
  Mic2,
  Plus,
  Sparkles,
  Star,
  Truck,
  Users,
  Video,
  Utensils,
  BriefcaseBusiness,
  WandSparkles,
} from "lucide-react";
import { useEventPackage } from "@/components/event-package-provider";
import { SiteHeader } from "@/components/site-header";
import { formatKes, providers, type Provider } from "@/lib/showbiz-data";
import {
  eventTypes,
  type EventRecommendation,
  type EventType,
} from "@/lib/event-recommendations";

const categories = [
  "Tents & Audio",
  "MCs",
  "PAs",
  "Vans",
  "DJs",
  "OBs",
  "Chefs",
] as const;
const icons = {
  "Tents & Audio": Headphones,
  MCs: Mic2,
  PAs: BriefcaseBusiness,
  Vans: Truck,
  DJs: WandSparkles,
  OBs: Video,
  Chefs: Utensils,
};
const imageUrl = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=500&q=80`;

export function AiEventPlanner() {
  const router = useRouter();
  const { addProviders } = useEventPackage();
  const [eventType, setEventType] = useState<EventType>("Corporate Gala");
  const [guestCount, setGuestCount] = useState(250);
  const [budget, setBudget] = useState("1200000");
  const [vibe, setVibe] = useState("");
  const [result, setResult] = useState<EventRecommendation | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getRecommendations(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventType,
          guestCount,
          budget: Number(budget),
          vibe,
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(
          data.error ||
            "We couldn’t build a package just now. Please try again.",
        );
      setResult(data as EventRecommendation);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "We couldn’t build a package just now. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  function loadBundle() {
    if (!result) return;
    const bundle = result.recommendations.flatMap((recommendation) => {
      const provider = providers.find(
        (entry) => entry.id === recommendation.providerId,
      );
      return provider
        ? [
            {
              ...provider,
              price: recommendation.estimatedCost,
              unit: "event estimate",
            },
          ]
        : [];
    });
    addProviders(bundle);
    router.push("/?cart=1");
  }

  const recommended =
    result?.recommendations
      .map((recommendation) => ({
        provider: providers.find(
          (provider) => provider.id === recommendation.providerId,
        ),
        recommendation,
      }))
      .filter(
        (
          entry,
        ): entry is {
          provider: Provider;
          recommendation: EventRecommendation["recommendations"][number];
        } => Boolean(entry.provider),
      ) || [];

  return (
    <main className="planner-page">
      <SiteHeader />
      <div className="planner-shell">
        <section className="planner-intro">
          <div className="planner-kicker">
            <span /> YOUR EVENT, DECODED
          </div>
          <h1>
            The right people.
            <br />
            <em>The right kind of magic.</em>
          </h1>
          <p>
            Share your plan. We&apos;ll match your event with a real local crew
            from our curated catalogue — and show you where the budget goes.
          </p>
          <div className="planner-trust">
            <BadgeCheck size={15} /> Real providers. KES estimates. Your call.
          </div>
        </section>
        <div className="planner-layout">
          <form className="planner-form" onSubmit={getRecommendations}>
            <div className="planner-form-head">
              <span>01 — TELL US THE BRIEF</span>
              <span>ABOUT 1 MIN</span>
            </div>
            <label className="planner-label">
              What are we bringing to life?<span>EVENT TYPE</span>
            </label>
            <div className="event-type-grid">
              {eventTypes.map((type, index) => (
                <button
                  type="button"
                  key={type}
                  className={`event-type-option ${eventType === type ? "selected" : ""}`}
                  onClick={() => setEventType(type)}
                  aria-pressed={eventType === type}
                >
                  <span className="event-type-number">0{index + 1}</span>
                  <b>{type}</b>
                  <span className="event-type-check">
                    {eventType === type && <Check size={13} />}
                  </span>
                </button>
              ))}
            </div>
            <div className="form-field">
              <div className="form-label-row">
                <label htmlFor="guest-count">Expected guest count</label>
                <span className="form-helper">GUESTS</span>
              </div>
              <div className="guest-count-display">
                <Users size={16} />
                <b>
                  {guestCount >= 2000 ? "2,000+" : guestCount.toLocaleString()}
                </b>
                <span>people</span>
              </div>
              <input
                id="guest-count"
                className="guest-range"
                style={
                  {
                    "--range-progress": `${((guestCount - 20) / 1980) * 100}%`,
                  } as React.CSSProperties
                }
                type="range"
                min="20"
                max="2000"
                step="10"
                value={guestCount}
                onChange={(event) => setGuestCount(Number(event.target.value))}
                aria-label="Expected guest count"
              />
              <div className="range-labels">
                <span>20 guests</span>
                <span>2,000+ guests</span>
              </div>
            </div>
            <div className="form-field">
              <div className="form-label-row">
                <label htmlFor="event-budget">Total event budget</label>
                <span className="form-helper">KES</span>
              </div>
              <div className="budget-input">
                <span>KES</span>
                <input
                  id="event-budget"
                  type="number"
                  min="1000"
                  max="100000000"
                  step="1000"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  required
                />
                <span className="budget-currency">KES</span>
              </div>
              <p className="form-hint">
                We&apos;ll prioritise the essentials and keep the estimate
                within your budget.
              </p>
            </div>
            <div className="form-field">
              <div className="form-label-row">
                <label htmlFor="event-vibe">What should it feel like?</label>
                <span className="form-helper">VIBE / REQUIREMENTS</span>
              </div>
              <textarea
                id="event-vibe"
                rows={3}
                maxLength={800}
                placeholder="e.g. High-energy youth concert with live streaming, or a formal executive dinner"
                value={vibe}
                onChange={(event) => setVibe(event.target.value)}
              />
              <div className="vibe-suggestions">
                <span>Try:</span>
                {[
                  "High-energy",
                  "Live streaming",
                  "Formal",
                  "VIP transport",
                ].map((suggestion) => (
                  <button
                    type="button"
                    key={suggestion}
                    onClick={() =>
                      setVibe((current) =>
                        current
                          ? `${current}, ${suggestion.toLowerCase()}`
                          : suggestion,
                      )
                    }
                  >
                    {suggestion}
                    <Plus size={11} />
                  </button>
                ))}
              </div>
            </div>
            {error && (
              <p className="planner-error" role="alert">
                {error}
              </p>
            )}
            <button
              className="recommend-submit"
              type="submit"
              disabled={loading || !budget}
            >
              {loading ? (
                <>
                  <LoaderCircle size={17} className="spin-icon" /> Finding your
                  best-fit crew...
                </>
              ) : (
                <>
                  <Sparkles size={17} /> Build my AI package{" "}
                  <ArrowRight size={15} />
                </>
              )}
            </button>
            <p className="planner-form-footnote">
              Recommendations are indicative estimates, not confirmed bookings.
            </p>
          </form>

          <section
            className={`recommendation-panel ${result ? "has-result" : ""}`}
            aria-live="polite"
          >
            {!result && !loading && (
              <div className="planner-empty">
                <div className="empty-orbit">
                  <Sparkles size={23} />
                </div>
                <span className="planner-kicker">MADE FOR YOUR MOMENT</span>
                <h2>
                  Your dream event
                  <br />
                  <em>starts with a plan.</em>
                </h2>
                <p>
                  Once you share the brief, your curated crew and a transparent
                  budget breakdown will land here.
                </p>
                <div className="empty-lineup">
                  <span>YOUR CREW COULD INCLUDE</span>
                  <div>
                    {categories.map((category) => {
                      const Icon = icons[category];
                      return (
                        <span key={category} title={category}>
                          <Icon size={15} />
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
            {loading && (
              <div className="planner-loading">
                <div className="loading-sparkle">
                  <Sparkles size={22} />
                </div>
                <span>PUTTING YOUR LINEUP TOGETHER</span>
                <div className="loading-bars">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <p>Matching your brief with our handpicked local providers.</p>
              </div>
            )}
            {result && (
              <div className="recommendation-results">
                <div className="result-overline">
                  <span>
                    <Sparkles size={13} /> YOUR CURATED PACKAGE
                  </span>
                  <span className="source-pill">
                    {result.source === "ai" ? "AI MATCHED" : "SMART MATCH"}
                  </span>
                </div>
                <h2>{result.title}</h2>
                <p className="result-summary">{result.summary}</p>
                <div className="budget-overview">
                  <div className="budget-overview-top">
                    <div>
                      <span>ESTIMATED PACKAGE</span>
                      <b>{formatKes(result.estimatedTotal)}</b>
                    </div>
                    <span className="budget-percent">
                      {result.budgetUsagePercent}% <small>of budget</small>
                    </span>
                  </div>
                  <div className="budget-meter">
                    <i
                      style={{
                        width: `${Math.min(result.budgetUsagePercent, 100)}%`,
                      }}
                    />
                  </div>
                  <div className="budget-boundaries">
                    <span>0</span>
                    <span>Budget {formatKes(result.budget)}</span>
                  </div>
                </div>
                {result.recommendations.length ? (
                  <>
                    <div className="allocation-heading">
                      <span>BUDGET BREAKDOWN</span>
                      <span>ESTIMATE BY CATEGORY</span>
                    </div>
                    <div className="allocation-list">
                      {categories.map((category) => {
                        const Icon = icons[category];
                        const matched = recommended.find(
                          (entry) => entry.provider.category === category,
                        );
                        return (
                          <div
                            className={`allocation-row ${matched ? "allocated" : "not-allocated"}`}
                            key={category}
                          >
                            <div className="allocation-category">
                              <Icon size={14} />
                              <span>{category}</span>
                            </div>
                            {matched ? (
                              <>
                                <div className="allocation-bar">
                                  <i
                                    style={{
                                      width: `${matched.recommendation.allocationPercent}%`,
                                    }}
                                  />
                                </div>
                                <span className="allocation-percent">
                                  {matched.recommendation.allocationPercent}%
                                </span>
                                <span className="allocation-cost">
                                  {formatKes(
                                    matched.recommendation.estimatedCost,
                                  )}
                                </span>
                              </>
                            ) : (
                              <>
                                <div className="allocation-bar">
                                  <i style={{ width: "0%" }} />
                                </div>
                                <span className="allocation-percent">—</span>
                                <span className="allocation-cost">
                                  Not included
                                </span>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className="recommended-list-head">
                      <span>YOUR LINEUP</span>
                      <span>
                        {recommended.length}{" "}
                        {recommended.length === 1 ? "PROVIDER" : "PROVIDERS"}
                      </span>
                    </div>
                    <div className="recommended-list">
                      {recommended.map(({ provider, recommendation }) => (
                        <RecommendationCard
                          key={provider.id}
                          provider={provider}
                          reason={recommendation.reason}
                        />
                      ))}
                    </div>
                    <button className="load-bundle-button" onClick={loadBundle}>
                      <BriefcaseBusiness size={16} /> Load entire AI bundle into
                      booking cart <ArrowRight size={15} />
                    </button>
                    <p className="bundle-note">
                      You can add or remove providers in your cart before
                      sending an enquiry.
                    </p>
                  </>
                ) : (
                  <div className="no-budget-match">
                    <p>
                      Raise your budget or adjust the brief to bring a provider
                      into the package.
                    </p>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
        <div className="planner-footer-note">
          <span>
            <BadgeCheck size={15} /> Vetted Kenyan providers
          </span>
          <span>
            <MapPin size={15} /> Built around your budget
          </span>
          <Link href="/marketplace">
            Explore the full directory <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </main>
  );
}

function RecommendationCard({
  provider,
  reason,
}: {
  provider: Provider;
  reason: string;
}) {
  return (
    <article className="recommendation-card">
      <div className="recommendation-photo">
        <Image src={imageUrl(provider.image)} alt="" width={64} height={64} />
      </div>
      <div className="recommendation-info">
        <div className="recommendation-provider-top">
          <span>{provider.category}</span>
          <span className="recommendation-rating">
            <Star size={11} fill="currentColor" />
            {provider.rating}
          </span>
        </div>
        <h3>{provider.name}</h3>
        <p>
          <MapPin size={11} />
          {provider.location}
          <BadgeCheck size={12} />
        </p>
        <div className="recommendation-tags">
          {provider.tags.slice(0, 2).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="match-reason">
          <span>WHY THIS MATCH</span>
          <p>{reason}</p>
        </div>
      </div>
    </article>
  );
}
