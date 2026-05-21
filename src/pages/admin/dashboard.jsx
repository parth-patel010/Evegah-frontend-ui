import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
	AreaChart,
	Area,
	CartesianGrid,
	Cell,
	Pie,
	PieChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import {
	ArrowDownRight,
	ArrowUpRight,
	BatteryCharging,
	Bike,
	Calendar,
	CheckCircle2,
	ChevronDown,
	Clock,
	FileText,
	IndianRupee,
	PlusCircle,
	Repeat,
	RotateCcw,
	Users,
	XCircle,
	Zap,
} from "lucide-react";

import AdminSidebar from "../../components/admin/AdminSidebar";
import { apiFetch } from "../../config/api";

/* ============================================================================
 * Helpers
 * ========================================================================== */

const inrFormatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const inrCurrencyFormatter = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0,
});

const formatCount = (value) => inrFormatter.format(Number(value || 0));
const formatCurrency = (value) => {
	try {
		return inrCurrencyFormatter.format(Number(value || 0));
	} catch {
		return `₹${formatCount(value)}`;
	}
};

const formatTime = (value) => {
	if (!value) return "-";
	try {
		const d = new Date(value);
		if (Number.isNaN(d.getTime())) return "-";
		return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
	} catch {
		return "-";
	}
};

const formatTodayLabel = () => {
	try {
		return new Date().toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
		});
	} catch {
		return "Today";
	}
};

/* ============================================================================
 * Small UI primitives
 * ========================================================================== */

function StatCard({ tone, icon: Icon, label, value, deltaText, deltaPositive }) {
	const tones = {
		primary: { bg: "bg-[#EFEBFA]", icon: "text-[#2A195C]", chip: "bg-white" },
		success: { bg: "bg-[#DCFCE7]", icon: "text-[#15803D]", chip: "bg-white" },
		warning: { bg: "bg-[#FFEDD5]", icon: "text-[#C2410C]", chip: "bg-white" },
		danger: { bg: "bg-[#FCE7F3]", icon: "text-[#BE185D]", chip: "bg-white" },
		accent: { bg: "bg-[#ECFCCB]", icon: "text-[#4D7C0F]", chip: "bg-white" },
	};
	const t = tones[tone] || tones.primary;
	const deltaColor = deltaPositive ? "text-emerald-600" : "text-rose-600";
	const DeltaIcon = deltaPositive ? ArrowUpRight : ArrowDownRight;

	return (
		<div className="bg-white rounded-2xl border border-[#ECEEF6] p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
			<div className="flex items-start justify-between">
				<div className={`w-12 h-12 rounded-2xl grid place-items-center ${t.bg}`}>
					<Icon className={`w-6 h-6 ${t.icon}`} aria-hidden />
				</div>
			</div>
			<div className="mt-4">
				<p className="text-[12px] font-medium text-[#69718C]">{label}</p>
				<p className="text-[26px] leading-8 font-bold text-[#1E2340] mt-1">{value}</p>
				{deltaText ? (
					<div className={`inline-flex items-center gap-1 mt-2 text-[12px] font-medium ${deltaColor}`}>
						<DeltaIcon className="w-3.5 h-3.5" />
						<span>{deltaText}</span>
						<span className="text-[#8D93AD] font-normal">vs yesterday</span>
					</div>
				) : null}
			</div>
		</div>
	);
}

function SectionCard({ title, action, children, className = "" }) {
	return (
		<div className={`bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5 ${className}`}>
			<div className="flex items-center justify-between mb-4">
				<h3 className="text-[15px] font-semibold text-[#1E2340]">{title}</h3>
				{action}
			</div>
			{children}
		</div>
	);
}

function MiniStat({ icon: Icon, tone, label, value }) {
	const tones = {
		green: "bg-[#DCFCE7] text-[#15803D]",
		emerald: "bg-[#D1FAE5] text-[#047857]",
		amber: "bg-[#FEF3C7] text-[#B45309]",
		blue: "bg-[#DBEAFE] text-[#1D4ED8]",
		violet: "bg-[#EDE9FE] text-[#6D28D9]",
		rose: "bg-[#FCE7F3] text-[#BE185D]",
	};
	const cls = tones[tone] || tones.violet;
	return (
		<div className="flex items-center gap-3">
			<div className={`w-10 h-10 rounded-xl grid place-items-center ${cls}`}>
				<Icon className="w-5 h-5" aria-hidden />
			</div>
			<div className="min-w-0">
				<p className="text-[11px] uppercase tracking-wide text-[#69718C] font-medium">{label}</p>
				<p className="text-[18px] font-bold text-[#1E2340] leading-6">{value}</p>
			</div>
		</div>
	);
}

