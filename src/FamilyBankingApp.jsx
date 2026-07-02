import { useState } from "react";

const members = [
  { initials: "RK", name: "Rajesh Kumar", role: "Account Holder", balance: "₹1,42,000", badge: "Active", badgeColor: "bg-emerald-100 text-emerald-800", avatarColor: "bg-indigo-100 text-indigo-700" },
  { initials: "PK", name: "Priya Kumar", role: "Spouse", balance: "₹98,500", badge: "Active", badgeColor: "bg-emerald-100 text-emerald-800", avatarColor: "bg-emerald-100 text-emerald-700" },
  { initials: "AK", name: "Aryan Kumar", role: "Child · Age 15", balance: "₹4,000", badge: "Allowance", badgeColor: "bg-amber-100 text-amber-800", avatarColor: "bg-amber-100 text-amber-700" },
  { initials: "GP", name: "Geetha (Grandma)", role: "Elder · Monitored", balance: "₹40,000", badge: "AI Watch", badgeColor: "bg-purple-100 text-purple-800", avatarColor: "bg-purple-100 text-purple-700" },
];

const stats = [
  { label: "Total Family Balance", value: "₹2,84,500", change: "+3.2% this month", up: true },
  { label: "Monthly Savings Goal", value: "78%", change: "On track", up: true },
  { label: "Allowances Sent", value: "₹8,000", change: "This month", neutral: true },
  { label: "AI Alerts", value: "2", change: "Needs attention", up: false },
];

