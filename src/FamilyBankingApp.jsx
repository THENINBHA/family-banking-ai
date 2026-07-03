import { useState } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// ── MOCK DATA ──
const mockUsers = [
  { id: 1, name: "Rajesh Kumar", role: "Father", status: "Approved", access: "Full Access", initials: "RK", avatarColor: "bg-indigo-100 text-indigo-700" },
  { id: 2, name: "Priya Kumar", role: "Mother", status: "Approved", access: "Semi-Full", initials: "PK", avatarColor: "bg-emerald-100 text-emerald-700" },
  { id: 3, name: "Aryan Kumar", role: "Son", status: "Pending", access: "Limited", initials: "AK", avatarColor: "bg-amber-100 text-amber-700" },
  { id: 4, name: "Geetha", role: "Grandmother", status: "Approved", access: "Alert-Only", initials: "GP", avatarColor: "bg-purple-100 text-purple-700" },
];

const spendingData = [
  { name: "Mon", amount: 1200 }, { name: "Tue", amount: 900 },
  { name: "Wed", amount: 1800 }, { name: "Thu", amount: 700 },
  { name: "Fri", amount: 1500 }, { name: "Sat", amount: 2100 }, { name: "Sun", amount: 600 },
];

const savingsData = [
  { month: "Jan", saved: 8000 }, { month: "Feb", saved: 12000 },
  { month: "Mar", saved: 10000 }, { month: "Apr", saved: 15000 },
  { month: "May", saved: 18000 }, { month: "Jun", saved: 22000 },
];

const pieData = [
  { name: "Food", value: 35 }, { name: "Transport", value: 20 },
  { name: "Shopping", value: 25 }, { name: "Bills", value: 20 },
];
const PIE_COLORS = ["#6366F1", "#10B981", "#F59E0B", "#3B82F6"];

const goals = [
  { name: "Goa Trip", target: 50000, saved: 34000, date: "Aug 2026", color: "bg-indigo-500" },
  { name: "Education Fund", target: 200000, saved: 60000, date: "Dec 2027", color: "bg-emerald-500" },
  { name: "Emergency Fund", target: 100000, saved: 45000, date: "Mar 2027", color: "bg-amber-500" },
];

const aiInsights = [
  { icon: "⚠️", text: "Geetha's transaction flagged (92% fraud risk)", action: "Freeze Account", color: "text-red-600" },
  { icon: "💸", text: "Aryan spent 80% of allowance this week", action: "Set Limit", color: "text-amber-600" },
  { icon: "💡", text: "Reduce dining to reach Goa goal 2 months early", action: "Save More", color: "text-emerald-600" },
];

const accessPermissions = {
  Father: { transactions: true, goals: true, alerts: true, insights: true, merchantNames: true, emergency: true },
  Mother: { transactions: true, goals: true, alerts: true, insights: false, merchantNames: true, emergency: true },
  Son: { transactions: false, goals: false, alerts: false, insights: false, merchantNames: false, emergency: true },
  Grandmother: { transactions: false, goals: false, alerts: true, insights: false, merchantNames: false, emergency: true },
};

const navLinks = ["Dashboard", "Goals", "Allowance", "Insights", "Alerts", "Manage Users", "Access Control", "Settings"];

// ── COMPONENTS ──