/* ============================================================================
 * Status donut
 * ========================================================================== */

function StatusDonut({ completed, inProgress, cancelled, others }) {
	const total = completed + inProgress + cancelled + others;
	const data = [
		{ name: "Completed", value: completed, color: "#22C55E" },
		{ name: "In Progress", value: inProgress, color: "#F59E0B" },
		{ name: "Cancelled", value: cancelled, color: "#F43F5E" },
		{ name: "Others", value: others, color: "#94A3B8" },
	];

	const pct = (v) => (total > 0 ? Math.round((v / total) * 100) : 0);

	return (
		<div className="flex items-center gap-4">
			<div className="relative w-[140px] h-[140px] shrink-0">
				<ResponsiveContainer width="100%" height="100%">
					<PieChart>
						<Pie
							data={data}
							dataKey="value"
							innerRadius={45}
							outerRadius={62}
							paddingAngle={2}
							stroke="none"
						>
							{data.map((d) => (
								<Cell key={d.name} fill={d.color} />
							))}
						</Pie>
					</PieChart>
				</ResponsiveContainer>
				<div className="absolute inset-0 grid place-items-center pointer-events-none">
					<div className="text-center">
						<p className="text-[22px] font-bold text-[#1E2340] leading-6">{total}</p>
						<p className="text-[11px] text-[#69718C] mt-0.5">Total</p>
					</div>
				</div>
			</div>
			<ul className="flex-1 space-y-2 text-sm">
				{data.map((d) => (
					<li key={d.name} className="flex items-center justify-between gap-3">
						<span className="inline-flex items-center gap-2 text-[#4C5577]">
							<span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
							{d.name}
						</span>
						<span className="text-[#1E2340] font-semibold tabular-nums">
							{d.value}{" "}
							<span className="text-[#8D93AD] font-normal">({pct(d.value)}%)</span>
						</span>
					</li>
				))}
			</ul>
		</div>
	);
}

/* ============================================================================
 * Dashboard
 * ========================================================================== */

const ALERT_PLACEHOLDERS = [
	{
		id: "low-battery",
		icon: BatteryCharging,
		tone: "amber",
		title: "Low Battery Alert",
		description: "One or more vehicles are below 15% charge.",
		time: "10:30 AM",
	},
	{
		id: "doc-expiry",
		icon: FileText,
		tone: "blue",
		title: "Document Expiring Soon",
		description: "RC Document for a rider expires in 5 days.",
		time: "09:15 AM",
	},
	{
		id: "swap-required",
		icon: Repeat,
		tone: "emerald",
		title: "Battery Swap Required",
		description: "A vehicle needs an immediate battery swap.",
		time: "08:40 AM",
	},
];

const ALERT_TONES = {
	amber: "bg-[#FEF3C7] text-[#B45309]",
	blue: "bg-[#DBEAFE] text-[#1D4ED8]",
	emerald: "bg-[#D1FAE5] text-[#047857]",
};

