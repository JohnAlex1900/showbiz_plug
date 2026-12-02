"use client"

import { useMemo, useState } from "react"
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts"
import {
  Activity, ArrowDownRight, ArrowUpRight, BadgeCheck, Bell, CalendarDays,
  Check, ChevronDown, CircleDollarSign, Clock3, Download, Filter, LayoutDashboard,
  MoreHorizontal, Search, ShieldAlert, Sparkles, Users, X,
} from "lucide-react"

const categoryData = [
  { category: "Tents & Audio", requests: 284, fill: "#e4b548" },
  { category: "MCs", requests: 218, fill: "#b98932" },
  { category: "PAs", requests: 176, fill: "#92702e" },
  { category: "Vans", requests: 142, fill: "#79602e" },
  { category: "DJs", requests: 126, fill: "#c89e42" },
  { category: "OBs", requests: 98, fill: "#a88238" },
  { category: "Chefs", requests: 74, fill: "#6f5a32" },
]

const trendData = [
  { month: "Jan", bookings: 82, revenue: 4.2 }, { month: "Feb", bookings: 96, revenue: 5.1 },
  { month: "Mar", bookings: 110, revenue: 5.8 }, { month: "Apr", bookings: 104, revenue: 5.4 },
  { month: "May", bookings: 136, revenue: 7.2 }, { month: "Jun", bookings: 148, revenue: 7.9 },
  { month: "Jul", bookings: 139, revenue: 7.4 }, { month: "Aug", bookings: 172, revenue: 9.1 },
  { month: "Sep", bookings: 188, revenue: 10.3 }, { month: "Oct", bookings: 205, revenue: 11.7 },
  { month: "Nov", bookings: 224, revenue: 12.9 }, { month: "Dec", bookings: 251, revenue: 14.6 },
]

type Account = { name: string; initials: string; type: "Client" | "Provider"; segment: string; bookings: number; score: number; status: "Active" | "Review" | "Paused"; color: string }
const initialAccounts: Account[] = [
  { name: "Nairobi Creative Co.", initials: "NC", type: "Client", segment: "Corporate · Nairobi", bookings: 18, score: 96, status: "Active", color: "#7c6541" },
  { name: "Wanjiku Muthoni", initials: "WM", type: "Client", segment: "Individual · Mombasa", bookings: 7, score: 92, status: "Active", color: "#66534a" },
  { name: "Savanna Sound & Stage", initials: "SS", type: "Provider", segment: "Audio · Nairobi", bookings: 34, score: 98, status: "Active", color: "#776d4e" },
  { name: "Eastline OB Rentals", initials: "EO", type: "Provider", segment: "Outside broadcast · Nairobi", bookings: 21, score: 74, status: "Review", color: "#4d625d" },
  { name: "The Copper Table", initials: "CT", type: "Provider", segment: "Catering · Kisumu", bookings: 16, score: 89, status: "Active", color: "#6a4e45" },
  { name: "Kevin Mwangi", initials: "KM", type: "Client", segment: "Individual · Nakuru", bookings: 3, score: 61, status: "Paused", color: "#55506b" },
]

const insights = [
  { label: "CAPACITY ALERT", title: "OB + DJ + tent bundles are surging on Nairobi weekends.", body: "Demand is 32% above the 4-week average. Onboard 4 additional OB units before the December peak.", tag: "Nairobi · Weekends", icon: Activity },
  { label: "CLIENT MOMENTUM", title: "Corporate bookings are converting 1.8× faster.", body: "Teams that bundle MCs with PA systems have the strongest repeat rate this month.", tag: "+18% conversion", icon: ArrowUpRight },
  { label: "QUALITY SIGNAL", title: "Two providers need a reliability check-in.", body: "Late response times are affecting match confidence. Review accounts flagged below 75 points.", tag: "2 accounts to review", icon: ShieldAlert },
]

const kpis = [
  { label: "Total active bookings", value: "1,284", change: "+12.8%", note: "vs. last month", icon: CalendarDays },
  { label: "Gross merchandise value", value: "KES 18.4M", change: "+8.2%", note: "vs. last month", icon: CircleDollarSign },
  { label: "Top requested category", value: "Tents & Audio", change: "284 requests", note: "22% of all demand", icon: Activity },
  { label: "AI match conversion", value: "68.4%", change: "+5.6 pts", note: "vs. last month", icon: Sparkles },
]

function StatCard({ item }: { item: typeof kpis[number] }) {
  const Icon = item.icon
  return <article className="analytics-stat"><div className="stat-top"><span>{item.label}</span><span className="stat-icon"><Icon size={16} /></span></div><div className="stat-bottom"><strong>{item.value}</strong><span className="stat-change"><ArrowUpRight size={13} />{item.change}</span></div><p>{item.note}</p></article>
}