const features = [
  { icon: "🤖", title: "AI Onboarding Agent", desc: "KYC-aware setup that auto-recommends products for each family member.", bg: "bg-indigo-50", iconBg: "bg-indigo-100" },
  { icon: "💰", title: "Smart Allowances", desc: "Automated child allowance with AI spending coaching and limits.", bg: "bg-emerald-50", iconBg: "bg-emerald-100" },
  { icon: "🛡️", title: "Elder Monitoring", desc: "Detects unusual transactions and alerts family in real time.", bg: "bg-purple-50", iconBg: "bg-purple-100" },
  { icon: "🎯", title: "Shared Goals", desc: "Set family vacation or emergency fund goals — track together.", bg: "bg-amber-50", iconBg: "bg-amber-100" },
  { icon: "📊", title: "Spending Insights", desc: "AI-driven weekly reports with category breakdowns per member.", bg: "bg-rose-50", iconBg: "bg-rose-100" },
  { icon: "🔔", title: "Smart Alerts", desc: "Proactive nudges for unusual activity, overspending, or missed goals.", bg: "bg-sky-50", iconBg: "bg-sky-100" },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const barHeights = [55, 38, 70, 30, 50, 65, 20];

const goals = [
  { name: "Family Vacation", target: "₹50,000", progress: 68, color: "bg-indigo-500" },
  { name: "Emergency Fund", target: "₹1,00,000", progress: 45, color: "bg-emerald-500" },
  { name: "Aryan's Education", target: "₹2,00,000", progress: 30, color: "bg-amber-500" },
];

const navLinks = ["Dashboard", "Goals", "Allowance", "Insights", "Alerts"];

export default function FamilyBankingApp() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
            <span className="text-base font-semibold text-gray-900">FamilyBank AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => setActiveNav(link)}
                className={`text-sm transition-colors ${activeNav === link ? "text-indigo-600 font-medium" : "text-gray-500 hover:text-gray-800"}`}
              >
                {link}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1.5 text-xs text-gray-600">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Team KCT
            </div>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Get Started
            </button>
            <button className="md:hidden text-gray-500" onClick={() => setMenuOpen(!menuOpen)}>
              ☰
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 px-4 py-3 flex flex-col gap-3">
            {navLinks.map((link) => (
              <button key={link} onClick={() => { setActiveNav(link); setMenuOpen(false); }} className="text-sm text-gray-600 text-left hover:text-indigo-600">
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="bg-white border-b border-gray-100 py-16 px-4 text-center">
        <span className="inline-block bg-indigo-50 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-5 tracking-wide">
          SBI Agentic AI · Global Fintech Fest 2026
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight max-w-2xl mx-auto mb-4">
          Banking that works for your{" "}
          <span className="text-indigo-600">whole family</span>
        </h1>
        <p className="text-gray-500 text-base max-w-lg mx-auto mb-8 leading-relaxed">
          AI-powered dashboard for allowances, savings goals, elder monitoring, and shared family insights — all in one place.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl text-sm transition-colors shadow-md">
            View Live Demo →
          </button>
          <button className="bg-white border border-gray-200 hover:border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl text-sm transition-colors">
            Learn More
          </button>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <span>✅ AI-driven onboarding</span>
          <span>✅ Fraud detection</span>
          <span>✅ Multi-member banking</span>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">

        {/* Stats */}
        <section>
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-1">Family Overview</p>
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Your family at a glance</h2>
          <p className="text-sm text-gray-500 mb-5">Real-time spending, savings progress, and alerts across all members.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">{s.label}</p>
                <p className="text-2xl font-semibold text-gray-900">{s.value}</p>
                <p className={`text-xs mt-1 ${s.neutral ? "text-gray-400" : s.up ? "text-emerald-600" : "text-red-500"}`}>
                  {s.up ? "↑ " : s.neutral ? "" : "⚠ "}{s.change}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Dashboard: Members + Chart */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Members */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Family Members</h3>
              <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">4 active</span>
            </div>
            <div className="space-y-2">
              {members.map((m) => (
                <div key={m.name} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold ${m.avatarColor}`}>
                      {m.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{m.name}</p>
                      <p className="text-xs text-gray-400">{m.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{m.balance}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${m.badgeColor}`}>{m.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spending Chart */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Spending this week</h3>
              <span className="text-xs text-gray-400">Total: ₹12,400</span>
            </div>
            <div className="flex items-end gap-2 h-28 mt-2">
              {barHeights.map((h, i) => (
                <div key={days[i]} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-t-md ${i === 4 ? "bg-emerald-400" : "bg-indigo-400"}`}
                    style={{ height: `${h}px` }}
                  ></div>
                  <span className="text-xs text-gray-400">{days[i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-center">
              <div><p className="text-xs text-gray-400">Highest</p><p className="text-sm font-semibold text-gray-800">₹3,200</p></div>
              <div><p className="text-xs text-gray-400">Average</p><p className="text-sm font-semibold text-gray-800">₹1,771</p></div>
              <div><p className="text-xs text-gray-400">vs Last week</p><p className="text-sm font-semibold text-emerald-600">-8%</p></div>
            </div>
          </div>
        </section>

        {/* Savings Goals */}
        <section>
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-1">Savings Goals</p>
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Shared family goals</h2>
          <p className="text-sm text-gray-500 mb-5">Track your family's financial milestones together.</p>
          <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-5">
            {goals.map((g) => (
              <div key={g.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-gray-800">{g.name}</span>
                  <span className="text-gray-400">{g.progress}% of {g.target}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className={`h-2 rounded-full ${g.color}`} style={{ width: `${g.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section>
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-1">AI Features</p>
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Everything your family needs</h2>
          <p className="text-sm text-gray-500 mb-5">Powered by agentic AI — proactive, not reactive.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className={`${f.bg} border border-gray-100 rounded-xl p-5`}>
                <div className={`w-10 h-10 ${f.iconBg} rounded-lg flex items-center justify-center text-xl mb-3`}>
                  {f.icon}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AI Alert Banner */}
        <section>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-amber-900">⚠ AI Alert — Unusual Activity Detected</p>
              <p className="text-xs text-amber-700 mt-1">Geetha's account had 3 transactions above ₹5,000 in the last 2 hours. Review now.</p>
            </div>
            <button className="shrink-0 bg-amber-600 hover:bg-amber-700 text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors">
              Review Activity
            </button>
          </div>
        </section>

      </div>

      {/* CTA */}
      <section className="bg-indigo-600 py-16 px-4 text-center mt-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ready to present at GFF 2026?</h2>
        <p className="text-indigo-200 text-sm max-w-md mx-auto mb-8">
          FamilyBank AI — submitted by Team KCT for the SBI Agentic AI track.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button className="bg-white hover:bg-gray-100 text-indigo-700 font-semibold px-6 py-3 rounded-xl text-sm transition-colors">
            View Full Demo →
          </button>
          <button className="border border-white/40 hover:bg-white/10 text-white font-medium px-6 py-3 rounded-xl text-sm transition-colors">
            Download Deck
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-sm font-semibold text-gray-800">FamilyBank AI</span>
          </div>
          <p className="text-xs text-gray-400">SBI Agentic AI Track · Global Fintech Fest 2026 · Team KCT · Kumaraguru College of Technology</p>
        </div>
      </footer>

    </div>
  );
}
