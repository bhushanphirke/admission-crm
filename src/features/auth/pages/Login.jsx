
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../../services/config";
import logo from "../../../assets/icons/mit-shillong-logo.jpg";
import {
  Eye,
  EyeOff,
  Sun,
  Moon,
  Mail,
  LockKeyhole,
  ArrowRight,
  Leaf,
  GraduationCap,
} from "lucide-react";


function CampusIllustration() {
  return (
    <svg
      viewBox="0 0 620 390"
      className="w-full max-w-[570px] mx-auto drop-shadow-xl"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sun */}
      <circle cx="485" cy="65" r="35" fill="#FFD98A" />

      {/* Clouds */}
      <path
        d="M65 105C65 88 78 76 95 76C103 54 130 47 148 62C163 45 195 53 199 77C218 76 231 89 231 105H65Z"
        fill="#FFF2D9"
        opacity=".8"
      />

      {/* Background landscape */}
      <path
        d="M0 280C110 225 180 255 290 235C400 210 500 235 620 185V390H0V280Z"
        fill="#FFB65E"
        opacity=".45"
      />

      {/* Ground */}
      <path d="M0 325C150 295 300 310 620 285V390H0V325Z" fill="#367D58" />
      <path d="M0 348C180 320 400 345 620 310V390H0V348Z" fill="#286748" />

      {/* University building shadow */}
      <path
        d="M125 302H495V330H125V302Z"
        fill="#9C3B0B"
        opacity=".25"
      />

      {/* Main building */}
      <rect x="145" y="155" width="330" height="148" rx="4" fill="#FFF1D9" />
      <rect x="145" y="155" width="330" height="19" fill="#E8C59D" />

      {/* Roof */}
      <path d="M125 155L310 72L495 155H125Z" fill="#8E3E23" />
      <path d="M151 151L310 88L469 151H151Z" fill="#B95B31" />

      {/* Building top decoration */}
      <rect x="293" y="107" width="34" height="48" fill="#F5D8B0" />
      <path d="M287 108L310 91L333 108H287Z" fill="#FFF0D8" />

      {/* Windows */}
      {[
        [172, 190],
        [228, 190],
        [362, 190],
        [418, 190],
        [172, 248],
        [228, 248],
        [362, 248],
        [418, 248],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="32" height="42" rx="2" fill="#34516C" />
          <rect x={x + 4} y={y + 4} width="24" height="34" fill="#9ED1E2" />
          <path d={`M${x + 16} ${y + 4}V${y + 38}`} stroke="#FFF1D9" strokeWidth="3" />
          <path d={`M${x + 4} ${y + 20}H${x + 28}`} stroke="#FFF1D9" strokeWidth="3" />
        </g>
      ))}

      {/* Main entrance */}
      <rect x="281" y="230" width="58" height="73" rx="3" fill="#74422D" />
      <rect x="288" y="237" width="44" height="66" rx="2" fill="#DDA66C" />
      <circle cx="324" cy="270" r="3" fill="#FFF1D9" />

      {/* Entrance stairs */}
      <path d="M266 303H354L366 317H254L266 303Z" fill="#E5C49C" />
      <path d="M252 317H368V325H252V317Z" fill="#C49B72" />

      {/* Indian flag pole */}
      <path d="M90 115V305" stroke="#F5E9D6" strokeWidth="4" />
      <path d="M94 118H155V130H94V118Z" fill="#FF9933" />
      <path d="M94 130H155V142H94V130Z" fill="white" />
      <path d="M94 142H155V154H94V142Z" fill="#138808" />
      <circle cx="124" cy="136" r="4" stroke="#000080" strokeWidth="1.5" />

      {/* Left tree */}
      <rect x="55" y="255" width="12" height="55" rx="3" fill="#74422D" />
      <circle cx="61" cy="235" r="30" fill="#286748" />
      <circle cx="42" cy="247" r="20" fill="#3D8759" />
      <circle cx="80" cy="248" r="20" fill="#3D8759" />

      {/* Right tree */}
      <rect x="535" y="245" width="13" height="65" rx="3" fill="#74422D" />
      <circle cx="542" cy="220" r="34" fill="#286748" />
      <circle cx="518" cy="239" r="22" fill="#3D8759" />
      <circle cx="565" cy="240" r="22" fill="#3D8759" />

      {/* Small sustainable energy elements */}
      <path d="M495 293L520 285L524 305L499 312L495 293Z" fill="#234B65" />
      <path d="M499 296L519 290M501 304L521 298" stroke="#A9DCEB" strokeWidth="2" />

      {/* Small plants */}
      <path d="M112 322C105 306 109 296 119 291C124 307 120 317 112 322Z" fill="#A7D66D" />
      <path d="M112 322C117 305 129 301 136 306C130 319 122 323 112 322Z" fill="#BCE68A" />

      <path d="M463 323C456 307 461 297 471 293C475 309 471 318 463 323Z" fill="#A7D66D" />
      <path d="M463 323C468 306 481 304 488 310C481 322 473 326 463 323Z" fill="#BCE68A" />

      {/* Birds */}
      <path d="M380 67Q390 54 400 67Q410 54 420 67" stroke="#FFF0D8" strokeWidth="3" strokeLinecap="round" />
      <path d="M420 90Q428 80 436 90Q444 80 452 90" stroke="#FFF0D8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