export function AdminAnalyticsDashboard() {
  const [accounts, setAccounts] = useState(initialAccounts)
  const [filter, setFilter] = useState<"All users" | "Clients" | "Providers">("All users")
  const [query, setQuery] = useState("")
  const [notice, setNotice] = useState("")
  const visibleAccounts = useMemo(() => accounts.filter((account) => {
    const matchesType = filter === "All users" || (filter === "Clients" ? account.type === "Client" : account.type === "Provider")
    const searchText = `${account.name} ${account.segment} ${account.type}`.toLowerCase()
    return matchesType && searchText.includes(query.toLowerCase())
  }), [accounts, filter, query])

  function updateStatus(name: string) {
    setAccounts((current) => current.map((account) => account.name === name ? { ...account, status: account.status === "Active" ? "Paused" : "Active" } : account))
    setNotice(`${name} status updated`)
    window.setTimeout(() => setNotice(""), 2500)
  }

  return <main className="analytics-shell">
    <aside className="analytics-sidebar">
      <a className="analytics-brand" href="/" aria-label="Showbiz home"><span className="brand-monogram">S<span>.</span></span><span>THE SHOWBIZ<small>INTERNATIONAL</small></span></a>
      <div className="sidebar-label">MANAGEMENT</div>
      <a className="side-link" href="/marketplace"><LayoutDashboard size={16} /> Marketplace</a>
      <a className="side-link" href="/provider-portal"><Users size={16} /> Provider network</a>
      <a className="side-link active" href="/admin-analytics" aria-current="page"><Activity size={16} /> Analytics <span className="side-current" /></a>
      <div className="sidebar-footer"><div className="admin-avatar">SM</div><div><strong>Showbiz Management</strong><span>Administrator</span></div><MoreHorizontal size={17} /></div>
    </aside>

    <section className="analytics-main">
      <header className="analytics-topbar"><div className="topbar-crumb">Management <span>/</span> <b>Analytics overview</b></div><div className="topbar-actions"><span className="live-pill"><i /> Live data</span><button className="icon-button" aria-label="Notifications"><Bell size={17} /><i /></button><span className="topbar-date">Tue, Nov 26, 2026</span></div></header>
      <div className="analytics-content">
        <div className="page-heading"><div><div className="page-eyebrow"><span /> THE SHOWBIZ INTERNATIONAL</div><h1>Management <em>overview</em></h1><p>Live marketplace performance, demand signals, and network health.</p></div><button className="export-button" onClick={() => setNotice("Report export is being prepared") }><Download size={15} /> Export report</button></div>

        <div className="kpi-grid">{kpis.map((item) => <StatCard key={item.label} item={item} />)}</div>

        <div className="chart-grid">
          <section className="analytics-panel demand-panel"><div className="panel-heading"><div><span className="panel-kicker">MARKETPLACE PULSE</span><h2>Demand by service category</h2><p>Booking requests across the network · last 30 days</p></div><button className="period-button">Last 30 days <ChevronDown size={14} /></button></div><div className="demand-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={categoryData} margin={{ top: 16, right: 4, left: -18, bottom: 2 }}><CartesianGrid vertical={false} stroke="#292821" strokeDasharray="3 5" /><XAxis dataKey="category" tick={{ fill: "#969185", fontSize: 10 }} axisLine={false} tickLine={false} interval={0} /><YAxis tick={{ fill: "#77746b", fontSize: 10 }} axisLine={false} tickLine={false} /><Tooltip cursor={{ fill: "rgba(255,255,255,.035)" }} contentStyle={{ background: "#181815", border: "1px solid #39362d", borderRadius: 7, color: "#f4efe3", fontSize: 12 }} /><Bar dataKey="requests" name="Requests" radius={[4, 4, 0, 0]} fill="#c99b3b" /></BarChart></ResponsiveContainer></div><div className="chart-footnote"><span><i className="legend-square" /> Booking requests</span><span>1,118 total requests</span></div></section>

          <section className="analytics-panel trend-panel"><div className="panel-heading"><div><span className="panel-kicker">GROWTH & PERFORMANCE</span><h2>Booking & revenue trend</h2><p>Monthly marketplace activity · 2026</p></div><button className="period-button">2026 <ChevronDown size={14} /></button></div><div className="trend-summary"><span><i className="trend-dot bookings" />Bookings <b>1,284</b></span><span><i className="trend-dot revenue" />GMV <b>KES 18.4M</b></span></div><div className="trend-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trendData} margin={{ top: 10, right: 6, left: -16, bottom: 0 }}><defs><linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d3a43f" stopOpacity={0.25} /><stop offset="95%" stopColor="#d3a43f" stopOpacity={0.01} /></linearGradient><linearGradient id="sageArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7d8b72" stopOpacity={0.16} /><stop offset="95%" stopColor="#7d8b72" stopOpacity={0.01} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#292821" strokeDasharray="3 5" /><XAxis dataKey="month" tick={{ fill: "#969185", fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis yAxisId="left" tick={{ fill: "#77746b", fontSize: 9 }} axisLine={false} tickLine={false} /><YAxis yAxisId="right" orientation="right" tick={{ fill: "#77746b", fontSize: 9 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={{ background: "#181815", border: "1px solid #39362d", borderRadius: 7, color: "#f4efe3", fontSize: 12 }} /><Area yAxisId="left" type="monotone" dataKey="bookings" name="Bookings" stroke="#d4a53f" strokeWidth={2} fill="url(#goldArea)" /><Area yAxisId="right" type="monotone" dataKey="revenue" name="GMV (KES M)" stroke="#849078" strokeWidth={2} fill="url(#sageArea)" /></AreaChart></ResponsiveContainer></div></section>
        </div>

        <div className="insights-grid"><section className="insight-panel"><div className="section-heading"><div><div className="insight-title"><Sparkles size={16} /><span>AI USER & DEMAND INSIGHTS</span></div><h2>Signals worth acting on</h2></div><span className="insight-updated"><i /> Updated 4 min ago</span></div><div className="insight-cards">{insights.map((insight) => { const Icon = insight.icon; return <article className="insight-card" key={insight.label}><div className="insight-card-top"><span>{insight.label}</span><Icon size={15} /></div><h3>{insight.title}</h3><p>{insight.body}</p><span className="insight-tag">{insight.tag}</span></article> })}</div></section>
          <aside className="network-health"><div className="network-title"><span>NETWORK HEALTH</span><BadgeCheck size={17} /></div><div className="health-score"><strong>92<span>/100</span></strong><div><b>Excellent</b><small>Marketplace reliability</small></div></div><div className="health-bar"><i /></div><div className="health-meta"><span>Trusted providers</span><b>86%</b></div><div className="health-meta"><span>Response under 2 hrs</span><b>91%</b></div><button className="health-link" onClick={() => { setFilter("Providers"); document.getElementById("user-directory")?.scrollIntoView({ behavior: "smooth" }) }}>Review provider network <ArrowUpRight size={14} /></button></aside></div>

        <section className="users-panel" id="user-directory"><div className="users-heading"><div><span className="panel-kicker">MARKETPLACE RELATIONSHIPS</span><h2>User management</h2><p>Clients and providers with AI-powered reliability and engagement signals.</p></div><button className="filter-button"><Filter size={14} /> Filters <span>2</span></button></div><div className="table-toolbar"><div className="user-tabs" role="tablist" aria-label="Filter users">{(["All users", "Clients", "Providers"] as const).map((tab) => <button key={tab} role="tab" aria-selected={filter === tab} className={filter === tab ? "selected" : ""} onClick={() => setFilter(tab)}>{tab}<span>{tab === "All users" ? accounts.length : tab === "Clients" ? accounts.filter((a) => a.type === "Client").length : accounts.filter((a) => a.type === "Provider").length}</span></button>)}</div><label className="user-search"><Search size={14} /><input aria-label="Search users" placeholder="Search users..." value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
          <div className="table-scroll"><table className="user-table"><thead><tr><th>USER / ORGANIZATION</th><th>TYPE</th><th>BOOKINGS</th><th>AI RELIABILITY</th><th>STATUS</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{visibleAccounts.map((account) => <tr key={account.name}><td><div className="user-cell"><span className="user-avatar" style={{ background: account.color }}>{account.initials}</span><span><b>{account.name}</b><small>{account.segment}</small></span></div></td><td><span className={`type-pill ${account.type.toLowerCase()}`}>{account.type}</span></td><td><b className="booking-count">{account.bookings}</b><small className="booking-label"> completed</small></td><td><div className="score-cell"><div className="score-track"><i style={{ width: `${account.score}%` }} /></div><b className={account.score < 75 ? "score-low" : ""}>{account.score}</b></div></td><td><span className={`status-pill ${account.status.toLowerCase()}`}><i />{account.status}</span></td><td><button className="row-action" aria-label={`Toggle ${account.name} status`} title="Toggle account status" onClick={() => updateStatus(account.name)}>{account.status === "Active" ? <X size={14} /> : <Check size={14} />}</button></td></tr>)}</tbody></table>{visibleAccounts.length === 0 && <div className="table-empty">No matching users found.</div>}</div><div className="table-pagination"><span>Showing <b>{visibleAccounts.length}</b> of <b>{accounts.length}</b> accounts</span><div><button disabled aria-label="Previous page">‹</button><button className="page-active">1</button><button>2</button><button>3</button><button aria-label="Next page">›</button></div></div>
        </section>
        <footer className="analytics-footer"><span>THE SHOWBIZ INTERNATIONAL <i>·</i> MANAGEMENT ANALYTICS</span><span><Clock3 size={12} /> Last synced just now</span></footer>
      </div>
      {notice && <div className="analytics-toast" role="status">{notice} <button aria-label="Dismiss notification" onClick={() => setNotice("")}><X size={14} /></button></div>}
    </section>
  </main>
}
