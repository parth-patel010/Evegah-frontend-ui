import { useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  EyeOff,
  Facebook,
  Image as ImageIcon,
  Instagram,
  Linkedin,
  MapPin,
  Menu,
  RefreshCw,
  Save,
  Twitter,
  Upload,
  X,
} from "lucide-react"

import AdminSidebar from "../../components/admin/AdminSidebar"

/* ============================================================================
 * Defaults
 * ========================================================================== */

const PREVIEW_SCOOTY = "/white_label_preview_element.png"

const DEFAULT_LOGO_LIGHT = (
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60" width="220" height="60">
      <text x="20" y="42" font-family="Inter,system-ui,sans-serif" font-size="40" font-weight="800" fill="#6D28D9">e</text>
      <text x="50" y="42" font-family="Inter,system-ui,sans-serif" font-size="34" font-weight="800" fill="#1E2340">vegah</text>
    </svg>`
  )
)
const DEFAULT_LOGO_DARK = (
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 60" width="220" height="60">
      <text x="20" y="42" font-family="Inter,system-ui,sans-serif" font-size="40" font-weight="800" fill="#A78BFA">e</text>
      <text x="50" y="42" font-family="Inter,system-ui,sans-serif" font-size="34" font-weight="800" fill="#FFFFFF">vegah</text>
    </svg>`
  )
)
const DEFAULT_FAVICON = (
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
      <rect width="64" height="64" rx="14" fill="#DCFCE7"/>
      <path d="M44 18c-12 0-22 8-22 22 0 4 1 6 1 6s4-2 8-6c4-4 6-8 6-8s-3 0-6 3-5 6-5 6 6-1 10-5 8-10 8-18z" fill="#15803D"/>
    </svg>`
  )
)

const INITIAL_STATE = {
  brandName: "E-Vegah Mobility",
  tagline:   "Move Green, Move Smart",
  websiteUrl: "https://evegahmobility.com",
  primaryColor:   "#6D28D9",
  secondaryColor: "#16A34A",
  logoLight: DEFAULT_LOGO_LIGHT,
  logoDark:  DEFAULT_LOGO_DARK,
  favicon:   DEFAULT_FAVICON,
  applyTo: { rider: true, user: true, web: true, email: false },
  emailFromName:  "E-Vegah Mobility",
  emailFromEmail: "noreply@evegahmobility.com",
  emailLogo: DEFAULT_LOGO_LIGHT,
  footerText: "© 2024 E-Vegah Mobility. All rights reserved.",
  privacyUrl: "https://evegahmobility.com/privacy-policy",
  termsUrl:   "https://evegahmobility.com/terms-conditions",
  showSocial: true,
  customCss: "/* Enter your custom CSS here */",
}

/* ============================================================================
 * Primitives
 * ========================================================================== */

function FieldLabel ({ children, required }) {
  return (
    <label className="block text-[12px] font-semibold text-[#4C5577] mb-1">
      {children}{required ? <span className="text-[#DC2626] ml-0.5">*</span> : null}
    </label>
  )
}

function TextInput ({ value, onChange, placeholder = "" }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full border border-[#D9DDF0] rounded-xl px-3 py-2.5 text-[13px] text-[#1E2340] placeholder:text-[#B0B6CE] focus:outline-none focus:border-[#6A5ACD]"
    />
  )
}

function ColorInput ({ value, onChange }) {
  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-[#D9DDF0] rounded-xl pl-10 pr-3 py-2.5 text-[13px] text-[#1E2340] font-medium focus:outline-none focus:border-[#6A5ACD]"
      />
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md border border-[#D9DDF0] cursor-pointer p-0 overflow-hidden"
        aria-label="Pick color"
      />
    </div>
  )
}

function ImageUploader ({ id, value, onChange, onClear, accept = "image/png,image/jpeg,image/svg+xml", aspect = "h-[88px]", help, bg = "bg-white" }) {
  const inputRef = useRef(null)

  const pick = () => inputRef.current?.click()
  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const reader = new FileReader()
    reader.onload = () => onChange(reader.result)
    reader.readAsDataURL(f)
    e.target.value = ""
  }

  return (
    <div>
      <div
        className={`relative ${aspect} border-2 border-dashed border-[#D9DDF0] rounded-xl ${bg} grid place-items-center overflow-hidden hover:border-[#6A5ACD] transition-colors`}
      >
        {value ? (
          <>
            <img src={value} alt="upload preview" className="max-h-full max-w-full object-contain p-2" />
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onClear() }}
              className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white/95 border border-[#ECEEF6] grid place-items-center text-[#8D93AD] hover:text-[#DC2626]"
              aria-label="Remove image"
            >
              <X size={11} />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={pick}
            className="w-full h-full grid place-items-center text-[#8D93AD] hover:text-[#6A5ACD]"
          >
            <div className="text-center">
              <Upload size={18} className="mx-auto mb-1" />
              <span className="text-[11px] font-medium">Click to upload</span>
            </div>
          </button>
        )}
        <input ref={inputRef} type="file" accept={accept} className="hidden" id={id} onChange={onFile} />
        {value ? (
          <button
            type="button"
            onClick={pick}
            className="absolute inset-0 w-full h-full cursor-pointer"
            aria-label="Replace image"
            style={{ background: "transparent" }}
          />
        ) : null}
      </div>
      {help ? <p className="mt-1.5 text-[10.5px] text-[#8D93AD]">{help}</p> : null}
    </div>
  )
}