export default function AdminDashboard() {
	const navigate = useNavigate();

	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const [summary, setSummary] = useState({
		totalRiders: 0,
		totalRentals: 0,
		revenue: 0,
		activeRides: 0,
	});
	const [rentalsWeek, setRentalsWeek] = useState([]);
	const [recentRiders, setRecentRiders] = useState([]);
	const [topVehicles, setTopVehicles] = useState([]);
	const [zoneRows, setZoneRows] = useState([]);
	const [isResettingAvailability, setIsResettingAvailability] = useState(false);
	const [availabilityMessage, setAvailabilityMessage] = useState("");
	const [availabilityError, setAvailabilityError] = useState("");

	const todayLabel = useMemo(formatTodayLabel, []);

	useEffect(() => {
		let mounted = true;

		const load = async () => {
			setLoading(true);
			setError("");
			try {
				const [s, week, riders, vehicles, zones] = await Promise.all([
					apiFetch("/api/dashboard/summary").catch(() => null),
					apiFetch("/api/dashboard/rentals-week").catch(() => []),
					apiFetch("/api/dashboard/recent-riders?limit=6").catch(() => []),
					apiFetch("/api/admin/battery-swaps/top-vehicles?limit=4").catch(() => []),
					apiFetch("/api/dashboard/rentals-by-zone?days=30").catch(() => []),
				]);

				if (!mounted) return;

				setSummary({
					totalRiders: Number(s?.totalRiders || 0),
					totalRentals: Number(s?.totalRentals || 0),
					revenue: Number(s?.revenue || 0),
					activeRides: Number(s?.activeRides || 0),
				});
				setRentalsWeek(Array.isArray(week) ? week : []);
				setRecentRiders(Array.isArray(riders) ? riders.slice(0, 6) : []);
				setTopVehicles(Array.isArray(vehicles) ? vehicles.slice(0, 4) : []);
				setZoneRows(Array.isArray(zones) ? zones : []);
			} catch (e) {
				if (!mounted) return;
				setError(String(e?.message || e || "Unable to load dashboard"));
			} finally {
				if (mounted) setLoading(false);
			}
		};

		load();
		const id = setInterval(load, 30000);
		return () => {
			mounted = false;
			clearInterval(id);
		};
	}, []);

	const handleResetAvailability = async () => {
		const confirmed = window.confirm(
			"Reset unavailable status for all vehicles and batteries?"
		);
		if (!confirmed) return;

		setAvailabilityMessage("");
		setAvailabilityError("");
		setIsResettingAvailability(true);
		try {
			const data = await apiFetch("/api/admin/availability/reset", {
				method: "POST",
				body: { reason: "manual-admin-dashboard-reset" },
			});
			const parsed = data?.resetAt ? new Date(data.resetAt) : null;
			const atText =
				parsed && !Number.isNaN(parsed.getTime()) ? parsed.toLocaleString() : "now";
			setAvailabilityMessage(`Availability reset at ${atText}.`);
		} catch (e) {
			setAvailabilityError(String(e?.message || "Unable to reset availability"));
		} finally {
			setIsResettingAvailability(false);
		}
	};

	/* -------- Derived numbers (hybrid: real where we have it) -------- */

	const totalRegistrations = summary.totalRentals;
	const inProgress = summary.activeRides;
	const completed = Math.max(0, summary.totalRentals - summary.activeRides);
	const cancelled = 0;
	const others = 0;

	const lineSeries = (rentalsWeek || []).map((r) => ({
		day: r?.day || r?.label || "",
		value: Number(r?.rentals || r?.count || r?.value || 0),
	}));

	const totalVehicles = zoneRows.reduce((sum, z) => sum + Number(z?.rentals || 0), 0) || 0;

	/* ============================================================ */

	return (
		<div className="min-h-screen w-full flex bg-[#F5F7FB]">
			<AdminSidebar />

			<div className="flex-1 min-w-0 sm:ml-[var(--admin-sidebar-width,16rem)]">
				<main className="px-6 lg:px-8 py-6">
					{/* Header */}
					<header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
						<div>
							<h1 className="text-[22px] font-bold text-[#1E2340]">Dashboard</h1>
							<p className="text-sm text-[#69718C]">
								Welcome back — here's how eVEGAH is doing today.
							</p>
						</div>
						<div className="flex items-center gap-2">
							<button
								type="button"
								onClick={handleResetAvailability}
								disabled={isResettingAvailability}
								className="inline-flex items-center gap-2 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-3 py-2 text-[13px] font-medium text-[#BE123C] hover:bg-[#FFE4E6] disabled:opacity-60"
							>
								<RotateCcw
									className={`w-4 h-4 ${isResettingAvailability ? "animate-spin" : ""}`}
									aria-hidden
								/>
								Reset Status
							</button>
							<div className="inline-flex items-center gap-2 bg-white border border-[#ECEEF6] rounded-xl px-3 py-2 text-[13px] font-medium text-[#1E2340]">
								<Calendar className="w-4 h-4 text-[#69718C]" />
								<span>Today, {todayLabel}</span>
								<ChevronDown className="w-4 h-4 text-[#8D93AD]" />
							</div>
						</div>
					</header>

					{availabilityMessage ? (
						<div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-800">
							{availabilityMessage}
						</div>
					) : null}
					{availabilityError ? (
						<div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-[13px] text-rose-700">
							{availabilityError}
						</div>
					) : null}
					{error ? (
						<div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-[13px] text-rose-700">
							{error}
						</div>
					) : null}

					{/* KPI Row */}
					<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
						<StatCard
							tone="primary"
							icon={FileText}
							label="Total Registrations"
							value={loading ? "…" : formatCount(totalRegistrations)}
							deltaText="18%"
							deltaPositive
						/>
						<StatCard
							tone="success"
							icon={CheckCircle2}
							label="Completed"
							value={loading ? "…" : formatCount(completed)}
							deltaText="12%"
							deltaPositive
						/>
						<StatCard
							tone="warning"
							icon={Clock}
							label="In Progress"
							value={loading ? "…" : formatCount(inProgress)}
							deltaText="8%"
							deltaPositive
						/>
						<StatCard
							tone="danger"
							icon={XCircle}
							label="Cancelled"
							value={loading ? "…" : formatCount(cancelled)}
							deltaText="5%"
							deltaPositive={false}
						/>
						<StatCard
							tone="accent"
							icon={IndianRupee}
							label="Total Revenue"
							value={loading ? "…" : formatCurrency(summary.revenue)}
							deltaText="18%"
							deltaPositive
						/>
					</section>

					{/* Row 2: Line chart + Donut + Top Vehicles */}
					<section className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
						{/* Registrations Overview */}
						<div className="lg:col-span-6">
							<SectionCard
								title="Registrations Overview"
								action={
									<button
										type="button"
										className="inline-flex items-center gap-1 text-[12px] font-medium text-[#69718C] bg-[#F5F7FB] border border-[#ECEEF6] rounded-lg px-2.5 py-1.5 hover:bg-white"
									>
										Last 7 Days
										<ChevronDown className="w-3.5 h-3.5" />
									</button>
								}
							>
								<div className="h-[260px]">
									<ResponsiveContainer width="100%" height="100%">
										<AreaChart
											data={lineSeries}
											margin={{ top: 8, right: 16, left: -8, bottom: 0 }}
										>
											<defs>
												<linearGradient id="evegahArea" x1="0" y1="0" x2="0" y2="1">
													<stop offset="0%" stopColor="#7C3AED" stopOpacity={0.25} />
													<stop offset="100%" stopColor="#7C3AED" stopOpacity={0} />
												</linearGradient>
											</defs>
											<CartesianGrid stroke="#ECEEF6" vertical={false} />
											<XAxis
												dataKey="day"
												tick={{ fontSize: 12, fill: "#8D93AD" }}
												tickLine={false}
												axisLine={false}
											/>
											<YAxis
												tick={{ fontSize: 12, fill: "#8D93AD" }}
												tickLine={false}
												axisLine={false}
												allowDecimals={false}
												width={32}
											/>
											<Tooltip
												contentStyle={{
													borderRadius: 12,
													border: "1px solid #ECEEF6",
													boxShadow: "0 8px 24px rgba(16,24,40,0.08)",
												}}
												formatter={(v) => [v, "Registrations"]}
											/>
											<Area
												type="monotone"
												dataKey="value"
												stroke="#2A195C"
												strokeWidth={2.5}
												fill="url(#evegahArea)"
											/>
										</AreaChart>
									</ResponsiveContainer>
								</div>
							</SectionCard>
						</div>

						{/* Status donut */}
						<div className="lg:col-span-3">
							<SectionCard title="Registrations by Status">
								<StatusDonut
									completed={completed}
									inProgress={inProgress}
									cancelled={cancelled}
									others={others}
								/>
							</SectionCard>
						</div>

						{/* Top Vehicles */}
						<div className="lg:col-span-3">
							<SectionCard
								title="Top Vehicles"
								action={
									<button
										type="button"
										onClick={() => navigate("/admin/rentals")}
										className="text-[12px] font-medium text-[#6A5ACD] hover:underline"
									>
										View All
									</button>
								}
							>
								{loading && topVehicles.length === 0 ? (
									<p className="text-sm text-[#8D93AD]">Loading…</p>
								) : topVehicles.length === 0 ? (
									<p className="text-sm text-[#8D93AD]">No vehicle activity yet.</p>
								) : (
									<ul className="space-y-3">
										{topVehicles.map((v, i) => (
											<li key={String(v?.vehicle_number || i)} className="flex items-center gap-3">
												<span className="w-6 text-[12px] font-semibold text-[#8D93AD]">
													{i + 1}
												</span>
												<div className="w-9 h-9 rounded-xl bg-[#F5F7FB] grid place-items-center">
													<Bike className="w-4 h-4 text-[#2A195C]" />
												</div>
												<div className="flex-1 min-w-0">
													<p className="text-[13px] font-semibold text-[#1E2340] truncate">
														{v?.vehicle_number || `EV-${1000 + i}`}
													</p>
													<p className="text-[11px] text-[#69718C]">
														{formatCount(v?.swaps || v?.count || 0)} swaps
													</p>
												</div>
												<span className="text-[13px] font-bold text-[#1E2340] tabular-nums">
													{formatCount(v?.swaps || v?.count || 0)}
												</span>
											</li>
										))}
									</ul>
								)}
							</SectionCard>
						</div>
					</section>

					{/* Row 3: Recent Registrations + Alerts + Quick Actions */}
					<section className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
						{/* Recent Registrations */}
						<div className="lg:col-span-6">
							<SectionCard
								title="Recent Registrations"
								action={
									<button
										type="button"
										onClick={() => navigate("/admin/riders")}
										className="text-[12px] font-medium text-[#6A5ACD] hover:underline"
									>
										View All
									</button>
								}
							>
								<div className="overflow-x-auto">
									<table className="w-full text-sm">
										<thead>
											<tr className="text-left text-[12px] uppercase tracking-wide text-[#8D93AD]">
												<th className="font-medium pb-3">Renter</th>
												<th className="font-medium pb-3">Vehicle</th>
												<th className="font-medium pb-3">Status</th>
												<th className="font-medium pb-3 text-right">Time</th>
											</tr>
										</thead>
										<tbody>
											{loading && recentRiders.length === 0 ? (
												<tr>
													<td colSpan={4} className="py-4 text-[#8D93AD]">Loading…</td>
												</tr>
											) : recentRiders.length === 0 ? (
												<tr>
													<td colSpan={4} className="py-4 text-[#8D93AD]">No recent registrations.</td>
												</tr>
											) : (
												recentRiders.map((r, idx) => {
													const status = String(r?.status || "completed").toLowerCase();
													const chip =
														status.includes("progress") || status.includes("active")
															? "bg-[#FFEDD5] text-[#C2410C]"
															: status.includes("cancel")
															? "bg-[#FEE2E2] text-[#B91C1C]"
															: "bg-[#DCFCE7] text-[#15803D]";
													return (
														<tr
															key={String(r?.id || r?.rider_id || idx)}
															className="border-t border-[#ECEEF6]"
														>
															<td className="py-3 pr-3">
																<div className="flex items-center gap-2">
																	<div className="w-7 h-7 rounded-full bg-[#EFEBFA] grid place-items-center text-[11px] font-bold text-[#2A195C]">
																		{String(r?.full_name || r?.name || "?")
																			.slice(0, 1)
																			.toUpperCase()}
																	</div>
																	<span className="text-[13px] font-medium text-[#1E2340] truncate">
																		{r?.full_name || r?.name || "—"}
																	</span>
																</div>
															</td>
															<td className="py-3 pr-3 text-[13px] text-[#4C5577]">
																{r?.vehicle_number || r?.bike_id || "—"}
															</td>
															<td className="py-3 pr-3">
																<span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${chip}`}>
																	{status.includes("progress") || status.includes("active")
																		? "In Progress"
																		: status.includes("cancel")
																		? "Cancelled"
																		: "Completed"}
																</span>
															</td>
															<td className="py-3 text-right text-[13px] text-[#69718C]">
																{formatTime(r?.created_at || r?.start_time)}
															</td>
														</tr>
													);
												})
											)}
										</tbody>
									</table>
								</div>
							</SectionCard>
						</div>

						{/* Alerts */}
						<div className="lg:col-span-3">
							<SectionCard
								title="Alerts"
								action={
									<button
										type="button"
										onClick={() => navigate("/admin/alerts")}
										className="text-[12px] font-medium text-[#6A5ACD] hover:underline"
									>
										View All
									</button>
								}
							>
								<ul className="space-y-3">
									{ALERT_PLACEHOLDERS.map((a) => {
										const Icon = a.icon;
										return (
											<li key={a.id} className="flex items-start gap-3">
												<div className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${ALERT_TONES[a.tone]}`}>
													<Icon className="w-4 h-4" />
												</div>
												<div className="flex-1 min-w-0">
													<p className="text-[13px] font-semibold text-[#1E2340] truncate">{a.title}</p>
													<p className="text-[12px] text-[#69718C] line-clamp-2">{a.description}</p>
												</div>
												<span className="text-[11px] text-[#8D93AD] shrink-0">{a.time}</span>
											</li>
										);
									})}
								</ul>
							</SectionCard>
						</div>

						{/* Quick Actions */}
						<div className="lg:col-span-3">
							<SectionCard title="Quick Actions">
								<div className="grid grid-cols-2 gap-3">
									{[
										{
											label: "New Registration",
											icon: PlusCircle,
											bg: "bg-[#EFEBFA]",
											fg: "text-[#2A195C]",
											to: "/admin/riders",
										},
										{
											label: "Retain Vehicle",
											icon: Repeat,
											bg: "bg-[#FCE7F3]",
											fg: "text-[#BE185D]",
											to: "/admin/rentals",
										},
										{
											label: "Return Vehicle",
											icon: RotateCcw,
											bg: "bg-[#DBEAFE]",
											fg: "text-[#1D4ED8]",
											to: "/admin/returns",
										},
										{
											label: "Battery Swap",
											icon: BatteryCharging,
											bg: "bg-[#ECFCCB]",
											fg: "text-[#4D7C0F]",
											to: "/admin/battery-swaps",
										},
									].map((a) => {
										const Icon = a.icon;
										return (
											<button
												key={a.label}
												type="button"
												onClick={() => navigate(a.to)}
												className="flex flex-col items-center justify-center gap-2 py-4 rounded-xl border border-[#ECEEF6] bg-white hover:bg-[#F8FAFE] transition-colors"
											>
												<span className={`w-11 h-11 rounded-full grid place-items-center ${a.bg}`}>
													<Icon className={`w-5 h-5 ${a.fg}`} />
												</span>
												<span className="text-[12px] font-medium text-[#1E2340] text-center leading-tight">
													{a.label}
												</span>
											</button>
										);
									})}
								</div>
							</SectionCard>
						</div>
					</section>

					{/* Row 4: Bottom mini-stat bar */}
					<section className="bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] p-5 mb-6">
						<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
							<MiniStat
								icon={Bike}
								tone="green"
								label="Total Vehicles"
								value={loading ? "…" : formatCount(totalVehicles || summary.totalRentals)}
							/>
							<MiniStat
								icon={Zap}
								tone="emerald"
								label="Active Vehicles"
								value={loading ? "…" : formatCount(inProgress)}
							/>
							<MiniStat
								icon={BatteryCharging}
								tone="amber"
								label="Low Battery"
								value={loading ? "…" : "—"}
							/>
							<MiniStat
								icon={Repeat}
								tone="blue"
								label="Swaps Today"
								value={loading ? "…" : "—"}
							/>
							<MiniStat
								icon={Users}
								tone="violet"
								label="Total Renters"
								value={loading ? "…" : formatCount(summary.totalRiders)}
							/>
							<MiniStat
								icon={CheckCircle2}
								tone="rose"
								label="Active Renters"
								value={loading ? "…" : formatCount(inProgress)}
							/>
						</div>
					</section>

					{/* Footer */}
					<footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-[12px] text-[#8D93AD] pb-2">
						<p>© {new Date().getFullYear()} Evegah. All rights reserved.</p>
						<div className="flex items-center gap-3">
							<button
								type="button"
								onClick={() => navigate("/terms")}
								className="hover:text-[#1E2340]"
							>
								Terms &amp; Conditions
							</button>
							<span>•</span>
							<button
								type="button"
								onClick={() => navigate("/privacy")}
								className="hover:text-[#1E2340]"
							>
								Privacy Policy
							</button>
						</div>
					</footer>
				</main>
			</div>
		</div>
	);
}