function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ email: "", mobile: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
  const strengthLabel = ["", "Weak", "Medium", "Strong"];
  const strengthColor = ["", "bg-red-400", "bg-amber-400", "bg-emerald-400"];

  const validate = () => {
    const e = {};
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Must be 10 digits";
    if (form.password.length < 6) e.password = "Min 6 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => { if (validate()) onLogin(); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-800 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span className="text-xl font-bold text-gray-900">FamilyBank AI</span>
          </div>
          <p className="text-sm text-gray-500">Secure Family Banking Platform</p>
        </div>
        <div className="space-y-4">
          <div>
            <input placeholder="Email Address" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <input placeholder="Registered Mobile Number" value={form.mobile} onChange={e => setForm({...form, mobile: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
            {errors.mobile && <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>}
          </div>
          <div>
            <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
            {form.password && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-100 rounded-full"><div className={`h-1.5 rounded-full ${strengthColor[strength]}`} style={{width: `${strength * 33}%`}}></div></div>
                <span className="text-xs text-gray-500">{strengthLabel[strength]}</span>
              </div>
            )}
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>
          <div>
            <input type="password" placeholder="Confirm Password" value={form.confirm} onChange={e => setForm({...form, confirm: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
            {errors.confirm && <p className="text-xs text-red-500 mt-1">{errors.confirm}</p>}
          </div>
          <button onClick={handleSubmit} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors">
            Continue →
          </button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">🔒 256-bit encrypted · RBI compliant</p>
      </div>
    </div>
  );
}

function OTPModal({ onVerify, onClose }) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const verify = () => { if (otp === "123456") { onVerify(); } else { setError("Invalid OTP. Try 123456"); } };
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-2xl">
        <h2 className="text-lg font-bold text-gray-900 mb-1">OTP Verification</h2>
        <p className="text-sm text-gray-500 mb-6">Enter the 6-digit OTP sent to your mobile</p>
        <input maxLength={6} placeholder="Enter OTP" value={otp} onChange={e => { setOtp(e.target.value); setError(""); }}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-center text-xl tracking-widest font-bold focus:outline-none focus:border-indigo-400 mb-3" />
        {error && <p className="text-xs text-red-500 mb-3 text-center">{error}</p>}
        <button onClick={verify} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-sm mb-3 transition-colors">Verify OTP</button>
        <button onClick={() => setResent(true)} className="w-full text-indigo-600 text-sm">{resent ? "✅ OTP Resent!" : "Resend OTP"}</button>
        <p className="text-center text-xs text-gray-400 mt-3">Hint: use 123456</p>
      </div>
    </div>
  );
}

function RoleSelection({ onSelect }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-800 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <span className="text-white text-2xl font-bold">Choose Your Role</span>
          <p className="text-indigo-200 text-sm mt-2">How would you like to join FamilyBank AI?</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <button onClick={() => onSelect("primary")} className="bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm rounded-2xl p-8 text-left transition-all hover:scale-105">
            <div className="text-4xl mb-4">👑</div>
            <h3 className="text-white text-lg font-bold mb-2">Primary User</h3>
            <p className="text-indigo-200 text-sm">Create a family group and manage all members, access controls, and AI insights.</p>
          </button>
          <button onClick={() => onSelect("secondary")} className="bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm rounded-2xl p-8 text-left transition-all hover:scale-105">
            <div className="text-4xl mb-4">👨‍👩‍👧</div>
            <h3 className="text-white text-lg font-bold mb-2">Secondary User</h3>
            <p className="text-indigo-200 text-sm">Join an existing family group using your Family ID shared by the primary user.</p>
          </button>
        </div>
      </div>
    </div>
  );
}

function PrimaryRegistration({ onComplete }) {
  const [form, setForm] = useState({ name: "", role: "Father", account: "", cif: "", address: "", occupation: "", income: "" });
  const [familyId, setFamilyId] = useState("");
  const [copied, setCopied] = useState(false);
  const generate = () => { setFamilyId("FAM-" + Math.floor(10000 + Math.random() * 90000)); };
  const copy = () => { navigator.clipboard.writeText(familyId); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-800 flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Primary User Registration</h2>
        <p className="text-sm text-gray-500 mb-6">Set up your family banking account</p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="col-span-2 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
          <select value={form.role} onChange={e => setForm({...form, role: e.target.value})} className="col-span-2 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400">
            <option>Father</option><option>Mother</option><option>Guardian</option>
          </select>
          <input placeholder="Account Number" value={form.account} onChange={e => setForm({...form, account: e.target.value})} className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
          <input placeholder="Customer ID / CIF" value={form.cif} onChange={e => setForm({...form, cif: e.target.value})} className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
          <input placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="col-span-2 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
          <input placeholder="Occupation" value={form.occupation} onChange={e => setForm({...form, occupation: e.target.value})} className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
          <input placeholder="Monthly Income (₹)" value={form.income} onChange={e => setForm({...form, income: e.target.value})} className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
        </div>
        {!familyId ? (
          <button onClick={generate} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors">Generate Family ID</button>
        ) : (
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-4 text-center">
            <p className="text-sm text-indigo-600 mb-1">Your Family ID</p>
            <p className="text-2xl font-bold text-indigo-800 mb-2">{familyId}</p>
            <button onClick={copy} className="text-xs bg-indigo-600 text-white px-4 py-1.5 rounded-lg">{copied ? "✅ Copied!" : "Copy ID"}</button>
          </div>
        )}
        {familyId && (
          <button onClick={onComplete} className="w-full mt-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors">Go to Dashboard →</button>
        )}
      </div>
    </div>
  );
}

function SecondaryRegistration({ onComplete }) {
  const [form, setForm] = useState({ name: "", role: "Mother", familyId: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const join = () => {
    if (form.familyId === "FAM-87452" || form.familyId.startsWith("FAM-")) { setSent(true); setTimeout(onComplete, 2000); }
    else { setError("Invalid Family ID"); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-800 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Join Family Group</h2>
        <p className="text-sm text-gray-500 mb-6">Enter your Family ID to join</p>
        <div className="space-y-4">
          <input placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
          <select value={form.role} onChange={e => setForm({...form, role: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400">
            <option>Mother</option><option>Son</option><option>Daughter</option><option>Grandparent</option>
          </select>
          <input placeholder="Family ID (e.g. FAM-87452)" value={form.familyId} onChange={e => { setForm({...form, familyId: e.target.value}); setError(""); }} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-400" />
          {error && <p className="text-xs text-red-500">{error}</p>}
          {sent ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
              <p className="text-sm font-semibold text-emerald-700">✅ Join Request Sent to Admin!</p>
              <p className="text-xs text-emerald-600 mt-1">Redirecting to your dashboard...</p>
            </div>
          ) : (
            <button onClick={join} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors">Join Family Group</button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── DASHBOARD SHELLS ──

function ChildDashboard({ onLogout }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-4 sm:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span><span className="text-base font-bold text-gray-900">FamilyBank AI</span></div>
          <button onClick={onLogout} className="text-xs text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg">Logout</button>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Hey Aryan! 👋</h1>
        <p className="text-sm text-gray-500 mb-6">Here's your pocket money overview</p>
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[["Allowance", "₹2,000", "bg-indigo-50 border-indigo-100"], ["Spent", "₹1,300", "bg-red-50 border-red-100"], ["Saved", "₹700", "bg-emerald-50 border-emerald-100"]].map(([label, val, cls]) => (
            <div key={label} className={`border rounded-xl p-4 text-center ${cls}`}>
              <p className="text-xs text-gray-500 mb-1">{label}</p>
              <p className="text-lg font-bold text-gray-900">{val}</p>
            </div>
          ))}
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">Spending Progress</p>
          <div className="w-full bg-gray-100 rounded-full h-3 mb-1"><div className="h-3 rounded-full bg-amber-400" style={{width: "65%"}}></div></div>
          <p className="text-xs text-gray-500">65% of allowance used</p>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-4">
          <p className="text-sm font-semibold text-indigo-800 mb-1">🤖 AI Tip</p>
          <p className="text-sm text-indigo-700">"You spent 70% of your allowance. Try saving 20% this week to earn a Saver Badge!"</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex justify-between items-center mb-3"><p className="text-sm font-semibold text-gray-700">Financial Score</p><p className="text-lg font-bold text-indigo-600">78/100</p></div>
          <div className="w-full bg-gray-100 rounded-full h-3"><div className="h-3 rounded-full bg-indigo-500" style={{width: "78%"}}></div></div>
          <div className="mt-4 flex gap-2 flex-wrap">
            {["🏅 First Saver", "⭐ Week Streak", "💰 Budget Pro"].map(b => (
              <span key={b} className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-medium">{b}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SeniorDashboard({ onLogout }) {
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span><span className="text-xl font-bold text-gray-900">FamilyBank AI</span></div>
          <button onClick={onLogout} className="text-sm text-gray-500 border border-gray-200 px-4 py-2 rounded-lg">Logout</button>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Good Morning, Geetha!</h1>
        <p className="text-base text-gray-500 mb-8">Your banking summary for today</p>
        <div className="bg-white border-2 border-indigo-100 rounded-2xl p-6 mb-5 text-center">
          <p className="text-lg text-gray-500 mb-2">Current Balance</p>
          <p className="text-5xl font-bold text-indigo-700">₹40,000</p>
        </div>
        <div className="space-y-4">
          {[
            { icon: "✅", text: "Pension of ₹12,500 credited yesterday", color: "bg-emerald-50 border-emerald-200 text-emerald-800" },
            { icon: "📅", text: "FD of ₹80,000 matures in 2 days", color: "bg-amber-50 border-amber-200 text-amber-800" },
            { icon: "⚠️", text: "Suspicious transaction detected last night", color: "bg-red-50 border-red-200 text-red-800" },
            { icon: "💡", text: "Electricity bill ₹1,200 due in 3 days", color: "bg-blue-50 border-blue-200 text-blue-800" },
          ].map((a) => (
            <div key={a.text} className={`border rounded-xl p-4 text-base font-medium ${a.color}`}>
              {a.icon} {a.text}
            </div>
          ))}
        </div>
        <button className="mt-6 w-full bg-indigo-600 text-white text-lg font-semibold py-4 rounded-xl flex items-center justify-center gap-2">
          🎙️ Voice Assistant
        </button>
      </div>
    </div>
  );
}

// ── MAIN ADMIN DASHBOARD ──
function AdminDashboard({ role, onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [users, setUsers] = useState(mockUsers);
  const [permissions, setPermissions] = useState(accessPermissions);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(true);

  const approveUser = (id) => setUsers(u => u.map(x => x.id === id ? {...x, status: "Approved"} : x));
  const removeUser = (id) => setUsers(u => u.filter(x => x.id !== id));
  const togglePerm = (role, key) => setPermissions(p => ({ ...p, [role]: { ...p[role], [key]: !p[role][key] } }));

  const sidebarLinks = [
    { label: "Dashboard", icon: "📊" }, { label: "Goals", icon: "🎯" },
    { label: "Allowance", icon: "💰" }, { label: "Insights", icon: "📈" },
    { label: "Alerts", icon: "🔔" }, { label: "Manage Users", icon: "👥" },
    { label: "Access Control", icon: "🔐" }, { label: "Settings", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-56 bg-indigo-900 flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}>
        <div className="p-5 border-b border-indigo-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <span className="text-white font-bold text-sm">FamilyBank AI</span>
          </div>
          <p className="text-indigo-300 text-xs mt-1">Team KCT · GFF 2026</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {sidebarLinks.map(({ label, icon }) => (
            <button key={label} onClick={() => { setActivePage(label); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${activePage === label ? "bg-white/20 text-white font-medium" : "text-indigo-300 hover:text-white hover:bg-white/10"}`}>
              <span>{icon}</span>{label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-indigo-800">
          <button onClick={onLogout} className="w-full text-xs text-indigo-300 hover:text-white py-2">← Logout</button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}></div>}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-gray-500 text-xl" onClick={() => setSidebarOpen(true)}>☰</button>
            <h1 className="text-base font-semibold text-gray-900">{activePage}</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full font-medium">{role}</span>
            <button onClick={() => setAiOpen(!aiOpen)} className="text-xs bg-purple-50 text-purple-600 px-3 py-1 rounded-full font-medium">🤖 AI Agent</button>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">

            {/* DASHBOARD PAGE */}
            {activePage === "Dashboard" && (
              <div className="space-y-6">
                <div className="flex gap-2 bg-gray-100 p-1 rounded-xl w-fit mb-2">
                  {["dashboard", "ai"].map(t => (
                    <button key={t} onClick={() => setActiveTab(t)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === t ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500"}`}>
                      {t === "dashboard" ? "📊 Overview" : "🤖 AI Agent"}
                    </button>
                  ))}
                </div>

                {activeTab === "dashboard" && (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[["Total Balance", "₹2,84,500", "↑ +3.2%", "text-emerald-600"],
                        ["Monthly Spend", "₹42,000", "↑ +8%", "text-red-500"],
                        ["Savings Growth", "₹22,000", "↑ +12%", "text-emerald-600"],
                        ["AI Alerts", "2", "⚠ Active", "text-amber-500"]].map(([label, val, change, cls]) => (
                        <div key={label} className="bg-white border border-gray-200 rounded-xl p-4">
                          <p className="text-xs text-gray-400 mb-1">{label}</p>
                          <p className="text-2xl font-bold text-gray-900">{val}</p>
                          <p className={`text-xs mt-1 ${cls}`}>{change}</p>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      <div className="bg-white border border-gray-200 rounded-xl p-5">
                        <p className="text-sm font-semibold text-gray-800 mb-4">Weekly Spending</p>
                        <ResponsiveContainer width="100%" height={180}>
                          <BarChart data={spendingData}><XAxis dataKey="name" tick={{fontSize:11}} /><YAxis tick={{fontSize:11}} /><Tooltip /><Bar dataKey="amount" fill="#6366F1" radius={[4,4,0,0]} /></BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="bg-white border border-gray-200 rounded-xl p-5">
                        <p className="text-sm font-semibold text-gray-800 mb-4">Savings Trend</p>
                        <ResponsiveContainer width="100%" height={180}>
                          <LineChart data={savingsData}><XAxis dataKey="month" tick={{fontSize:11}} /><YAxis tick={{fontSize:11}} /><Tooltip /><Line type="monotone" dataKey="saved" stroke="#10B981" strokeWidth={2} dot={false} /></LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl p-5">
                      <p className="text-sm font-semibold text-gray-800 mb-4">Spending by Category</p>
                      <div className="flex flex-col sm:flex-row items-center gap-6">
                        <ResponsiveContainer width={180} height={180}>
                          <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                            {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                          </Pie></PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-2">
                          {pieData.map((d, i) => (
                            <div key={d.name} className="flex items-center gap-2">
                              <span className="w-3 h-3 rounded-full" style={{background: PIE_COLORS[i]}}></span>
                              <span className="text-sm text-gray-600">{d.name}</span>
                              <span className="text-sm font-semibold text-gray-900 ml-auto pl-4">{d.value}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === "ai" && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">🤖</span>
                      <div>
                        <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">AI Decision Engine</p>
                        <h2 className="text-xl font-semibold text-gray-900">AI Agent Panel</h2>
                      </div>
                      <span className="ml-auto text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium animate-pulse">● 2 Active Alerts</span>
                    </div>
                    {[{
                      initials:"GP", name:"Geetha (Grandma)", role:"Elder", risk:91, avatarColor:"bg-purple-100 text-purple-700",
                      detected:"3 transactions above ₹5,000 within 2 hours from unknown merchant",
                      why:"Unusual timing (2:00 AM), new merchant, location mismatch",
                      rec:"Verify with account holder. Temporarily freeze card if unconfirmed.",
                      actions:["Freeze Card","Send OTP Alert","Notify Family"], riskColor:"text-red-600", riskBg:"bg-red-50 border-red-200"
                    },{
                      initials:"AK", name:"Aryan Kumar", role:"Child · Age 15", risk:62, avatarColor:"bg-amber-100 text-amber-700",
                      detected:"Allowance spent 100% within 6 hours of transfer",
                      why:"Spending velocity 4x higher than last month average",
                      rec:"Trigger spending summary. Suggest savings reminder to parent.",
                      actions:["Notify Parent","Set Spending Limit","Show Insights"], riskColor:"text-amber-600", riskBg:"bg-amber-50 border-amber-200"
                    }].map((c) => (
                      <div key={c.name} className={`border rounded-2xl p-5 ${c.riskBg}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${c.avatarColor}`}>{c.initials}</div>
                            <div><p className="text-sm font-semibold text-gray-900">{c.name}</p><p className="text-xs text-gray-500">{c.role}</p></div>
                          </div>
                          <div className="text-right"><p className="text-xs text-gray-400">Risk Score</p><p className={`text-3xl font-bold ${c.riskColor}`}>{c.risk}%</p></div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                          <div className={`h-2 rounded-full ${c.risk > 80 ? "bg-red-500" : "bg-amber-400"}`} style={{width:`${c.risk}%`}}></div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                          {[["🔍 What AI Detected", c.detected],["🧠 Why Flagged", c.why],["💡 Recommendation", c.rec]].map(([title, text]) => (
                            <div key={title} className="bg-white rounded-xl p-3 border border-gray-100">
                              <p className="text-xs font-semibold text-gray-400 uppercase mb-1">{title}</p>
                              <p className="text-xs text-gray-700">{text}</p>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {c.actions.map(a => <button key={a} className="px-3 py-1.5 text-xs font-medium border border-gray-200 bg-white rounded-lg hover:border-indigo-400 hover:text-indigo-600 transition-colors">{a}</button>)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* GOALS PAGE */}
            {activePage === "Goals" && (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 mb-4">Track your family's shared financial milestones.</p>
                {goals.map(g => {
                  const pct = Math.round((g.saved / g.target) * 100);
                  return (
                    <div key={g.name} className="bg-white border border-gray-200 rounded-xl p-5">
                      <div className="flex justify-between mb-2">
                        <p className="text-sm font-semibold text-gray-900">{g.name}</p>
                        <p className="text-xs text-gray-400">Est. {g.date}</p>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mb-2">
                        <span>₹{g.saved.toLocaleString()} saved</span>
                        <span>Target: ₹{g.target.toLocaleString()}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2.5">
                        <div className={`h-2.5 rounded-full ${g.color}`} style={{width:`${pct}%`}}></div>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{pct}% complete</p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ALERTS PAGE */}
            {activePage === "Alerts" && (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 mb-4">AI-monitored alerts for your family account.</p>
                <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                  <p className="text-sm font-bold text-red-800 mb-1">⚠ Critical — Grandmother's Account</p>
                  <p className="text-sm text-red-700">Transferred ₹50,000 to unknown account at 1:12 AM.</p>
                  <p className="text-sm font-semibold text-red-600 mt-2">Risk Score: 92%</p>
                  <div className="flex gap-2 mt-3">
                    <button className="text-xs bg-red-600 text-white px-4 py-2 rounded-lg">Freeze Account</button>
                    <button className="text-xs border border-red-300 text-red-700 px-4 py-2 rounded-lg">Verify</button>
                  </div>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                  <p className="text-sm font-bold text-amber-800 mb-1">⚠ Medium — Aryan's Spending</p>
                  <p className="text-sm text-amber-700">Spent 80% of monthly allowance in 3 days.</p>
                  <p className="text-sm font-semibold text-amber-600 mt-2">Risk Score: 62%</p>
                  <div className="flex gap-2 mt-3">
                    <button className="text-xs bg-amber-600 text-white px-4 py-2 rounded-lg">Set Limit</button>
                    <button className="text-xs border border-amber-300 text-amber-700 px-4 py-2 rounded-lg">Notify</button>
                  </div>
                </div>
              </div>
            )}

            {/* MANAGE USERS PAGE */}
            {activePage === "Manage Users" && (
              <div>
                <p className="text-sm text-gray-500 mb-4">Manage all family members in your group.</p>
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>{["Name","Role","Status","Access","Actions"].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500">{h}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {users.map(u => (
                        <tr key={u.id}>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${u.avatarColor}`}>{u.initials}</div>
                              <span className="font-medium text-gray-900">{u.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-500">{u.role}</td>
                          <td className="px-4 py-3">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${u.status === "Approved" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{u.status}</span>
                          </td>
                          <td className="px-4 py-3 text-gray-500 text-xs">{u.access}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              {u.status === "Pending" && <button onClick={() => approveUser(u.id)} className="text-xs bg-emerald-600 text-white px-2 py-1 rounded">Approve</button>}
                              <button onClick={() => removeUser(u.id)} className="text-xs bg-red-50 text-red-600 border border-red-200 px-2 py-1 rounded">Remove</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ACCESS CONTROL PAGE */}
            {activePage === "Access Control" && (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 mb-4">Control what each family member can see and do.</p>
                {Object.entries(permissions).map(([role, perms]) => (
                  <div key={role} className="bg-white border border-gray-200 rounded-xl p-5">
                    <p className="text-sm font-bold text-gray-900 mb-3">{role}</p>
                    <div className="space-y-2">
                      {[
                        ["transactions", "View all transactions"],
                        ["goals", "View family goals"],
                        ["alerts", "Enable fraud alerts"],
                        ["insights", "View AI insights"],
                        ["merchantNames", "Show merchant names"],
                        ["emergency", "Enable emergency notifications"],
                      ].map(([key, label]) => (
                        <div key={key} className="flex items-center justify-between py-1.5 border-b border-gray-50">
                          <span className="text-sm text-gray-600">{label}</span>
                          <button onClick={() => togglePerm(role, key)}
                            className={`w-10 h-5 rounded-full transition-colors relative ${perms[key] ? "bg-indigo-600" : "bg-gray-200"}`}>
                            <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${perms[key] ? "left-5" : "left-0.5"}`}></span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ALLOWANCE PAGE */}
            {activePage === "Allowance" && (
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <p className="text-sm text-gray-500 mb-4">Manage pocket money for family members.</p>
                <div className="space-y-3">
                  {[["Aryan Kumar", "Son", "₹2,000", "65%"], ["Daughter (Sneha)", "Daughter", "₹1,500", "40%"]].map(([name, role, amount, pct]) => (
                    <div key={name} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex justify-between mb-2"><p className="text-sm font-semibold text-gray-900">{name} · {role}</p><p className="text-sm font-bold text-indigo-600">{amount}/mo</p></div>
                      <div className="w-full bg-gray-100 rounded-full h-2"><div className="h-2 rounded-full bg-amber-400" style={{width:pct}}></div></div>
                      <p className="text-xs text-gray-400 mt-1">{pct} spent</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INSIGHTS PAGE */}
            {activePage === "Insights" && (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 mb-2">AI-driven spending insights for your family.</p>
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                  <p className="text-sm font-semibold text-gray-800 mb-4">6-Month Savings Trend</p>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={savingsData}><XAxis dataKey="month" tick={{fontSize:11}} /><YAxis tick={{fontSize:11}} /><Tooltip /><Line type="monotone" dataKey="saved" stroke="#6366F1" strokeWidth={2} dot={false} /></LineChart>
                  </ResponsiveContainer>
                </div>
                {aiInsights.map((i) => (
                  <div key={i.text} className="bg-white border border-gray-200 rounded-xl p-4 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="text-xl">{i.icon}</span>
                      <p className={`text-sm font-medium ${i.color}`}>{i.text}</p>
                    </div>
                    <button className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg whitespace-nowrap">{i.action}</button>
                  </div>
                ))}
              </div>
            )}

            {["Settings"].includes(activePage) && (
              <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-400 text-sm">⚙️ Settings coming soon</div>
            )}

          </main>

          {/* Floating AI Panel */}
          {aiOpen && (
            <aside className="hidden xl:flex w-64 flex-col bg-white border-l border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold text-gray-900">🤖 AI Assistant</p>
                <button onClick={() => setAiOpen(false)} className="text-gray-400 text-xs">✕</button>
              </div>
              <div className="space-y-3">
                {aiInsights.map((i) => (
                  <div key={i.text} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-600 mb-2">{i.icon} {i.text}</p>
                    <button className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg w-full">{i.action}</button>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-indigo-50 border border-indigo-100 rounded-xl p-3">
                <p className="text-xs font-semibold text-indigo-800 mb-1">AI Summary</p>
                <p className="text-xs text-indigo-700">2 alerts active. Family savings on track. Recommend reducing dining spend by ₹2,000/mo.</p>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

// ── APP ROOT ──
export default function App() {
  const [page, setPage] = useState("login");
  const [userRole, setUserRole] = useState("Father");

  const dashboardRole = userRole;

  if (page === "login") return <LoginPage onLogin={() => setPage("otp")} />;
  if (page === "otp") return <OTPModal onVerify={() => setPage("role")} onClose={() => setPage("login")} />;
  if (page === "role") return <RoleSelection onSelect={(r) => { if (r === "primary") setPage("primary-reg"); else setPage("secondary-reg"); }} />;
  if (page === "primary-reg") return <PrimaryRegistration onComplete={() => { setUserRole("Father"); setPage("dashboard"); }} />;
  if (page === "secondary-reg") return <SecondaryRegistration onComplete={() => { setUserRole("Son"); setPage("dashboard"); }} />;

  if (page === "dashboard") {
    if (userRole === "Son") return <ChildDashboard onLogout={() => setPage("login")} />;
    if (userRole === "Grandmother") return <SeniorDashboard onLogout={() => setPage("login")} />;
    return <AdminDashboard role={dashboardRole} onLogout={() => setPage("login")} />;
  }

  return null;
}