function Checkbox ({ checked, onChange, title, subtitle }) {
  return (
    <label className="flex items-start gap-2.5 cursor-pointer select-none">
      <span className={`mt-0.5 w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors ${checked ? "bg-[#6A5ACD] border-[#6A5ACD]" : "bg-white border-[#D9DDF0]"}`}>
        {checked ? <Check size={11} className="text-white" strokeWidth={3} /> : null}
      </span>
      <span className="min-w-0">
        <span className="block text-[12.5px] font-semibold text-[#1E2340] leading-4">{title}</span>
        {subtitle ? <span className="block text-[10.5px] text-[#69718C] leading-3 mt-0.5">{subtitle}</span> : null}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

function Toggle ({ checked, onChange, label }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer select-none">
      <span className={`relative w-9 h-5 rounded-full transition-colors ${checked ? "bg-[#6A5ACD]" : "bg-[#D9DDF0]"}`}>
        <span className={`absolute top-0.5 ${checked ? "left-[18px]" : "left-0.5"} w-4 h-4 bg-white rounded-full shadow transition-all`} />
      </span>
      <span className="text-[12.5px] font-medium text-[#1E2340]">{label}</span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

function SectionCard ({ title, subtitle, action, padding = "p-5", className = "", children }) {
  return (
    <div className={`bg-white rounded-2xl border border-[#ECEEF6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] ${padding} ${className}`}>
      {(title || action) ? (
        <div className="flex items-start justify-between gap-3 mb-4">
          {title ? (
            <div>
              <h3 className="text-[14px] font-semibold text-[#1E2340]">{title}</h3>
              {subtitle ? <p className="text-[11px] text-[#69718C] mt-0.5">{subtitle}</p> : null}
            </div>
          ) : null}
          {action}
        </div>
      ) : null}
      {children}
    </div>
  )
}

/* ============================================================================
 * Preview screens
 * ========================================================================== */

function LoginPreview ({ state }) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#ECEEF6] flex flex-col md:flex-row min-h-[320px]">
      {/* LEFT: brand pane */}
      <div
        className="flex-1 px-6 py-7 flex flex-col items-center justify-center text-center relative overflow-hidden"
        style={{ backgroundColor: state.primaryColor }}
      >
        <div className="w-[180px] h-12 flex items-center justify-center">
          {state.logoDark ? (
            <img src={state.logoDark} alt="brand" className="max-h-full max-w-full object-contain" />
          ) : (
            <span className="text-white text-[22px] font-bold">{state.brandName}</span>
          )}
        </div>
        {state.tagline ? (
          <p className="mt-2 text-white/90 text-[13px] font-medium">{state.tagline}</p>
        ) : null}
        <img src={PREVIEW_SCOOTY} alt="" className="mt-6 w-[160px] max-w-[80%] h-auto object-contain drop-shadow-lg" />
        <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
        </div>
      </div>

      {/* RIGHT: login form */}
      <div className="flex-1 bg-white px-6 py-7 flex flex-col">
        <h4 className="text-[16px] font-bold text-[#1E2340]">Welcome Back!</h4>
        <p className="text-[11.5px] text-[#69718C] mt-0.5">Login to your account</p>

        <div className="mt-4">
          <p className="text-[11px] font-semibold text-[#4C5577] mb-1">Mobile Number</p>
          <div className="flex items-stretch border border-[#ECEEF6] rounded-lg overflow-hidden text-[12px]">
            <span className="bg-[#F5F7FB] px-2 py-2 border-r border-[#ECEEF6] text-[#4C5577] inline-flex items-center gap-1">
              +91 <ChevronDown size={10} />
            </span>
            <span className="flex-1 px-2 py-2 text-[#B0B6CE]">Enter mobile number</span>
          </div>
        </div>

        <div className="mt-3">
          <p className="text-[11px] font-semibold text-[#4C5577] mb-1">Password</p>
          <div className="flex items-center border border-[#ECEEF6] rounded-lg px-2 py-2 text-[12px] justify-between">
            <span className="text-[#B0B6CE]">Enter password</span>
            <EyeOff size={12} className="text-[#8D93AD]" />
          </div>
        </div>

        <button type="button" className="self-end mt-2 text-[10.5px] font-semibold" style={{ color: state.primaryColor }}>
          Forgot Password?
        </button>

        <button
          type="button"
          className="mt-3 w-full py-2 rounded-lg text-[12.5px] text-white font-bold"
          style={{ backgroundColor: state.primaryColor }}
        >
          Login
        </button>

        <p className="mt-2 text-center text-[10.5px] text-[#69718C]">
          Don't have an account? <span className="font-semibold" style={{ color: state.primaryColor }}>Sign Up</span>
        </p>

        <p className="mt-auto pt-3 text-center text-[10px] text-[#B0B6CE]">{state.footerText}</p>
      </div>
    </div>
  )
}

function AppPreview ({ state, kind }) {
  const isRider = kind === "rider"
  return (
    <div className="rounded-xl overflow-hidden border border-[#ECEEF6] grid grid-cols-2 min-h-[320px]">
      <div className="flex flex-col items-center justify-start gap-3 px-6 py-7" style={{ backgroundColor: state.primaryColor }}>
        <div className="w-[160px] h-12 flex items-center justify-center">
          {state.logoDark ? <img src={state.logoDark} alt="brand" className="max-h-full max-w-full object-contain" /> : null}
        </div>
        <p className="text-white/90 text-[12.5px] font-medium">{state.tagline}</p>
        <img src={PREVIEW_SCOOTY} alt="" className="mt-2 w-[140px] max-w-[80%] h-auto object-contain drop-shadow-lg" />
      </div>
      <div className="bg-white px-5 py-6 flex flex-col gap-2.5">
        <span className="text-[10px] font-semibold tracking-widest text-[#8D93AD] uppercase">{isRider ? "Rider App" : "User App"}</span>
        <h4 className="text-[16px] font-bold text-[#1E2340]">{isRider ? "Welcome, Partner!" : "Welcome to " + state.brandName}</h4>
        <p className="text-[11.5px] text-[#69718C]">
          {isRider
            ? "Start your shift, manage deliveries and track your earnings — all in one place."
            : "Rent eco-friendly EVs in seconds. Move green, move smart."}
        </p>
        <ul className="mt-1 space-y-1.5 text-[11.5px] text-[#4C5577]">
          {(isRider
            ? ["Plan-based earnings", "Battery swap network", "Live delivery routing"]
            : ["1-tap onboarding", "Closest hub finder", "Pay as you ride"]
          ).map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: state.secondaryColor }} />
              {t}
            </li>
          ))}
        </ul>
        <button type="button" className="mt-auto py-2 rounded-lg text-[12.5px] text-white font-bold" style={{ backgroundColor: state.primaryColor }}>
          Continue
        </button>
        <p className="text-center text-[10px] text-[#B0B6CE]">{state.footerText}</p>
      </div>
    </div>
  )
}

