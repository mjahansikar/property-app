 import { useState } from "react";
 import {
   Building2, LayoutGrid, Users, Shield, UserCog, Home, Activity,
   Plus, Search, X, Check, ChevronRight, Calendar, CreditCard, Upload, ArrowLeft, Trash2, AlertTriangle, LogOut, ImagePlus, Pencil, Eye, EyeOff, Phone
 } from "lucide-react";
 
 // ============================================================
 //  SHARED HELPERS
 // ============================================================
 const CHQ_OPTIONS = [1, 2, 3, 4, 6, 8, 10, 12];
 const addMonths = (s, m) => { const d = new Date(s); d.setMonth(d.getMonth() + m); return d; };
 const fmt = (d) => d ? (typeof d === "string" ? new Date(d) : d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";
 const money = (n) => "AED " + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
 
 function buildSchedule(total, count, start) {
   if (!total || !count || !start) return [];
   const per = Math.round(Number(total) / count);
   const gap = 12 / count;
   const list = [];
   let alloc = 0;
   for (let i = 0; i < count; i++) {
     const amount = i === count - 1 ? Number(total) - alloc : per;
     alloc += per;
     list.push({ no: i + 1, amount, date: addMonths(start, Math.round(gap * i)), status: "Due" });
   }
   return list;
 }
 
 const STATUS = {
   Cleared: "bg-emerald-50 text-emerald-700 border-emerald-200",
   Due: "bg-amber-50 text-amber-700 border-amber-200",
   Bounced: "bg-red-50 text-red-700 border-red-200",
 };
 
 const COMPANY = { name: "Cooper Realty" };
 
 const TABS = [
   { id: "overview", label: "Overview", icon: LayoutGrid },
   { id: "tenants", label: "Tenants", icon: Users },
   { id: "roles", label: "Roles", icon: Shield },
   { id: "staff", label: "Staff", icon: UserCog },
   { id: "properties", label: "Properties", icon: Home },
   { id: "activity", label: "Log Activities", icon: Activity },
 ];
 
 // seed
 const seed = [
   {
     id: 1, name: "Ahmed Khalil", phone: "+971 50 123 4567", email: "ahmed@mail.com",
     zone: "Dubai Marina", building: "Marina Tower", unit: "1204", totalRent: 102000, chqCount: 4,
     deposit: 8500, depositMode: "Cheque", start: "2025-01-01", end: "2026-01-01",
     schedule: buildSchedule(102000, 4, "2025-01-01"),
   },
   {
     id: 2, name: "Lina Haddad", phone: "+971 52 444 1122", email: "lina@mail.com",
     zone: "Dubai Marina", building: "Marina Tower", unit: "0902", totalRent: 78000, chqCount: 6,
     deposit: 6500, depositMode: "Cash", start: "2025-03-01", end: "2026-03-01",
     schedule: buildSchedule(78000, 6, "2025-03-01"),
   },
   {
     id: 3, name: "Sara Mansour", phone: "+971 55 909 3344", email: "sara@mail.com",
     zone: "Downtown", building: "Downtown Loft", unit: "07", totalRent: 144000, chqCount: 12,
     deposit: 12000, depositMode: "Cheque", start: "2025-02-01", end: "2026-02-01",
     schedule: buildSchedule(144000, 12, "2025-02-01"),
   },
 ];
 seed[0].schedule[0].status = "Cleared";
 seed[1].schedule[0].status = "Cleared";
 seed[1].schedule[1].status = "Bounced";
 seed[2].schedule[0].status = "Cleared";
 
 // properties seed: zones -> buildings -> units
 const seedZones = [
   {
     id: "z1", name: "Dubai Marina",
     buildings: [
       {
         id: "b1", name: "Marina Tower", type: "Apartments",
         units: [
           { id: "u1", no: "1204", beds: "2 BR", status: "Occupied", tenant: "Ahmed Khalil" },
           { id: "u2", no: "0902", beds: "1 BR", status: "Occupied", tenant: "Lina Haddad" },
           { id: "u3", no: "1501", beds: "2 BR", status: "Vacant", tenant: null },
         ],
       },
       {
         id: "b2", name: "Bay Central", type: "Apartments",
         units: [
           { id: "u4", no: "305", beds: "Studio", status: "Vacant", tenant: null },
         ],
       },
     ],
   },
   {
     id: "z2", name: "Downtown",
     buildings: [
       {
         id: "b3", name: "Downtown Loft", type: "Residential",
         units: [
           { id: "u5", no: "07", beds: "1 BR", status: "Occupied", tenant: "Sara Mansour" },
         ],
       },
     ],
   },
 ];
 
 const UNIT_STATUS = {
   Occupied: "bg-emerald-50 text-emerald-700 border-emerald-200",
   Vacant: "bg-slate-100 text-slate-500 border-slate-200",
   Maintenance: "bg-amber-50 text-amber-700 border-amber-200",
 };
 
 // role hierarchy, senior -> junior. Admin is the top operational authority.
 const ROLE_HIERARCHY = ["Admin", "Manager", "Agent", "Supervisor", "Watchman", "Cleaner", "Technician"];
 const CREATABLE_ROLES = ["Manager", "Agent", "Supervisor", "Watchman", "Cleaner", "Technician"];
 
 // fixed locked roles + admin-created roles
 const seedRoles = [
   { id: "r-owner", name: "Owner", locked: true, viewOnly: true, reportsTo: null, desc: "Full visibility, view-only. Cannot make changes." },
   { id: "r-admin", name: "Admin", locked: true, viewOnly: false, reportsTo: "Owner", desc: "Full control of the workspace." },
   { id: "r1", name: "Manager", locked: false, viewOnly: false, reportsTo: "Admin", desc: "Oversees agents and daily operations." },
   { id: "r2", name: "Technician", locked: false, viewOnly: false, reportsTo: "Manager", desc: "Handles maintenance and repairs." },
 ];
 
 // staff: assigned a role (from Roles) and one or more buildings (from Properties)
 const seedStaff = [
   { id: "s1", name: "Omar Saleh", username: "omar", password: "omar1234", role: "Manager", buildings: ["Marina Tower", "Bay Central"], contact: "+971 50 222 3344" },
   { id: "s2", name: "Rahul Verma", username: "rahul", password: "rahul123", role: "Technician", buildings: ["Marina Tower"], contact: "+971 52 778 9900" },
 ];
 
 // ============================================================
 //  APP SHELL  (header + tabs always visible)
 // ============================================================
 export default function App() {
   const [active, setActive] = useState("tenants");
   const [logo, setLogo] = useState(null);
   const [tenants, setTenants] = useState(seed);
   const [zones, setZones] = useState(seedZones);
   const [roles, setRoles] = useState(seedRoles);
   const [staff, setStaff] = useState(seedStaff);
   const [menuOpen, setMenuOpen] = useState(false);
   const [loggedOut, setLoggedOut] = useState(false);
 
   if (loggedOut) {
     return (
       <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
         <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-10 max-w-sm w-full text-center">
           <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mx-auto mb-5">
             <Building2 className="w-6 h-6 text-white" />
           </div>
           <h2 className="text-lg font-semibold text-slate-900">Signed out</h2>
           <p className="text-sm text-slate-500 mt-1.5">You've been logged out of {COMPANY.name}.</p>
           <button onClick={() => setLoggedOut(false)}
             className="w-full mt-6 bg-slate-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-slate-800 transition">
             Sign back in
           </button>
         </div>
       </div>
     );
   }
 
   return (
     <div className="min-h-screen bg-slate-50">
       <header className="bg-white border-b border-slate-100 sticky top-0 z-20">
         <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
           <div className="flex items-center gap-3">
             <label className="cursor-pointer relative shrink-0" title="Upload company logo">
               <div className="w-10 h-10 rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center bg-slate-50">
                 {logo ? <img src={logo} alt="logo" className="w-full h-full object-contain" /> : <Building2 className="w-5 h-5 text-slate-400" />}
               </div>
               <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center">
                 <ImagePlus className="w-2.5 h-2.5 text-white" />
               </span>
               <input type="file" accept="image/*" className="hidden"
                 onChange={(e) => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onload = () => setLogo(r.result); r.readAsDataURL(f); } }} />
             </label>
             <div className="min-w-0">
               <p className="font-semibold text-slate-900 leading-tight tracking-tight truncate">{COMPANY.name}</p>
               <p className="text-xs text-slate-400 leading-tight">
                 {logo ? "Property workspace" : "Tap the logo to add yours"}
               </p>
             </div>
           </div>
 
           {/* account menu */}
           <div className="relative">
             <button onClick={() => setMenuOpen((o) => !o)}
               className="w-9 h-9 rounded-full bg-slate-900 text-white text-sm font-medium flex items-center justify-center hover:ring-4 hover:ring-slate-100 transition">
               MC
             </button>
             {menuOpen && (
               <>
                 <div className="fixed inset-0 z-30" onClick={() => setMenuOpen(false)} />
                 <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-slate-100 shadow-lg z-40 overflow-hidden">
                   <div className="px-4 py-3 border-b border-slate-100">
                     <p className="text-sm font-medium text-slate-900">Maya Cooper</p>
                     <p className="text-xs text-slate-400 truncate">maya@cooperrealty.com</p>
                   </div>
                   <label className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 cursor-pointer">
                     <ImagePlus className="w-4 h-4 text-slate-400" /> {logo ? "Change logo" : "Add company logo"}
                     <input type="file" accept="image/*" className="hidden"
                       onChange={(e) => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onload = () => setLogo(r.result); r.readAsDataURL(f); } setMenuOpen(false); }} />
                   </label>
                   <button onClick={() => { setMenuOpen(false); setLoggedOut(true); }}
                     className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition border-t border-slate-100">
                     <LogOut className="w-4 h-4" /> Log out
                   </button>
                 </div>
               </>
             )}
           </div>
         </div>
         <div className="max-w-6xl mx-auto px-4 sm:px-6">
           <nav className="flex gap-1 overflow-x-auto -mb-px">
             {TABS.map((t) => {
               const Icon = t.icon, on = active === t.id;
               return (
                 <button key={t.id} onClick={() => setActive(t.id)}
                   className={`flex items-center gap-2 px-3 sm:px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition ${on ? "border-slate-900 text-slate-900" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
                   <Icon className="w-4 h-4" />{t.label}
                 </button>
               );
             })}
           </nav>
         </div>
       </header>
 
       <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-16">
         {active === "overview" && <Placeholder title="Overview" note="Built last — a portfolio summary will go here." />}
         {active === "tenants" && <Tenants tenants={tenants} setTenants={setTenants} />}
         {active === "roles" && <Roles roles={roles} setRoles={setRoles} />}
         {active === "staff" && <Staff staff={staff} setStaff={setStaff} roles={roles} zones={zones} />}
         {active === "properties" && <Properties zones={zones} setZones={setZones} tenants={tenants} />}
         {active === "activity" && <Placeholder title="Log Activities" note="Guide me through this tab next." />}
       </main>
     </div>
   );
 }
 
 function Placeholder({ title, note }) {
   return (
     <div>
       <h1 className="text-xl font-semibold text-slate-900 tracking-tight">{title}</h1>
       <div className="mt-4 bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
         <p className="text-sm text-slate-400">{note}</p>
       </div>
     </div>
   );
 }
 
 // ============================================================
 //  TENANTS TAB  (everything happens in-frame)
 // ============================================================
 function Tenants({ tenants, setTenants }) {
   const [showAdd, setShowAdd] = useState(false);
   const [openId, setOpenId] = useState(null);   // inline-expanded tenant
   const [query, setQuery] = useState("");
   const [del, setDel] = useState(null); // tenant to delete
 
   const filtered = tenants.filter((t) => (t.name + t.zone + t.building + t.unit).toLowerCase().includes(query.toLowerCase()));
 
   const addTenant = (t) => { setTenants((p) => [...p, { ...t, id: Date.now() }]); setShowAdd(false); };
   const delTenant = (id) => { setTenants((p) => p.filter((t) => t.id !== id)); setDel(null); if (openId === id) setOpenId(null); };
   const setStatus = (tid, no, st) =>
     setTenants((p) => p.map((t) => t.id === tid ? { ...t, schedule: t.schedule.map((s) => s.no === no ? { ...s, status: st } : s) } : t));
 
   return (
     <div>
       <div className="flex items-end justify-between mb-5">
         <div>
           <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Tenants</h1>
           <p className="text-sm text-slate-400 mt-0.5">Everyone renting across your properties.</p>
         </div>
         <button onClick={() => setShowAdd(true)}
           className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-slate-800 transition">
           <Plus className="w-4 h-4" /> Add Tenant
         </button>
       </div>
 
       <div className="bg-white rounded-2xl border border-slate-100">
         <div className="p-4 border-b border-slate-100">
           <div className="relative max-w-xs">
             <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
             <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, zone or unit"
               className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 outline-none focus:border-slate-400" />
           </div>
         </div>
 
         {filtered.length === 0 ? (
           <div className="p-12 text-center">
             <Users className="w-8 h-8 text-slate-200 mx-auto mb-3" />
             <p className="text-sm text-slate-500">No tenants yet. Add your first one to get started.</p>
           </div>
         ) : (
           <div className="divide-y divide-slate-100">
             {filtered.map((t) => {
               const cleared = t.schedule.filter((s) => s.status === "Cleared").length;
               const open = openId === t.id;
               return (
                 <div key={t.id}>
                   <button onClick={() => setOpenId(open ? null : t.id)}
                     className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition text-left">
                     <div className="flex items-center gap-3 min-w-0">
                       <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 text-xs font-medium flex items-center justify-center shrink-0">
                         {t.name.split(" ").map((n) => n[0]).join("")}
                       </div>
                       <div className="min-w-0">
                         <p className="font-medium text-slate-900 text-sm truncate">{t.name}</p>
                         <p className="text-xs text-slate-400 truncate">{t.zone} · {t.building} · Unit {t.unit}</p>
                       </div>
                     </div>
                     <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                       <span className="text-sm text-slate-600 hidden sm:block">{money(t.totalRent)}/yr</span>
                       <span className="text-xs text-slate-400">{cleared}/{t.chqCount} cleared</span>
                       <ChevronRight className={`w-4 h-4 text-slate-300 transition ${open ? "rotate-90" : ""}`} />
                     </div>
                   </button>
 
                   {/* inline expand — stays inside the tab */}
                   {open && <TenantDetail tenant={t} onStatus={(no, st) => setStatus(t.id, no, st)} onDelete={() => setDel(t)} />}
                 </div>
               );
             })}
           </div>
         )}
       </div>
 
       {/* Add Tenant opens as an in-frame modal over the same interface */}
       {showAdd && <AddTenantModal onClose={() => setShowAdd(false)} onSave={addTenant} />}
 
       {del && (
         <ConfirmDelete
           title={`Delete ${del.name}?`}
           message="This removes the tenant and their full payment schedule. This can't be undone."
           onCancel={() => setDel(null)}
           onConfirm={() => delTenant(del.id)}
         />
       )}
     </div>
   );
 }
 
 function TenantDetail({ tenant, onStatus, onDelete }) {
   const cleared = tenant.schedule.filter((s) => s.status === "Cleared").reduce((a, s) => a + s.amount, 0);
   const cycle = ["Due", "Cleared", "Bounced"];
   return (
     <div className="bg-slate-50 px-4 py-5 border-t border-slate-100">
       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
         <Meta icon={Building2} label="Location" value={`${tenant.zone} · ${tenant.building} · ${tenant.unit}`} />
         <Meta icon={Calendar} label="Contract" value={`${fmt(tenant.start)} – ${fmt(tenant.end)}`} />
         <Meta icon={CreditCard} label="Deposit" value={`${money(tenant.deposit)} · ${tenant.depositMode}`} />
         <Meta icon={CreditCard} label="Collected" value={`${money(cleared)} / ${money(tenant.totalRent)}`} />
       </div>
       <div className="bg-white rounded-xl border border-slate-100 p-4">
         <p className="text-xs text-slate-400 mb-3">Tap a status to cycle cleared / due / bounced.</p>
         <div className="space-y-2">
           {tenant.schedule.map((s) => (
             <div key={s.no} className="flex items-center justify-between border border-slate-100 rounded-lg px-3 py-2.5">
               <div className="flex items-center gap-3">
                 <span className="w-6 h-6 rounded-md bg-slate-100 text-xs font-medium text-slate-600 flex items-center justify-center">{s.no}</span>
                 <div>
                   <p className="text-sm font-medium text-slate-900">{money(s.amount)}</p>
                   <p className="text-xs text-slate-400">Expected {fmt(s.date)}</p>
                 </div>
               </div>
               <button onClick={() => onStatus(s.no, cycle[(cycle.indexOf(s.status) + 1) % cycle.length])}
                 className={`text-xs font-medium px-3 py-1.5 rounded-full border ${STATUS[s.status]}`}>{s.status}</button>
             </div>
           ))}
         </div>
       </div>
       <div className="flex justify-end mt-4">
         <button onClick={onDelete}
           className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-700 border border-red-200 hover:bg-red-50 rounded-xl px-4 py-2 transition">
           <Trash2 className="w-4 h-4" /> Delete tenant
         </button>
       </div>
     </div>
   );
 }
 
 function AddTenantModal({ onClose, onSave }) {
   const [f, setF] = useState({ name: "", phone: "", email: "", zone: "", building: "", unit: "", totalRent: "", chqCount: 4, deposit: "", depositMode: "Cheque", start: "" });
   const [errors, setErrors] = useState({});
   const set = (k, v) => { setF((s) => ({ ...s, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: null })); };
   const end = f.start ? addMonths(f.start, 12) : null;
   const preview = buildSchedule(Number(f.totalRent) || 0, f.chqCount, f.start);
 
   const validate = () => {
     const e = {};
     if (!f.name.trim()) e.name = "Required";
     if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid number";
     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email";
     if (!f.zone.trim()) e.zone = "Required";
     if (!f.building.trim()) e.building = "Required";
     if (!f.unit.trim()) e.unit = "Required";
     if (!Number(f.totalRent)) e.totalRent = "Enter the yearly rent";
     if (!Number(f.deposit)) e.deposit = "Enter the deposit";
     if (!f.start) e.start = "Pick a start date";
     setErrors(e); return Object.keys(e).length === 0;
   };
   const save = () => { if (!validate()) return; onSave({ ...f, totalRent: +f.totalRent, deposit: +f.deposit, end: end.toISOString().slice(0, 10), schedule: preview }); };
 
   return (
     <div className="fixed inset-0 z-30 flex items-stretch sm:items-center justify-center p-0 sm:p-4">
       <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
       <div className="relative bg-white w-full sm:max-w-3xl h-full sm:h-auto sm:max-h-[88vh] flex flex-col sm:rounded-3xl rounded-none shadow-xl overflow-hidden">
         <div className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between shrink-0">
           <button onClick={onClose} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition">
             <ArrowLeft className="w-4 h-4" /> Back
           </button>
           <h2 className="text-lg font-semibold text-slate-900">Add Tenant</h2>
           <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
         </div>
 
         <div className="flex-1 overflow-y-auto p-6 grid lg:grid-cols-5 gap-6">
           <div className="lg:col-span-3">
             <div className="grid sm:grid-cols-2 gap-4">
               <Input label="Tenant name" value={f.name} onChange={(v) => set("name", v)} err={errors.name} full />
               <Input label="Contact number" value={f.phone} onChange={(v) => set("phone", v)} err={errors.phone} placeholder="+971 50 000 0000" />
               <Input label="Email ID" value={f.email} onChange={(v) => set("email", v)} err={errors.email} placeholder="name@mail.com" />
               <Input label="Building zone" value={f.zone} onChange={(v) => set("zone", v)} err={errors.zone} placeholder="Dubai Marina" />
               <Input label="Building name" value={f.building} onChange={(v) => set("building", v)} err={errors.building} placeholder="Marina Tower" />
               <Input label="Unit number" value={f.unit} onChange={(v) => set("unit", v)} err={errors.unit} placeholder="1204" />
             </div>
             <div className="border-t border-slate-100 my-5" />
             <div className="grid sm:grid-cols-2 gap-4">
               <Input label="Total rent (year)" value={f.totalRent} onChange={(v) => set("totalRent", v.replace(/[^\d]/g, ""))} err={errors.totalRent} placeholder="102000" prefix="AED" />
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-2">Number of cheques</label>
                 <select value={f.chqCount} onChange={(e) => set("chqCount", Number(e.target.value))}
                   className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400 bg-white">
                   {CHQ_OPTIONS.map((n) => (
                     <option key={n} value={n}>{n} {n === 1 ? "cheque" : "cheques"}</option>
                   ))}
                 </select>
               </div>
             </div>
             <div className="grid sm:grid-cols-2 gap-4 mt-4">
               <Input label="Security deposit" value={f.deposit} onChange={(v) => set("deposit", v.replace(/[^\d]/g, ""))} err={errors.deposit} placeholder="8500" prefix="AED" />
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-2">Deposit type</label>
                 <div className="flex gap-2">
                   {["Cash", "Cheque"].map((m) => (
                     <button key={m} type="button" onClick={() => set("depositMode", m)}
                       className={`flex-1 h-9 rounded-lg text-sm font-medium border transition ${f.depositMode === m ? "bg-slate-900 text-white border-slate-900" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}>{m}</button>
                   ))}
                 </div>
               </div>
             </div>
             <div className="grid sm:grid-cols-2 gap-4 mt-4">
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-2">Contract start</label>
                 <input type="date" value={f.start} onChange={(e) => set("start", e.target.value)}
                   className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-slate-400 ${errors.start ? "border-red-300" : "border-slate-200"}`} />
                 {errors.start && <p className="text-xs text-red-500 mt-1.5">{errors.start}</p>}
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-2">Contract end <span className="text-slate-400 font-normal">· auto</span></label>
                 <div className="w-full rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-sm text-slate-500">{end ? fmt(end) : "Set a start date"}</div>
               </div>
             </div>
           </div>
 
           <div className="lg:col-span-2 bg-slate-50 rounded-2xl p-5 h-fit">
             <div className="flex items-center gap-2 mb-1">
               <Calendar className="w-4 h-4 text-slate-400" />
               <h3 className="font-medium text-slate-900">Payment schedule</h3>
             </div>
             <p className="text-xs text-slate-400 mb-4">Rent split into {f.chqCount} equal {f.chqCount === 1 ? "payment" : "payments"}.</p>
             {preview.length === 0 ? (
               <div className="text-center py-8 text-sm text-slate-400">Enter rent and a start date to see the breakdown.</div>
             ) : (
               <div className="space-y-2">
                 {preview.map((s) => (
                   <div key={s.no} className="flex items-center justify-between bg-white rounded-lg px-3 py-2.5 border border-slate-100">
                     <div className="flex items-center gap-2.5">
                       <span className="w-6 h-6 rounded-md bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600 flex items-center justify-center">{s.no}</span>
                       <span className="text-xs text-slate-500">{fmt(s.date)}</span>
                     </div>
                     <span className="text-sm font-medium text-slate-900">{money(s.amount)}</span>
                   </div>
                 ))}
                 <div className="flex items-center justify-between pt-2 text-sm">
                   <span className="text-slate-500">Deposit ({f.depositMode})</span>
                   <span className="font-medium text-slate-900">{f.deposit ? money(f.deposit) : "—"}</span>
                 </div>
               </div>
             )}
           </div>
         </div>
 
         <div className="bg-white border-t border-slate-100 px-6 py-4 flex gap-3 shrink-0">
           <button onClick={save} className="flex-1 bg-slate-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-slate-800 transition">Save tenant</button>
           <button onClick={onClose} className="px-5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button>
         </div>
       </div>
     </div>
   );
 }
 
 // ---------- small components ----------
 function Input({ label, value, onChange, err, placeholder, prefix, full }) {
   return (
     <div className={full ? "sm:col-span-2" : ""}>
       <label className="block text-sm font-medium text-slate-700 mb-2">{label}</label>
       <div className="relative">
         {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">{prefix}</span>}
         <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
           className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-slate-400 ${prefix ? "pl-12" : ""} ${err ? "border-red-300" : "border-slate-200"}`} />
       </div>
       {err && <p className="text-xs text-red-500 mt-1.5">{err}</p>}
     </div>
   );
 }
 function Meta({ icon: Icon, label, value }) {
   return (
     <div>
       <div className="flex items-center gap-1.5 text-slate-400 mb-1"><Icon className="w-3.5 h-3.5" /><span className="text-xs">{label}</span></div>
       <p className="text-sm font-medium text-slate-900">{value}</p>
     </div>
   );
 }
 
 // ============================================================
 //  STANDARD PANEL  (reusable for every add/detail form)
 //  pinned header + Back, scrolling body, pinned footer
 // ============================================================
 function Panel({ title, onClose, children, footer }) {
   return (
     <div className="fixed inset-0 z-30 flex items-stretch sm:items-center justify-center p-0 sm:p-4">
       <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
       <div className="relative bg-white w-full sm:max-w-2xl h-full sm:h-auto sm:max-h-[88vh] flex flex-col sm:rounded-3xl rounded-none shadow-xl overflow-hidden">
         <div className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between shrink-0">
           <button onClick={onClose} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition">
             <ArrowLeft className="w-4 h-4" /> Back
           </button>
           <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
           <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
         </div>
         <div className="flex-1 overflow-y-auto p-6">{children}</div>
         {footer && <div className="bg-white border-t border-slate-100 px-6 py-4 flex gap-3 shrink-0">{footer}</div>}
       </div>
     </div>
   );
 }
 
 // reusable confirm-delete dialog
 function ConfirmDelete({ title, message, onCancel, onConfirm }) {
   return (
     <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
       <div className="absolute inset-0 bg-slate-900/40" onClick={onCancel} />
       <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-xl p-6">
         <div className="w-11 h-11 rounded-full bg-red-50 flex items-center justify-center mb-4">
           <Trash2 className="w-5 h-5 text-red-600" />
         </div>
         <h3 className="text-base font-semibold text-slate-900">{title}</h3>
         <p className="text-sm text-slate-500 mt-1.5">{message}</p>
         <div className="flex gap-3 mt-5">
           <button onClick={onConfirm} className="flex-1 bg-red-600 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-red-700 transition">Delete</button>
           <button onClick={onCancel} className="px-5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button>
         </div>
       </div>
     </div>
   );
 }
 
 // shown when a delete is blocked by the strict rule
 function BlockedDelete({ title, message, onClose }) {
   return (
     <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
       <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
       <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-xl p-6">
         <div className="w-11 h-11 rounded-full bg-amber-50 flex items-center justify-center mb-4">
           <AlertTriangle className="w-5 h-5 text-amber-600" />
         </div>
         <h3 className="text-base font-semibold text-slate-900">{title}</h3>
         <p className="text-sm text-slate-500 mt-1.5">{message}</p>
         <button onClick={onClose} className="w-full mt-5 bg-slate-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-slate-800 transition">Got it</button>
       </div>
     </div>
   );
 }
 
 // match a unit to its real tenant record by zone + building + unit number
 function findTenantForUnit(tenants, zoneName, buildingName, unitNo) {
   return tenants.find((t) =>
     t.unit === unitNo &&
     (t.building ? t.building === buildingName : true) &&
     (t.zone ? t.zone === zoneName : true)
   ) || null;
 }
 
 // expandable details shown under an occupied unit
 function UnitDetails({ unit, tenant }) {
   if (!tenant) {
     return (
       <div className="bg-white border-t border-slate-100 px-4 py-4 text-sm text-slate-400">
         {unit.tenant
           ? `Assigned to ${unit.tenant}, but no matching tenant record was found. Add them in the Tenants tab to see full details.`
           : "This unit is vacant."}
       </div>
     );
   }
   const cleared = tenant.schedule.filter((s) => s.status === "Cleared").reduce((a, s) => a + s.amount, 0);
   const next = tenant.schedule.find((s) => s.status === "Due");
   return (
     <div className="bg-white border-t border-slate-100 px-4 py-4">
       <div className="flex items-center gap-3 mb-4">
         <div className="w-10 h-10 rounded-full bg-slate-900 text-white text-xs font-medium flex items-center justify-center">
           {tenant.name.split(" ").map((n) => n[0]).join("")}
         </div>
         <div>
           <p className="font-medium text-slate-900 text-sm">{tenant.name}</p>
           <p className="text-xs text-slate-400">{tenant.phone} · {tenant.email}</p>
         </div>
       </div>
       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
         <Meta icon={Calendar} label="Contract" value={`${fmt(tenant.start)} – ${fmt(tenant.end)}`} />
         <Meta icon={CreditCard} label="Yearly rent" value={money(tenant.totalRent)} />
         <Meta icon={CreditCard} label="Deposit" value={`${money(tenant.deposit)} · ${tenant.depositMode}`} />
         <Meta icon={CreditCard} label="Collected" value={`${money(cleared)} / ${money(tenant.totalRent)}`} />
       </div>
       <div className="mt-4 flex flex-wrap items-center gap-2">
         <span className="text-xs text-slate-400">Cheques:</span>
         {tenant.schedule.map((s) => (
           <span key={s.no} className={`text-xs font-medium px-2 py-0.5 rounded-full border ${STATUS[s.status]}`}>#{s.no} {s.status}</span>
         ))}
       </div>
       {next && (
         <p className="text-xs text-slate-500 mt-3">Next payment due {fmt(next.date)} — {money(next.amount)}</p>
       )}
     </div>
   );
 }
 
 // nested tree: zones -> buildings -> units, all expandable in one screen
 function TreeView({ zones, zoneStats, buildingStats, requestDelete, tenants }) {
   const [openZones, setOpenZones] = useState(() => new Set(zones.map((z) => z.id)));
   const [openBuildings, setOpenBuildings] = useState(() => new Set());
   const [openUnits, setOpenUnits] = useState(() => new Set());
 
   const toggle = (set, setter, id) => {
     const next = new Set(set);
     next.has(id) ? next.delete(id) : next.add(id);
     setter(next);
   };
 
   if (zones.length === 0) {
     return (
       <div className="bg-white rounded-2xl border border-slate-100">
         <EmptyBox icon={Home} text="No zones yet. Add your first area to get started." inset />
       </div>
     );
   }
 
   return (
     <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
       {zones.map((z) => {
         const zs = zoneStats(z);
         const zOpen = openZones.has(z.id);
         return (
           <div key={z.id} className="border-b border-slate-100 last:border-0">
             {/* zone row */}
             <div className="flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition">
               <button onClick={() => toggle(openZones, setOpenZones, z.id)} className="flex items-center gap-2.5 min-w-0 flex-1 text-left">
                 <ChevronRight className={`w-4 h-4 text-slate-400 transition shrink-0 ${zOpen ? "rotate-90" : ""}`} />
                 <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center shrink-0"><Home className="w-4 h-4 text-white" /></div>
                 <div className="min-w-0">
                   <p className="font-medium text-slate-900 text-sm truncate">{z.name}</p>
                   <p className="text-xs text-slate-400">{zs.buildings} buildings · {zs.units} units</p>
                 </div>
               </button>
               <button onClick={() => requestDelete("zone", z)}
                 className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-600 hover:bg-red-50 transition shrink-0">
                 <Trash2 className="w-4 h-4" />
               </button>
             </div>
 
             {/* buildings under zone */}
             {zOpen && z.buildings.map((b) => {
               const bs = buildingStats(b);
               const bOpen = openBuildings.has(b.id);
               return (
                 <div key={b.id}>
                   <div className="flex items-center justify-between pl-10 pr-4 py-3 bg-slate-50/50 hover:bg-slate-50 transition border-t border-slate-100">
                     <button onClick={() => toggle(openBuildings, setOpenBuildings, b.id)} className="flex items-center gap-2.5 min-w-0 flex-1 text-left">
                       <ChevronRight className={`w-4 h-4 text-slate-400 transition shrink-0 ${bOpen ? "rotate-90" : ""}`} />
                       <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-800 to-slate-600 flex items-center justify-center shrink-0"><Building2 className="w-4 h-4 text-white/90" /></div>
                       <div className="min-w-0">
                         <p className="font-medium text-slate-900 text-sm truncate">{b.name}</p>
                         <p className="text-xs text-slate-400">{b.type} · {bs.units} units · {bs.occ}/{bs.units} occupied</p>
                       </div>
                     </button>
                     <button onClick={() => requestDelete("building", b)}
                       className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-600 hover:bg-red-50 transition shrink-0">
                       <Trash2 className="w-4 h-4" />
                     </button>
                   </div>
 
                   {/* units under building */}
                   {bOpen && (b.units.length === 0 ? (
                     <p className="pl-20 pr-4 py-3 text-xs text-slate-400 border-t border-slate-100">No units yet.</p>
                   ) : b.units.map((u) => {
                     const uOpen = openUnits.has(u.id);
                     const ten = findTenantForUnit(tenants, z.name, b.name, u.no);
                     return (
                     <div key={u.id}>
                       <div className="flex items-center justify-between pl-20 pr-4 py-2.5 hover:bg-slate-50 transition border-t border-slate-100">
                         <button onClick={() => toggle(openUnits, setOpenUnits, u.id)} className="flex items-center gap-2.5 min-w-0 flex-1 text-left">
                           <ChevronRight className={`w-3.5 h-3.5 text-slate-400 transition shrink-0 ${uOpen ? "rotate-90" : ""}`} />
                           <div className="w-7 h-7 rounded-md bg-slate-100 text-slate-600 text-xs font-medium flex items-center justify-center shrink-0">{u.no}</div>
                           <div className="min-w-0">
                             <p className="text-sm font-medium text-slate-900">Unit {u.no}</p>
                             <p className="text-xs text-slate-400 truncate">{u.beds}{u.tenant ? ` · ${u.tenant}` : ""}</p>
                           </div>
                         </button>
                         <div className="flex items-center gap-2 shrink-0">
                           <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${UNIT_STATUS[u.status]}`}>{u.status}</span>
                           <button onClick={() => requestDelete("unit", u)}
                             className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-600 hover:bg-red-50 transition">
                             <Trash2 className="w-4 h-4" />
                           </button>
                         </div>
                       </div>
                       {uOpen && <div className="pl-20"><UnitDetails unit={u} tenant={ten} /></div>}
                     </div>
                     );
                   }))}
                 </div>
               );
             })}
             {zOpen && z.buildings.length === 0 && (
               <p className="pl-10 pr-4 py-3 text-xs text-slate-400 border-t border-slate-100">No buildings in this zone yet.</p>
             )}
           </div>
         );
       })}
     </div>
   );
 }
 
 // ============================================================
 //  PROPERTIES TAB   zone -> building -> units
 // ============================================================
 function Properties({ zones, setZones, tenants = [] }) {
   const [path, setPath] = useState({ zoneId: null, buildingId: null }); // drill-down
   const [add, setAdd] = useState(null); // 'zone' | 'building' | 'unit' | null
   const [del, setDel] = useState(null); // { kind, id, name }
   const [viewMode, setViewMode] = useState("drill"); // 'drill' | 'tree'
   const [openUnit, setOpenUnit] = useState(null); // expanded unit id in list view
 
   const zone = zones.find((z) => z.id === path.zoneId) || null;
   const building = zone?.buildings.find((b) => b.id === path.buildingId) || null;
 
   // counts
   const zoneStats = (z) => {
     const units = z.buildings.flatMap((b) => b.units);
     return { buildings: z.buildings.length, units: units.length, occ: units.filter((u) => u.status === "Occupied").length };
   };
   const buildingStats = (b) => ({ units: b.units.length, occ: b.units.filter((u) => u.status === "Occupied").length });
 
   // mutations
   const addZone = (name) => { setZones((p) => [...p, { id: "z" + Date.now(), name, buildings: [] }]); setAdd(null); };
   const addBuilding = (name, type) => {
     setZones((p) => p.map((z) => z.id === path.zoneId ? { ...z, buildings: [...z.buildings, { id: "b" + Date.now(), name, type, units: [] }] } : z));
     setAdd(null);
   };
   const addUnit = (no, beds) => {
     setZones((p) => p.map((z) => z.id === path.zoneId ? {
       ...z, buildings: z.buildings.map((b) => b.id === path.buildingId ? { ...b, units: [...b.units, { id: "u" + Date.now(), no, beds, status: "Vacant", tenant: null }] } : b)
     } : z));
     setAdd(null);
   };
 
   // deletions
   const delZone = (id) => { setZones((p) => p.filter((z) => z.id !== id)); setPath({ zoneId: null, buildingId: null }); };
   const delBuilding = (id) => {
     setZones((p) => p.map((z) => z.id === path.zoneId ? { ...z, buildings: z.buildings.filter((b) => b.id !== id) } : z));
     setPath((p) => ({ ...p, buildingId: null }));
   };
   const delUnit = (id) => setZones((p) => p.map((z) => z.id === path.zoneId ? {
     ...z, buildings: z.buildings.map((b) => b.id === path.buildingId ? { ...b, units: b.units.filter((u) => u.id !== id) } : b)
   } : z));
 
   const runDelete = () => {
     if (del.kind === "zone") delZone(del.id);
     else if (del.kind === "building") delBuilding(del.id);
     else if (del.kind === "unit") delUnit(del.id);
     setDel(null);
   };
 
   // strictest rule: only delete if empty / unassigned
   const requestDelete = (kind, item) => {
     if (kind === "zone") {
       const blocked = item.buildings.length > 0;
       setDel({ kind, id: item.id, name: item.name, blocked,
         reason: blocked ? `This zone still has ${item.buildings.length} building${item.buildings.length > 1 ? "s" : ""}. Delete its buildings first, then the zone can be removed.` : null });
     } else if (kind === "building") {
       const blocked = item.units.length > 0;
       setDel({ kind, id: item.id, name: item.name, blocked,
         reason: blocked ? `This building still has ${item.units.length} unit${item.units.length > 1 ? "s" : ""}. Delete its units first, then the building can be removed.` : null });
     } else {
       const blocked = !!item.tenant;
       setDel({ kind, id: item.id, name: "Unit " + item.no, blocked,
         reason: blocked ? `This unit is assigned to ${item.tenant}. Remove the tenant first, then the unit can be deleted.` : null });
     }
   };
 
   return (
     <div>
       {/* header + breadcrumb */}
       <div className="flex items-end justify-between mb-5 gap-3">
         <div className="min-w-0">
           {viewMode === "drill" ? (
             <>
               {(zone || building) && (
                 <button
                   onClick={() => building ? setPath({ zoneId: zone.id, buildingId: null }) : setPath({ zoneId: null, buildingId: null })}
                   className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition mb-2">
                   <ArrowLeft className="w-4 h-4" /> Back
                 </button>
               )}
               <div className="flex items-center gap-1.5 text-sm mb-1 flex-wrap">
                 <button onClick={() => setPath({ zoneId: null, buildingId: null })} className={`${zone ? "text-slate-400 hover:text-slate-700" : "text-slate-900 font-medium"}`}>Zones</button>
                 {zone && <><ChevronRight className="w-3.5 h-3.5 text-slate-300" /><button onClick={() => setPath({ zoneId: zone.id, buildingId: null })} className={`${building ? "text-slate-400 hover:text-slate-700" : "text-slate-900 font-medium"}`}>{zone.name}</button></>}
                 {building && <><ChevronRight className="w-3.5 h-3.5 text-slate-300" /><span className="text-slate-900 font-medium">{building.name}</span></>}
               </div>
               <p className="text-sm text-slate-400">
                 {!zone && "Areas you manage. Tap a zone to see its buildings."}
                 {zone && !building && "Buildings in this zone. Tap one to see its units."}
                 {building && "Units in this building."}
               </p>
             </>
           ) : (
             <>
               <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Properties</h1>
               <p className="text-sm text-slate-400 mt-0.5">All zones, buildings and units in one tree.</p>
             </>
           )}
         </div>
 
         <div className="flex items-center gap-2 shrink-0">
           <select value={viewMode} onChange={(e) => setViewMode(e.target.value)}
             className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-slate-400 bg-white">
             <option value="drill">List view</option>
             <option value="tree">Tree view</option>
           </select>
           <button
             onClick={() => setAdd(viewMode === "tree" ? "zone" : building ? "unit" : zone ? "building" : "zone")}
             className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-slate-800 transition whitespace-nowrap">
             <Plus className="w-4 h-4" /> {viewMode === "tree" ? "Add Zone" : building ? "Add Unit" : zone ? "Add Building" : "Add Zone"}
           </button>
         </div>
       </div>
 
       {/* TREE VIEW */}
       {viewMode === "tree" && (
         <TreeView zones={zones} zoneStats={zoneStats} buildingStats={buildingStats} requestDelete={requestDelete} tenants={tenants} />
       )}
 
       {/* LEVEL 1: zones */}
       {viewMode === "drill" && !zone && (
         <div className="bg-white rounded-2xl border border-slate-100">
           {zones.length === 0 ? (
             <EmptyBox icon={Home} text="No zones yet. Add your first area to get started." inset />
           ) : (
             <div className="divide-y divide-slate-100">
               {zones.map((z) => {
                 const s = zoneStats(z);
                 return (
                   <div key={z.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition">
                     <button onClick={() => setPath({ zoneId: z.id, buildingId: null })} className="flex items-center gap-3 min-w-0 flex-1 text-left">
                       <div className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center shrink-0"><Home className="w-4 h-4 text-white" /></div>
                       <div className="min-w-0">
                         <p className="font-medium text-slate-900 text-sm truncate">{z.name}</p>
                         <p className="text-xs text-slate-400">{s.buildings} buildings · {s.units} units · {s.occ}/{s.units} occupied</p>
                       </div>
                     </button>
                     <div className="flex items-center gap-2 shrink-0">
                       <button onClick={() => requestDelete("zone", z)}
                         className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-600 hover:bg-red-50 transition">
                         <Trash2 className="w-4 h-4" />
                       </button>
                       <button onClick={() => setPath({ zoneId: z.id, buildingId: null })} className="text-slate-300 hover:text-slate-600">
                         <ChevronRight className="w-4 h-4" />
                       </button>
                     </div>
                   </div>
                 );
               })}
             </div>
           )}
         </div>
       )}
 
       {/* LEVEL 2: buildings */}
       {viewMode === "drill" && zone && !building && (
         <div className="bg-white rounded-2xl border border-slate-100">
           {zone.buildings.length === 0 ? (
             <EmptyBox icon={Building2} text="No buildings in this zone yet." inset />
           ) : (
             <div className="divide-y divide-slate-100">
               {zone.buildings.map((b) => {
                 const s = buildingStats(b);
                 const pct = s.units ? Math.round((s.occ / s.units) * 100) : 0;
                 return (
                   <div key={b.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition">
                     <button onClick={() => setPath({ zoneId: zone.id, buildingId: b.id })} className="flex items-center gap-3 min-w-0 flex-1 text-left">
                       <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-slate-800 to-slate-600 flex items-center justify-center shrink-0"><Building2 className="w-4 h-4 text-white/90" /></div>
                       <div className="min-w-0">
                         <p className="font-medium text-slate-900 text-sm truncate">{b.name}</p>
                         <p className="text-xs text-slate-400">{b.type} · {s.units} units · {s.occ}/{s.units} occupied</p>
                       </div>
                     </button>
                     <div className="flex items-center gap-3 shrink-0">
                       <div className="hidden sm:flex items-center gap-2 w-28">
                         <div className="h-1.5 flex-1 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-slate-900 rounded-full" style={{ width: `${pct}%` }} /></div>
                         <span className="text-xs text-slate-400 w-8 text-right">{pct}%</span>
                       </div>
                       <button onClick={() => requestDelete("building", b)}
                         className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-600 hover:bg-red-50 transition">
                         <Trash2 className="w-4 h-4" />
                       </button>
                       <button onClick={() => setPath({ zoneId: zone.id, buildingId: b.id })} className="text-slate-300 hover:text-slate-600">
                         <ChevronRight className="w-4 h-4" />
                       </button>
                     </div>
                   </div>
                 );
               })}
             </div>
           )}
         </div>
       )}
 
       {/* LEVEL 3: units */}
       {viewMode === "drill" && building && (
         <div className="bg-white rounded-2xl border border-slate-100">
           {building.units.length === 0 ? (
             <EmptyBox icon={Home} text="No units in this building yet." inset />
           ) : (
             <div className="divide-y divide-slate-100">
               {building.units.map((u) => {
                 const uOpen = openUnit === u.id;
                 const ten = findTenantForUnit(tenants, zone.name, building.name, u.no);
                 return (
                 <div key={u.id}>
                   <div className="flex items-center justify-between p-4">
                     <button onClick={() => setOpenUnit(uOpen ? null : u.id)} className="flex items-center gap-3 min-w-0 flex-1 text-left">
                       <ChevronRight className={`w-4 h-4 text-slate-400 transition shrink-0 ${uOpen ? "rotate-90" : ""}`} />
                       <div className="w-9 h-9 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium flex items-center justify-center shrink-0">{u.no}</div>
                       <div className="min-w-0">
                         <p className="font-medium text-slate-900 text-sm">Unit {u.no}</p>
                         <p className="text-xs text-slate-400 truncate">{u.beds}{u.tenant ? ` · ${u.tenant}` : ""}</p>
                       </div>
                     </button>
                     <div className="flex items-center gap-3 shrink-0">
                       <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${UNIT_STATUS[u.status]}`}>{u.status}</span>
                       <button onClick={() => requestDelete("unit", u)}
                         className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-600 hover:bg-red-50 transition">
                         <Trash2 className="w-4 h-4" />
                       </button>
                     </div>
                   </div>
                   {uOpen && <UnitDetails unit={u} tenant={ten} />}
                 </div>
                 );
               })}
             </div>
           )}
         </div>
       )}
 
       {/* ADD PANELS (standard) */}
       {add === "zone" && <AddZone onClose={() => setAdd(null)} onSave={addZone} />}
       {add === "building" && <AddBuilding zoneName={zone?.name} onClose={() => setAdd(null)} onSave={addBuilding} />}
       {add === "unit" && <AddUnit buildingName={building?.name} onClose={() => setAdd(null)} onSave={addUnit} />}
 
       {del && (
         del.blocked ? (
           <BlockedDelete title={`Can't delete ${del.name}`} message={del.reason} onClose={() => setDel(null)} />
         ) : (
           <ConfirmDelete
             title={`Delete ${del.name}?`}
             message={
               del.kind === "zone" ? "This zone is empty and will be removed. This can't be undone."
               : del.kind === "building" ? "This building is empty and will be removed. This can't be undone."
               : "This unit is vacant and will be removed. This can't be undone."
             }
             onCancel={() => setDel(null)}
             onConfirm={runDelete}
           />
         )
       )}
     </div>
   );
 }
 
 function EmptyBox({ icon: Icon, text, inset }) {
   return (
     <div className={`${inset ? "" : "sm:col-span-2 lg:col-span-3"} p-12 text-center`}>
       <Icon className="w-8 h-8 text-slate-200 mx-auto mb-3" />
       <p className="text-sm text-slate-500">{text}</p>
     </div>
   );
 }
 
 function AddZone({ onClose, onSave }) {
   const [name, setName] = useState(""); const [err, setErr] = useState("");
   const save = () => { if (!name.trim()) return setErr("Enter a zone name"); onSave(name.trim()); };
   return (
     <Panel title="Add Zone" onClose={onClose}
       footer={<><button onClick={save} className="flex-1 bg-slate-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-slate-800">Save zone</button>
         <button onClick={onClose} className="px-5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button></>}>
       <Input label="Zone / area name" value={name} onChange={(v) => { setName(v); setErr(""); }} err={err} placeholder="Dubai Marina" full />
     </Panel>
   );
 }
 
 function AddBuilding({ zoneName, onClose, onSave }) {
   const [f, setF] = useState({ name: "", type: "Apartments" }); const [err, setErr] = useState("");
   const save = () => { if (!f.name.trim()) return setErr("Enter a building name"); onSave(f.name.trim(), f.type); };
   return (
     <Panel title="Add Building" onClose={onClose}
       footer={<><button onClick={save} className="flex-1 bg-slate-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-slate-800">Save building</button>
         <button onClick={onClose} className="px-5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button></>}>
       <p className="text-sm text-slate-400 mb-4">Adding to zone <span className="font-medium text-slate-700">{zoneName}</span></p>
       <div className="grid sm:grid-cols-2 gap-4">
         <Input label="Building name" value={f.name} onChange={(v) => { setF((s) => ({ ...s, name: v })); setErr(""); }} err={err} placeholder="Marina Tower" full />
         <div className="sm:col-span-2">
           <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
           <select value={f.type} onChange={(e) => setF((s) => ({ ...s, type: e.target.value }))}
             className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400 bg-white">
             {["Apartments", "Residential", "Villas", "Commercial", "Mixed use"].map((t) => <option key={t}>{t}</option>)}
           </select>
         </div>
       </div>
     </Panel>
   );
 }
 
 function AddUnit({ buildingName, onClose, onSave }) {
   const [f, setF] = useState({ no: "", beds: "1 BR" }); const [err, setErr] = useState("");
   const save = () => { if (!f.no.trim()) return setErr("Enter a unit number"); onSave(f.no.trim(), f.beds); };
   return (
     <Panel title="Add Unit" onClose={onClose}
       footer={<><button onClick={save} className="flex-1 bg-slate-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-slate-800">Save unit</button>
         <button onClick={onClose} className="px-5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button></>}>
       <p className="text-sm text-slate-400 mb-4">Adding to building <span className="font-medium text-slate-700">{buildingName}</span></p>
       <div className="grid sm:grid-cols-2 gap-4">
         <Input label="Unit number" value={f.no} onChange={(v) => { setF((s) => ({ ...s, no: v })); setErr(""); }} err={err} placeholder="1204" />
         <div>
           <label className="block text-sm font-medium text-slate-700 mb-2">Layout</label>
           <select value={f.beds} onChange={(e) => setF((s) => ({ ...s, beds: e.target.value }))}
             className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400 bg-white">
             {["Studio", "1 BR", "2 BR", "3 BR", "4 BR", "Penthouse"].map((t) => <option key={t}>{t}</option>)}
           </select>
         </div>
       </div>
     </Panel>
   );
 }
 
 // ============================================================
 //  ROLES TAB
 //  Owner (view-only) + Admin are locked; admin creates the rest.
 //  "Reports to" shows only roles SENIOR to the one being created.
 // ============================================================
 function seniorRolesFor(roleName) {
   // returns roles ranked above roleName in the hierarchy (plus Owner at the very top)
   const idx = ROLE_HIERARCHY.indexOf(roleName);
   const seniors = idx <= 0 ? ["Admin"] : ROLE_HIERARCHY.slice(0, idx);
   return ["Owner", ...seniors].filter((r, i, a) => a.indexOf(r) === i);
 }
 
 function Roles({ roles, setRoles }) {
   const [add, setAdd] = useState(false);
   const [edit, setEdit] = useState(null); // role being edited
   const [del, setDel] = useState(null);
 
   const addRole = (r) => { setRoles((p) => [...p, { ...r, id: "r" + Date.now(), locked: false, viewOnly: false }]); setAdd(false); };
   const saveEdit = (r) => { setRoles((p) => p.map((x) => x.id === r.id ? { ...x, ...r } : x)); setEdit(null); };
   const delRole = (id) => { setRoles((p) => p.filter((r) => r.id !== id)); setDel(null); };
 
   return (
     <div>
       <div className="flex items-end justify-between mb-5">
         <div>
           <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Roles</h1>
           <p className="text-sm text-slate-400 mt-0.5">Who can do what, and who they report to.</p>
         </div>
         <button onClick={() => setAdd(true)}
           className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-slate-800 transition">
           <Plus className="w-4 h-4" /> Add Role
         </button>
       </div>
 
       <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100">
         {roles.map((r) => (
           <div key={r.id} className="flex items-center justify-between p-4">
             <div className="flex items-center gap-3 min-w-0">
               <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${r.locked ? "bg-slate-900" : "bg-slate-100"}`}>
                 <Shield className={`w-4 h-4 ${r.locked ? "text-white" : "text-slate-500"}`} />
               </div>
               <div className="min-w-0">
                 <div className="flex items-center gap-2 flex-wrap">
                   <p className="font-medium text-slate-900 text-sm">{r.name}</p>
                   {r.viewOnly && <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">View only</span>}
                   {r.locked && <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">Locked</span>}
                 </div>
                 <p className="text-xs text-slate-400 truncate">{r.desc}</p>
               </div>
             </div>
             <div className="flex items-center gap-3 shrink-0">
               <div className="text-right hidden sm:block">
                 <p className="text-xs text-slate-400">Reports to</p>
                 <p className="text-sm font-medium text-slate-700">{r.reportsTo || "—"}</p>
               </div>
               {!r.locked ? (
                 <div className="flex items-center gap-1">
                   <button onClick={() => setEdit(r)}
                     className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-slate-700 hover:bg-slate-100 transition" title="Edit">
                     <Pencil className="w-4 h-4" />
                   </button>
                   <button onClick={() => setDel(r)}
                     className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-600 hover:bg-red-50 transition" title="Delete">
                     <Trash2 className="w-4 h-4" />
                   </button>
                 </div>
               ) : <div className="w-8" />}
             </div>
           </div>
         ))}
       </div>
 
       {add && <RolePanel mode="add" onClose={() => setAdd(false)} onSave={addRole} />}
       {edit && <RolePanel mode="edit" role={edit} onClose={() => setEdit(null)} onSave={saveEdit} />}
 
       {del && (
         <ConfirmDelete
           title={`Delete ${del.name} role?`}
           message="Staff assigned this role will need to be reassigned. This can't be undone."
           onCancel={() => setDel(null)}
           onConfirm={() => delRole(del.id)}
         />
       )}
     </div>
   );
 }
 
 function RolePanel({ mode, role, onClose, onSave }) {
   const editing = mode === "edit";
   const [name, setName] = useState(role?.name || "");
   const [reportsTo, setReportsTo] = useState(role?.reportsTo || "");
   const [desc, setDesc] = useState(role?.desc || "");
   const [err, setErr] = useState({});
 
   // seniors available for the chosen role (only roles above it; never itself or juniors)
   const seniorOptions = name ? seniorRolesFor(name) : [];
 
   const choose = (v) => {
     setName(v);
     setReportsTo(""); // reset since the senior list changes per role
     setErr((e) => ({ ...e, name: null }));
   };
 
   const save = () => {
     const e = {};
     if (!name) e.name = "Pick a role";
     if (name && !reportsTo) e.reportsTo = "Choose who they report to";
     setErr(e);
     if (Object.keys(e).length) return;
     onSave({
       ...(role || {}),
       name, reportsTo, desc: desc.trim() || `${name} role.`,
     });
   };
 
   return (
     <Panel title={editing ? "Edit Role" : "Add Role"} onClose={onClose}
       footer={<><button onClick={save} className="flex-1 bg-slate-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-slate-800">{editing ? "Save changes" : "Save role"}</button>
         <button onClick={onClose} className="px-5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button></>}>
       <div className="space-y-4">
 
         <div>
           <label className="block text-sm font-medium text-slate-700 mb-2">Role</label>
           <select value={name} onChange={(e) => choose(e.target.value)}
             className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-slate-400 bg-white ${err.name ? "border-red-300" : "border-slate-200"}`}>
             <option value="">Select a role…</option>
             {CREATABLE_ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
           </select>
           {err.name && <p className="text-xs text-red-500 mt-1.5">{err.name}</p>}
         </div>
 
         <div>
           <label className="block text-sm font-medium text-slate-700 mb-2">Reports to</label>
           <select value={reportsTo} onChange={(e) => { setReportsTo(e.target.value); setErr((x) => ({ ...x, reportsTo: null })); }}
             disabled={!name}
             className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-slate-400 bg-white disabled:bg-slate-50 disabled:text-slate-400 ${err.reportsTo ? "border-red-300" : "border-slate-200"}`}>
             <option value="">{name ? "Select senior…" : "Pick a role first"}</option>
             {seniorOptions.map((r) => <option key={r} value={r}>{r}</option>)}
           </select>
           {err.reportsTo && <p className="text-xs text-red-500 mt-1.5">{err.reportsTo}</p>}
           {name && <p className="text-xs text-slate-400 mt-1.5">A {name} can only report to someone more senior.</p>}
         </div>
 
         <div>
           <label className="block text-sm font-medium text-slate-700 mb-2">Description <span className="text-slate-400 font-normal">· optional</span></label>
           <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} placeholder="What this role is responsible for…"
             className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400 resize-none" />
         </div>
       </div>
     </Panel>
   );
 }
 
 // ============================================================
 //  STAFF TAB
 //  role from Roles (created roles only), buildings from Properties (multi)
 // ============================================================
 function Staff({ staff, setStaff, roles, zones }) {
   const [panel, setPanel] = useState(null); // { mode, staff }
   const [del, setDel] = useState(null);
   const [query, setQuery] = useState("");
   const [reveal, setReveal] = useState(null); // staff id whose password is shown
 
   // dropdown sources
   const roleOptions = roles.filter((r) => !r.locked).map((r) => r.name);
   const buildingOptions = zones.flatMap((z) => z.buildings.map((b) => ({ zone: z.name, name: b.name })));
 
   const addStaff = (s) => { setStaff((p) => [...p, { ...s, id: "s" + Date.now() }]); setPanel(null); };
   const saveEdit = (s) => { setStaff((p) => p.map((x) => x.id === s.id ? { ...x, ...s } : x)); setPanel(null); };
   const delStaff = (id) => { setStaff((p) => p.filter((s) => s.id !== id)); setDel(null); };
 
   const filtered = staff.filter((s) => (s.name + s.username + s.role + s.buildings.join(" ")).toLowerCase().includes(query.toLowerCase()));
 
   return (
     <div>
       <div className="flex items-end justify-between mb-5">
         <div>
           <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Staff</h1>
           <p className="text-sm text-slate-400 mt-0.5">People with login access, their role and buildings.</p>
         </div>
         <button onClick={() => setPanel({ mode: "add" })}
           className="inline-flex items-center gap-2 bg-slate-900 text-white text-sm font-medium rounded-xl px-4 py-2 hover:bg-slate-800 transition">
           <Plus className="w-4 h-4" /> Add Staff
         </button>
       </div>
 
       <div className="bg-white rounded-2xl border border-slate-100">
         <div className="p-4 border-b border-slate-100">
           <div className="relative max-w-xs">
             <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
             <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, role or building"
               className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 outline-none focus:border-slate-400" />
           </div>
         </div>
 
         {filtered.length === 0 ? (
           <div className="p-12 text-center">
             <UserCog className="w-8 h-8 text-slate-200 mx-auto mb-3" />
             <p className="text-sm text-slate-500">No staff yet. Add your first team member.</p>
           </div>
         ) : (
           <div className="divide-y divide-slate-100">
             {filtered.map((s) => (
               <div key={s.id} className="p-4">
                 <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3 min-w-0">
                     <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 text-xs font-medium flex items-center justify-center shrink-0">
                       {s.name.split(" ").map((n) => n[0]).join("")}
                     </div>
                     <div className="min-w-0">
                       <div className="flex items-center gap-2 flex-wrap">
                         <p className="font-medium text-slate-900 text-sm truncate">{s.name}</p>
                         <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">{s.role}</span>
                       </div>
                       <p className="text-xs text-slate-400 truncate">@{s.username} · {s.contact}</p>
                     </div>
                   </div>
                   <div className="flex items-center gap-1 shrink-0">
                     <button onClick={() => setPanel({ mode: "edit", staff: s })}
                       className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-slate-700 hover:bg-slate-100 transition" title="Edit">
                       <Pencil className="w-4 h-4" />
                     </button>
                     <button onClick={() => setDel(s)}
                       className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-600 hover:bg-red-50 transition" title="Delete">
                       <Trash2 className="w-4 h-4" />
                     </button>
                   </div>
                 </div>
                 <div className="mt-3 pl-12 flex flex-wrap items-center gap-2">
                   <span className="text-xs text-slate-400">Buildings:</span>
                   {s.buildings.length === 0 ? (
                     <span className="text-xs text-slate-400">None assigned</span>
                   ) : s.buildings.map((b) => (
                     <span key={b} className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-50 text-slate-600 border border-slate-200">{b}</span>
                   ))}
                   <span className="mx-1 text-slate-200">·</span>
                   <button onClick={() => setReveal(reveal === s.id ? null : s.id)} className="text-xs text-slate-400 hover:text-slate-700 inline-flex items-center gap-1">
                     {reveal === s.id ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                     {reveal === s.id ? s.password : "Show password"}
                   </button>
                 </div>
               </div>
             ))}
           </div>
         )}
       </div>
 
       {panel && (
         <StaffPanel
           mode={panel.mode}
           staff={panel.staff}
           roleOptions={roleOptions}
           buildingOptions={buildingOptions}
           onClose={() => setPanel(null)}
           onSave={panel.mode === "edit" ? saveEdit : addStaff}
         />
       )}
 
       {del && (
         <ConfirmDelete
           title={`Remove ${del.name}?`}
           message="This deletes their login and access. This can't be undone."
           onCancel={() => setDel(null)}
           onConfirm={() => delStaff(del.id)}
         />
       )}
     </div>
   );
 }
 
 function StaffPanel({ mode, staff, roleOptions, buildingOptions, onClose, onSave }) {
   const editing = mode === "edit";
   const [f, setF] = useState({
     name: staff?.name || "", username: staff?.username || "", password: staff?.password || "",
     role: staff?.role || "", contact: staff?.contact || "", buildings: staff?.buildings || [],
   });
   const [showPass, setShowPass] = useState(false);
   const [err, setErr] = useState({});
   const set = (k, v) => { setF((s) => ({ ...s, [k]: v })); if (err[k]) setErr((e) => ({ ...e, [k]: null })); };
 
   const toggleBuilding = (name) =>
     setF((s) => ({ ...s, buildings: s.buildings.includes(name) ? s.buildings.filter((b) => b !== name) : [...s.buildings, name] }));
 
   const save = () => {
     const e = {};
     if (!f.name.trim()) e.name = "Enter a name";
     if (!f.username.trim()) e.username = "Enter a username";
     if (f.password.length < 6) e.password = "At least 6 characters";
     if (!f.role) e.role = "Assign a role";
     if (f.contact.replace(/\D/g, "").length < 7) e.contact = "Enter a valid number";
     setErr(e);
     if (Object.keys(e).length) return;
     onSave({ ...(staff || {}), ...f, name: f.name.trim(), username: f.username.trim(), contact: f.contact.trim() });
   };
 
   return (
     <Panel title={editing ? "Edit Staff" : "Add Staff"} onClose={onClose}
       footer={<><button onClick={save} className="flex-1 bg-slate-900 text-white rounded-xl py-2.5 text-sm font-medium hover:bg-slate-800">{editing ? "Save changes" : "Save staff"}</button>
         <button onClick={onClose} className="px-5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancel</button></>}>
       <div className="space-y-4">
         <Input label="Name" value={f.name} onChange={(v) => set("name", v)} err={err.name} placeholder="Omar Saleh" full />
         <Input label="Username" value={f.username} onChange={(v) => set("username", v)} err={err.username} placeholder="omar" full />
 
         <div>
           <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
           <div className="relative">
             <input type={showPass ? "text" : "password"} value={f.password} onChange={(e) => set("password", e.target.value)} placeholder="••••••••"
               className={`w-full rounded-xl border px-3 py-2.5 pr-11 text-sm outline-none focus:border-slate-400 ${err.password ? "border-red-300" : "border-slate-200"}`} />
             <button type="button" onClick={() => setShowPass((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
               {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
             </button>
           </div>
           {err.password && <p className="text-xs text-red-500 mt-1.5">{err.password}</p>}
         </div>
 
         <div>
           <label className="block text-sm font-medium text-slate-700 mb-2">Role assigned</label>
           <select value={f.role} onChange={(e) => set("role", e.target.value)}
             className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-slate-400 bg-white ${err.role ? "border-red-300" : "border-slate-200"}`}>
             <option value="">Select a role…</option>
             {roleOptions.map((r) => <option key={r} value={r}>{r}</option>)}
           </select>
           {err.role && <p className="text-xs text-red-500 mt-1.5">{err.role}</p>}
           {roleOptions.length === 0 && <p className="text-xs text-amber-600 mt-1.5">No roles created yet. Add one in the Roles tab first.</p>}
         </div>
 
         <div>
           <label className="block text-sm font-medium text-slate-700 mb-2">Buildings assigned <span className="text-slate-400 font-normal">· choose any</span></label>
           {buildingOptions.length === 0 ? (
             <p className="text-xs text-amber-600">No buildings yet. Add them in the Properties tab first.</p>
           ) : (
             <div className="flex flex-wrap gap-2">
               {buildingOptions.map((b) => {
                 const on = f.buildings.includes(b.name);
                 return (
                   <button key={b.name} type="button" onClick={() => toggleBuilding(b.name)}
                     className={`inline-flex items-center gap-1.5 text-sm rounded-lg px-3 py-1.5 border transition ${on ? "bg-slate-900 text-white border-slate-900" : "border-slate-200 text-slate-600 hover:border-slate-400"}`}>
                     {on && <Check className="w-3.5 h-3.5" />}
                     {b.name}
                     <span className={`text-xs ${on ? "text-white/60" : "text-slate-400"}`}>· {b.zone}</span>
                   </button>
                 );
               })}
             </div>
           )}
         </div>
 
         <Input label="Contact" value={f.contact} onChange={(v) => set("contact", v)} err={err.contact} placeholder="+971 50 000 0000" full />
       </div>
     </Panel>
   );
 }
 