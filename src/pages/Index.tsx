import { useState } from "react";
import { Eye, EyeOff, User, ArrowLeft, ShieldCheck, Shield, BarChart3, SlidersHorizontal, Users, Link2 } from "lucide-react";
import elinaLogo from "@/assets/elina-logo.png";

const features = [
  { icon: ShieldCheck, label: "Secure at scale" },
  { icon: Shield, label: "Authorize usage" },
  { icon: BarChart3, label: "Get real-time insights" },
  { icon: SlidersHorizontal, label: "Increase data control" },
  { icon: Users, label: "Coordinate across Teams" },
  { icon: Link2, label: "Connect critical system" },
];

const Index = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "'Nunito', sans-serif" }}>
      {/* Header */}
      <div className="w-full py-3 px-4 flex items-center" style={{ backgroundColor: "#f5f5f5" }}>
        <button
          className="w-10 h-10 rounded-full flex items-center justify-center text-white"
          style={{ backgroundColor: "rgb(9, 41, 129)" }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1
          className="flex-1 text-center pr-10"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "32px",
            color: "rgb(9, 41, 129)",
            letterSpacing: "2px",
          }}
        >
          ELINA ISMS PORTAL
        </h1>
      </div>

      {/* Main Content */}
      <div
        className="flex-1 flex relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0a1e6e 0%, #1345a8 30%, #1976d2 60%, #2196f3 100%)",
        }}
      >
        {/* Subtle world map pattern overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.06,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Cdefs%3E%3Cpattern id='g' width='80' height='80' patternUnits='userSpaceOnUse'%3E%3Ccircle cx='40' cy='40' r='1.5' fill='white'/%3E%3Ccircle cx='20' cy='20' r='1' fill='white'/%3E%3Ccircle cx='60' cy='15' r='1.2' fill='white'/%3E%3Ccircle cx='10' cy='55' r='0.8' fill='white'/%3E%3Ccircle cx='70' cy='60' r='1' fill='white'/%3E%3Ccircle cx='35' cy='70' r='0.7' fill='white'/%3E%3Ccircle cx='50' cy='30' r='1.3' fill='white'/%3E%3Ccircle cx='25' cy='45' r='0.9' fill='white'/%3E%3Ccircle cx='65' cy='40' r='1.1' fill='white'/%3E%3C/pattern%3E%3C/defs%3E%3Crect fill='url(%23g)' width='800' height='400'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Left Features */}
        <div className="hidden md:flex flex-1 items-center justify-center px-8 relative z-10">
          <div className="grid grid-cols-2 gap-x-16 gap-y-12 max-w-md">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center text-center gap-3">
                <div className="w-14 h-14 rounded-xl border border-white/30 flex items-center justify-center">
                  <Icon size={28} color="white" strokeWidth={1.5} />
                </div>
                <span className="text-white text-sm font-medium" style={{ fontSize: "13px" }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Login Card */}
        <div className="flex items-center justify-center px-6 py-8 w-full md:w-auto md:pr-16 relative z-10">
          <div
            className="w-full max-w-[380px] rounded-lg shadow-2xl"
            style={{ backgroundColor: "#fff", padding: "28px 30px 22px" }}
          >
            {/* Logo */}
            <div className="flex justify-center mb-3">
              <img src={elinaLogo} alt="ELiNA Logo" className="h-14 object-contain" />
            </div>

            {/* Using Email Id */}
            <p
              className="text-center mb-4 font-bold"
              style={{ fontSize: "15px", color: "rgb(9, 41, 129)" }}
            >
              Using Email Id
            </p>

            {/* Email */}
            <div className="relative mb-3">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pr-10 pl-3 py-2 text-sm outline-none bg-transparent"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "14px",
                  color: "rgb(33, 37, 41)",
                  borderBottom: "1px solid #ced4da",
                  lineHeight: "28px",
                }}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <User size={18} />
              </span>
            </div>

            {/* Password */}
            <div className="relative mb-3">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pr-10 pl-3 py-2 text-sm outline-none bg-transparent"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontSize: "14px",
                  color: "rgb(33, 37, 41)",
                  borderBottom: "1px solid #ced4da",
                  lineHeight: "28px",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* OR Divider */}
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-gray-200" />
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                style={{ backgroundColor: "#5c2d91" }}
              >
                OR
              </span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Signin Using OTP */}
            <div className="text-center mb-3">
              <a
                href="#"
                className="text-sm font-bold hover:opacity-80"
                style={{ color: "rgb(9, 41, 129)", fontSize: "14px" }}
              >
                Signin Using OTP
              </a>
            </div>

            {/* Remember Me */}
            <label className="flex items-center gap-2 mb-4 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded accent-[rgb(9,41,129)]"
              />
              <span style={{ fontSize: "14px", color: "rgb(33, 37, 41)" }}>Remember Me</span>
            </label>

            {/* Sign In */}
            <button
              className="w-full py-2.5 rounded text-white font-bold text-sm tracking-wider hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "rgb(9, 41, 129)" }}
            >
              SIGN IN
            </button>

            {/* Footer Links */}
            <div className="flex justify-center gap-1 mt-4 flex-wrap">
              {["Forgot Password", "Privacy Policy", "FAQ"].map((text, i) => (
                <span key={text} className="flex items-center">
                  {i > 0 && <span className="mx-1 text-gray-400">|</span>}
                  <a href="#" className="text-xs hover:underline" style={{ color: "rgb(9, 41, 129)" }}>
                    {text}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div
        className="w-full py-2 text-center"
        style={{
          background: "linear-gradient(135deg, #0a1e6e 0%, #1345a8 100%)",
          fontSize: "12px",
          color: "rgba(255,255,255,0.7)",
        }}
      >
        ISMS-Intervention Service Management System
      </div>
    </div>
  );
};

export default Index;