/* ============================================================================
 * Page
 * ========================================================================== */

export default function WhiteLabel () {
  const navigate = useNavigate()
  const [state, setState] = useState(INITIAL_STATE)
  const [previewTab, setPreviewTab] = useState("login")
  const [showCssPreview, setShowCssPreview] = useState(false)

  const set = (key) => (value) => setState((prev) => ({ ...prev, [key]: value }))
  const setApplyTo = (key) => (value) => setState((prev) => ({ ...prev, applyTo: { ...prev.applyTo, [key]: value } }))

  const reset = () => setState(INITIAL_STATE)
  const save = () => {
    try {
      localStorage.setItem("evegah.whiteLabel.v1", JSON.stringify(state))
      window.alert("Brand settings saved.")
    } catch {
      window.alert("Could not save brand settings.")
    }
  }

  return (
    <div className="min-h-screen w-full flex bg-[#F5F7FB]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <AdminSidebar />

      <main className="flex-1 min-w-0 sm:ml-[var(--admin-sidebar-width,16rem)]">
        {/* TOP HEADER */}
        <header className="sticky top-0 z-20 bg-white border-b border-[#ECEEF6] px-6 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button type="button" className="w-9 h-9 rounded-xl border border-[#E1E5F4] grid place-items-center text-[#596080]">
                <Menu size={17} />
              </button>
              <div className="flex items-center gap-3">
                <img src="https://api.dicebear.com/9.x/adventurer/svg?seed=Akash" alt="" className="w-9 h-9 rounded-full object-cover border border-[#E1E5F4]" />
                <div>
                  <div className="text-[15px] font-semibold text-[#1E2340] leading-5">Hello, Akash <span aria-hidden>👋</span></div>
                  <div className="text-[11px] text-[#69718C]">Zone Employee</div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" className="flex items-center gap-2 border border-[#D9DDF0] rounded-xl px-4 py-2 text-[13px] bg-white text-[#1E2340] font-medium">
                <MapPin size={14} className="text-[#69718C]" />
                Connaught Place Zone
                <ChevronDown size={13} className="text-[#69718C]" />
              </button>
              <button type="button" className="relative w-9 h-9 rounded-xl border border-[#D9DDF0] grid place-items-center text-[#69718C] bg-white">
                <Bell size={16} />
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#6A5ACD] text-white text-[10px] font-semibold grid place-items-center">3</span>
              </button>
            </div>
          </div>
        </header>

        <div className="px-6 py-5">
          {/* BREADCRUMB */}
          <nav className="flex items-center gap-2 text-[12px] text-[#69718C] mb-3">
            <button type="button" onClick={() => navigate(-1)} className="w-7 h-7 rounded-lg border border-[#ECEEF6] grid place-items-center text-[#4C5577] hover:bg-white" aria-label="Back">
              <ChevronLeft size={14} />
            </button>
            <Link to="/admin/dashboard" className="hover:text-[#1E2340]">Settings</Link>
            <ChevronRight size={12} className="text-[#B0B6CE]" />
            <span className="font-semibold text-[#1E2340]">White Label</span>
          </nav>

          {/* TITLE + ACTIONS */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E2340] leading-tight">White Label</h1>
              <p className="text-[12px] text-[#69718C] mt-0.5">Customize the platform with your brand identity. Changes will reflect across the rider and user applications.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D9DDF0] rounded-xl text-[13px] text-[#4C5577] font-semibold hover:bg-[#F5F7FB]"
              >
                <RefreshCw size={13} /> Reset
              </button>
              <button
                type="button"
                onClick={save}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#6A5ACD] text-white rounded-xl text-[13px] font-bold hover:bg-[#5C4CC4]"
              >
                <Save size={14} /> Save Changes
              </button>
            </div>
          </div>

          {/* MAIN ROW: Brand Settings + Preview */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
            {/* BRAND SETTINGS */}
            <SectionCard
              className="xl:col-span-7"
              title="Brand Settings"
              subtitle="Configure your brand identity"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* LEFT col */}
                <div className="space-y-3">
                  <div>
                    <FieldLabel required>Brand Name</FieldLabel>
                    <TextInput value={state.brandName} onChange={set("brandName")} />
                  </div>
                  <div>
                    <FieldLabel>Tagline (Optional)</FieldLabel>
                    <TextInput value={state.tagline} onChange={set("tagline")} />
                  </div>
                  <div>
                    <FieldLabel>Website URL (Optional)</FieldLabel>
                    <TextInput value={state.websiteUrl} onChange={set("websiteUrl")} placeholder="https://example.com" />
                  </div>
                  <div>
                    <FieldLabel>Primary Color</FieldLabel>
                    <ColorInput value={state.primaryColor} onChange={set("primaryColor")} />
                  </div>
                  <div>
                    <FieldLabel>Secondary Color</FieldLabel>
                    <ColorInput value={state.secondaryColor} onChange={set("secondaryColor")} />
                  </div>
                </div>

                {/* RIGHT col */}
                <div className="space-y-3">
                  <div>
                    <FieldLabel required>Logo (Light Background)</FieldLabel>
                    <ImageUploader
                      id="logoLight"
                      value={state.logoLight}
                      onChange={set("logoLight")}
                      onClear={() => set("logoLight")("")}
                      help="Recommended size: 512 x 512 px (PNG, JPG)"
                      bg="bg-white"
                    />
                  </div>
                  <div>
                    <FieldLabel required>Logo (Dark Background)</FieldLabel>
                    <ImageUploader
                      id="logoDark"
                      value={state.logoDark}
                      onChange={set("logoDark")}
                      onClear={() => set("logoDark")("")}
                      help="Recommended size: 512 x 512 px (PNG, JPG)"
                      bg="bg-[#0F0A2E]"
                    />
                  </div>
                  <div className="grid grid-cols-[80px_1fr] gap-3 items-start">
                    <div>
                      <FieldLabel required>Favicon</FieldLabel>
                      <ImageUploader
                        id="favicon"
                        value={state.favicon}
                        onChange={set("favicon")}
                        onClear={() => set("favicon")("")}
                        aspect="h-[64px]"
                      />
                    </div>
                    <div className="pt-5">
                      <p className="text-[11px] font-semibold text-[#4C5577]">Favicon / App Icon</p>
                      <p className="text-[10.5px] text-[#8D93AD] mt-0.5">Recommended size: 512 x 512 px (PNG, ICO)</p>
                    </div>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* PREVIEW */}
            <SectionCard
              className="xl:col-span-5"
              title="Preview"
              subtitle="See how your brand will appear in the platform"
              action={
                <div className="inline-flex items-center bg-[#F5F7FB] border border-[#ECEEF6] rounded-xl p-0.5">
                  {[
                    { id: "login", label: "Login Screen" },
                    { id: "rider", label: "Rider App" },
                    { id: "user",  label: "User App" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPreviewTab(t.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                        previewTab === t.id
                          ? "bg-[#6A5ACD] text-white shadow"
                          : "text-[#4C5577] hover:text-[#1E2340]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              }
            >
              {previewTab === "login" ? <LoginPreview state={state} /> : <AppPreview state={state} kind={previewTab} />}
            </SectionCard>
          </div>

          {/* BOTTOM ROW: Application Settings + Email Branding + Footer Settings */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 mt-4">
            {/* APPLICATION SETTINGS */}
            <SectionCard
              className="xl:col-span-4"
              title="Application Settings"
              subtitle="Select where you want to apply your brand"
            >
              <ul className="space-y-3.5">
                <li><Checkbox checked={state.applyTo.rider} onChange={setApplyTo("rider")} title="Rider Application" subtitle="Apply branding to rider mobile application" /></li>
                <li><Checkbox checked={state.applyTo.user}  onChange={setApplyTo("user")}  title="User Application"  subtitle="Apply branding to user mobile application" /></li>
                <li><Checkbox checked={state.applyTo.web}   onChange={setApplyTo("web")}   title="Web Portal"        subtitle="Apply branding to admin web portal" /></li>
                <li><Checkbox checked={state.applyTo.email} onChange={setApplyTo("email")} title="Email Templates"   subtitle="Apply branding to email communications" /></li>
              </ul>
            </SectionCard>

            {/* EMAIL BRANDING */}
            <SectionCard
              className="xl:col-span-4"
              title="Email Branding"
              subtitle="Customize email communication"
            >
              <div className="space-y-3">
                <div>
                  <FieldLabel>From Name</FieldLabel>
                  <TextInput value={state.emailFromName} onChange={set("emailFromName")} />
                </div>
                <div>
                  <FieldLabel>From Email</FieldLabel>
                  <TextInput value={state.emailFromEmail} onChange={set("emailFromEmail")} />
                </div>
                <div>
                  <FieldLabel>Email Header Logo</FieldLabel>
                  <ImageUploader
                    id="emailLogo"
                    value={state.emailLogo}
                    onChange={set("emailLogo")}
                    onClear={() => set("emailLogo")("")}
                    aspect="h-[64px]"
                    help="Recommended size: 600 x 200 px (PNG, JPG)"
                  />
                </div>
              </div>
            </SectionCard>

            {/* FOOTER SETTINGS */}
            <SectionCard
              className="xl:col-span-4"
              title="Footer Settings"
              subtitle="Customize footer content"
            >
              <div className="space-y-3">
                <div>
                  <FieldLabel>Footer Text</FieldLabel>
                  <TextInput value={state.footerText} onChange={set("footerText")} />
                </div>
                <div>
                  <FieldLabel>Privacy Policy URL</FieldLabel>
                  <TextInput value={state.privacyUrl} onChange={set("privacyUrl")} />
                </div>
                <div>
                  <FieldLabel>Terms &amp; Conditions URL</FieldLabel>
                  <TextInput value={state.termsUrl} onChange={set("termsUrl")} />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <Toggle checked={state.showSocial} onChange={set("showSocial")} label="Show Social Media Links" />
                  <div className="flex items-center gap-2 text-[#4C5577]">
                    <a href="#" className="w-7 h-7 grid place-items-center rounded-full border border-[#ECEEF6] hover:text-[#6A5ACD]"><Facebook size={12} /></a>
                    <a href="#" className="w-7 h-7 grid place-items-center rounded-full border border-[#ECEEF6] hover:text-[#6A5ACD]"><Twitter size={12} /></a>
                    <a href="#" className="w-7 h-7 grid place-items-center rounded-full border border-[#ECEEF6] hover:text-[#6A5ACD]"><Linkedin size={12} /></a>
                    <a href="#" className="w-7 h-7 grid place-items-center rounded-full border border-[#ECEEF6] hover:text-[#6A5ACD]"><Instagram size={12} /></a>
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>

          {/* CUSTOM CSS */}
          <SectionCard
            className="mt-4"
            title="Custom CSS (Advanced)"
            subtitle="Add custom CSS to further customize the platform"
            action={
              <button
                type="button"
                onClick={() => setShowCssPreview((v) => !v)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#D9DDF0] text-[12px] text-[#4C5577] font-medium hover:bg-[#F5F7FB]"
              >
                {showCssPreview ? <EyeOff size={12} /> : <Eye size={12} />}
                <Code2 size={12} className="text-[#6A5ACD]" />
                {showCssPreview ? "Hide Preview" : "Preview CSS"}
              </button>
            }
          >
            <div className="rounded-xl border border-[#ECEEF6] overflow-hidden grid grid-cols-1">
              <div className="flex">
                <div className="bg-[#F5F7FB] text-[#8D93AD] text-[11px] py-3 px-3 text-right select-none border-r border-[#ECEEF6] min-w-[40px] font-mono tabular-nums">
                  {state.customCss.split("\n").map((_, i) => <div key={i}>{i + 1}</div>)}
                </div>
                <textarea
                  value={state.customCss}
                  onChange={(e) => set("customCss")(e.target.value)}
                  spellCheck={false}
                  className="flex-1 bg-[#FAFBFE] text-[12px] font-mono text-[#1E2340] p-3 focus:outline-none resize-y min-h-[100px]"
                />
              </div>
            </div>
            {showCssPreview ? (
              <div className="mt-3 p-3 rounded-xl border border-dashed border-[#D9DDF0] text-[11px] text-[#4C5577] bg-[#FAFBFE]">
                <p className="font-semibold text-[#1E2340] mb-1 inline-flex items-center gap-1"><ImageIcon size={12} /> Preview output</p>
                <pre className="whitespace-pre-wrap font-mono leading-4 text-[11px]">{state.customCss || "/* nothing to preview */"}</pre>
              </div>
            ) : null}
          </SectionCard>
        </div>
      </main>
    </div>
  )
}