const handleGoogleLogin = () => {
  const demoUser = {
    name: "Demo Student",
    email: "student@gmail.com",
    role: "counsellor",
  };

  localStorage.setItem("demoUser", JSON.stringify(demoUser));

  alert("Google Sign-In Successful!");

  navigate("/counsellor/dashboard");
};

const handleLogin = async (e) => {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    const body = await response.json();

    if (response.status === 400 || response.status === 401) {
      setError(body.message || "Invalid email or password");
      return;
    }

    if (response.status === 403) {
      setError("Verification email sent. Please verify.");
      return;
    }

    if (response.status === 500) {
      setError(body.message || "Server error. Please try again later.");
      return;
    }

    if (!response.ok) {
      setError(body.message || "Login failed. Please try again.");
      return;
    }

    if (body.accessToken) {
      localStorage.setItem("accessToken", body.accessToken);
    }

    if (remember) {
      localStorage.setItem("rememberMe", "true");
    } else {
      localStorage.removeItem("rememberMe");
    }

    navigate("/counsellor/dashboard");

  } catch (err) {
    setError("Unable to connect to the server. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row overflow-x-hidden">

      {/* LEFT BRANDING PANEL */}
      <section className="relative w-full lg:w-1/2 min-h-[620px] lg:min-h-screen bg-gradient-to-br from-[#FF851B] to-[#FF5A00] text-white flex flex-col px-7 py-8 sm:px-12 lg:px-14 xl:px-20">

        {/* University branding */}
        <div className="flex items-center gap-3">
          <div className="h-14 w-14 flex items-center justify-center">
  <img
    src={logo}
    alt="MIT University Shillong Logo"
    className="h-full w-full object-contain"
  />
</div>

          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              MIT University Shillong
            </h1>
            <p className="text-sm text-white/80 tracking-wide">
              Student & Faculty Portal
            </p>
          </div>
        </div>

        {/* Illustration and content */}
        <div className="flex-1 flex flex-col justify-center items-center text-center py-12 lg:py-8">

          <div className="w-full max-w-[570px]">
            <CampusIllustration />
          </div>

          <div className="max-w-[510px] mt-5">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Leaf size={19} />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                Learning for a better tomorrow
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl xl:text-[42px] leading-tight font-bold tracking-tight">
              Sustainability Centered University
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-7 text-white/85 max-w-[450px] mx-auto">
              Learn, build and grow at MIT University Shillong.
              Everything you need for campus life is just one
              sign-in away.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-5 text-xs sm:text-sm text-white/85">
          <span>Academic Year 2026–27</span>
          <span>Student & Faculty Portal</span>
        </div>
      </section>

      {/* RIGHT LOGIN PANEL */}
      <section className={`relative w-full lg:w-1/2 min-h-screen flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20 transition-colors duration-300 ${
        darkMode ? "bg-[#111827]" : "bg-white"
      }`}>

        {/* Theme toggle */}
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle theme"
          className={`absolute top-7 right-7 flex items-center gap-2 rounded-full border p-2.5 transition ${
            darkMode
              ? "border-slate-700 bg-slate-800 text-yellow-300"
              : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
          }`}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="w-full max-w-[460px]">

          {/* Heading */}
          <div className="mb-9">
            <div className={`mb-7 flex h-12 w-12 items-center justify-center rounded-xl ${
              darkMode ? "bg-orange-500/15 text-orange-400" : "bg-orange-50 text-[#FF6900]"
            }`}>
              <GraduationCap size={27} />
            </div>

            <h2 className={`text-3xl sm:text-[34px] font-bold tracking-tight ${
              darkMode ? "text-white" : "text-[#14233F]"
            }`}>
              Welcome back
            </h2>

            <p className={`mt-2 text-sm sm:text-base ${
              darkMode ? "text-slate-400" : "text-[#718096]"
            }`}>
              Sign in to access your university portal.
            </p>
          </div>

          {/* Login form */}
          <form onSubmit={handleLogin} className="space-y-6">

            {/* Email */}
            <div>
              <label className={`mb-2 block text-sm font-semibold ${
                darkMode ? "text-slate-200" : "text-[#14233F]"
              }`}>
                College Email or Student ID
              </label>

              <div className={`flex items-center gap-3 rounded-[11px] border px-4 transition focus-within:border-[#FF6900] focus-within:ring-2 focus-within:ring-orange-500/10 ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-[#F4F6FA] border-[#E1E6EF]"
              }`}>
                <Mail size={19} className={darkMode ? "text-slate-400" : "text-slate-400"} />

                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@mitshillong.edu"
                  required
                  className={`w-full bg-transparent py-4 text-sm outline-none ${
                    darkMode
                      ? "text-white placeholder:text-slate-500"
                      : "text-[#14233F] placeholder:text-slate-400"
                  }`}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className={`text-sm font-semibold ${
                  darkMode ? "text-slate-200" : "text-[#14233F]"
                }`}>
                  Password
                </label>

                <button
                  type="button"
                  className="text-sm font-semibold text-[#FF6900] hover:text-orange-700 transition"
                >
                 <Link
      to="/forgot-password"
      className="text-sm font-medium text-orange-600 hover:text-orange-700"
>
  Forgot password?
</Link>
                </button>
              </div>

              <div className={`flex items-center gap-3 rounded-[11px] border px-4 transition focus-within:border-[#FF6900] focus-within:ring-2 focus-within:ring-orange-500/10 ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-[#F4F6FA] border-[#E1E6EF]"
              }`}>
                <LockKeyhole size={19} className="text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className={`w-full bg-transparent py-4 text-sm outline-none ${
                    darkMode
                      ? "text-white placeholder:text-slate-500"
                      : "text-[#14233F] placeholder:text-slate-400"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-slate-400 hover:text-slate-600 transition"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-3 cursor-pointer w-fit">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 accent-[#FF6900] cursor-pointer"
              />

              <span className={`text-sm ${
                darkMode ? "text-slate-300" : "text-[#718096]"
              }`}>
                Keep me signed in
              </span>
            </label>

            {/* Sign in button */}
            <button
  type="submit"
  disabled={loading}
  className="group flex w-full items-center justify-center gap-2 rounded-[11px] bg-[#FF6900] py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition duration-200 hover:bg-[#EA5E00] hover:shadow-orange-500/30 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
>
  {loading ? "Signing in..." : "Sign in"}

  {!loading && (
    <ArrowRight
      size={18}
      className="transition-transform group-hover:translate-x-1"
    />
  )}
</button>
          </form>

          {error && (
  <div
    role="alert"
    className={`rounded-lg border px-4 py-3 text-sm ${
      darkMode
        ? "border-red-500/30 bg-red-500/10 text-red-300"
        : "border-red-200 bg-red-50 text-red-600"
    }`}
  >
    {error}
  </div>
)}

          {/* Divider */}
          <div className="my-8 flex items-center gap-4">
            <div className={`h-px flex-1 ${darkMode ? "bg-slate-700" : "bg-[#E1E6EF]"}`} />
            <span className={`text-[11px] font-semibold tracking-[0.14em] ${
              darkMode ? "text-slate-500" : "text-slate-400"
            }`}>
              OR CONTINUE WITH
            </span>
            <div className={`h-px flex-1 ${darkMode ? "bg-slate-700" : "bg-[#E1E6EF]"}`} />
          </div>

          {/* Google login */}
          <button
            type="button"
            className={`flex w-full items-center justify-center gap-3 rounded-[11px] border py-3.5 text-sm font-semibold transition ${
              darkMode
                ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                : "border-[#E1E6EF] text-[#14233F] hover:bg-slate-50"
            }`}

            onClick={handleGoogleLogin}
          >
            <svg viewBox="0 0 48 48" className="h-5 w-5">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 5)" />
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.7 46.98 31.62 46.98 24.55Z" />
              <path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z" transform="translate(0 5)" />
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
            </svg>
            Sign in with College Google Account
          </button>

          {/* Account activation */}
          <p className={`mt-9 text-center text-sm ${
            darkMode ? "text-slate-400" : "text-[#718096]"
          }`}>
            New student?{" "}
            <button
              type="button"
              className="font-bold text-[#FF6900] hover:text-orange-700 transition"
            >
              <Link
    to="/activate-account"
    className="font-semibold text-orange-600 hover:text-orange-700"
  >
    Activate your account
  </Link>
            </button>
          </p>

          <p className={`mt-12 text-center text-xs ${
            darkMode ? "text-slate-600" : "text-slate-400"
          }`}>
            © 2026 MIT University Shillong. All rights reserved.
          </p>

        </div>
      </section>
    </div>
  );
}
