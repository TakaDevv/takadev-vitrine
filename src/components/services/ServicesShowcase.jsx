import { Cloud, Globe, Lock, PenTool, ShieldCheck, Smartphone, Sparkles, TrendingUp } from "lucide-react";

// Hero visual of the services page: six expertises around one hub, each tile a tiny
// interface. Solid hex colours only (no opacity modifiers), so older browsers draw it too.

function Tile({ icon: Icon, label, className = "", delay = "0s", children }) {
  return (
    <div className={`parallax sm:absolute ${className}`} style={{ "--depth": 1.2 }}>
      <div
        className="hero-float w-full rounded-[16px] border border-[#d5dfef] bg-white p-3 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.75)]"
        style={{ "--float-delay": delay }}
      >
        <p className="flex items-center gap-2 text-[0.78rem] font-bold text-[#0b1630]">
          <span className="grid size-6 place-items-center rounded-md bg-[#2563eb] text-white">
            <Icon aria-hidden="true" size={13} strokeWidth={2.2} />
          </span>
          {label}
        </p>
        <div className="mt-2.5">{children}</div>
      </div>
    </div>
  );
}

export default function ServicesShowcase() {
  return (
    <div aria-hidden="true" className="relative mx-auto grid w-full max-w-[34rem] grid-cols-2 gap-3 sm:block sm:aspect-[6/5]">
      {/* Glow and connectors behind the tiles */}
      <div className="parallax absolute inset-0 hidden sm:block" style={{ "--depth": 0.3 }}>
        <div className="absolute top-1/2 left-1/2 size-[70%] -translate-1/2 rounded-full bg-[radial-gradient(circle,#1e3a8a_0%,#0b1630_70%)]" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          {["M50 50 L18 16", "M50 50 L82 14", "M50 50 L12 52", "M50 50 L88 52", "M50 50 L20 88", "M50 50 L80 88"].map((path) => (
            <path key={path} className="dm-flow" d={path} stroke="#3b82f6" strokeWidth="0.35" strokeDasharray="1.6 1.6" fill="none" />
          ))}
        </svg>
      </div>

      {/* Hub */}
      <div className="parallax absolute top-1/2 left-1/2 hidden -translate-1/2 sm:block" style={{ "--depth": 0.6 }}>
        <div className="grid size-32 place-items-center rounded-[28px] border border-[#3b82f6] bg-[#12224a] text-center shadow-[0_0_0_10px_#0e1b3a,0_0_60px_#1d4ed8]">
          <div>
            <p className="font-display text-lg font-extrabold tracking-[0.06em] text-white">TAKADEV</p>
            <p className="mt-1 font-mono text-[0.62rem] tracking-[0.12em] text-[#93c5fd] uppercase">10 expertises</p>
          </div>
        </div>
      </div>

      <Tile icon={Globe} label="Développement web" className="sm:top-[2%] sm:left-0 sm:w-[36%]" delay="0s">
        <div className="overflow-hidden rounded-md border border-[#e3e8f0]">
          <div className="flex gap-1 bg-[#f1f4f9] px-1.5 py-1">
            <span className="size-1.5 rounded-full bg-[#fca5a5]" />
            <span className="size-1.5 rounded-full bg-[#fde68a]" />
            <span className="size-1.5 rounded-full bg-[#86efac]" />
          </div>
          <div className="space-y-1 p-1.5">
            <span className="block h-4 rounded-sm bg-[#0b1630]" />
            <div className="grid grid-cols-3 gap-1">
              <span className="h-3 rounded-sm bg-[#dbeafe]" />
              <span className="h-3 rounded-sm bg-[#dbeafe]" />
              <span className="h-3 rounded-sm bg-[#2563eb]" />
            </div>
          </div>
        </div>
      </Tile>

      <Tile icon={Smartphone} label="Applications mobiles" className="sm:top-0 sm:right-0 sm:w-[34%]" delay="-2s">
        <div className="flex items-end gap-2">
          <span className="block h-14 w-8 rounded-[8px] border-[3px] border-[#0b1630] bg-[#dbeafe] p-0.5">
            <span className="block h-3 rounded-sm bg-[#2563eb]" />
            <span className="mt-0.5 block h-1.5 rounded-sm bg-white" />
            <span className="mt-0.5 block h-1.5 rounded-sm bg-white" />
          </span>
          <span className="space-y-1">
            <span className="block rounded-full bg-[#0b1630] px-2 py-0.5 text-[0.6rem] font-semibold text-white">Android</span>
            <span className="block rounded-full bg-[#0b1630] px-2 py-0.5 text-[0.6rem] font-semibold text-white">iOS</span>
          </span>
        </div>
      </Tile>

      <Tile icon={PenTool} label="UI/UX Design" className="sm:top-[41%] sm:left-0 sm:w-[28%]" delay="-4s">
        <div className="flex gap-1">
          {["#0b1630", "#2563eb", "#60a5fa", "#dbeafe"].map((color) => (
            <span key={color} className="h-5 flex-1 rounded-sm border border-[#e3e8f0]" style={{ background: color }} />
          ))}
        </div>
        <span className="mt-1.5 block h-2 w-3/4 rounded-full bg-[#c9d6ee]" />
      </Tile>

      <Tile icon={Cloud} label="Cloud & hébergement" className="sm:top-[41%] sm:right-0 sm:w-[30%]" delay="-1s">
        <div className="space-y-1">
          {["web-01", "api-01"].map((server) => (
            <p key={server} className="flex items-center gap-1.5 rounded-sm bg-[#f1f4f9] px-1.5 py-0.5 font-mono text-[0.6rem] text-[#0b1630]">
              <span className="dm-blink size-1.5 rounded-full bg-[#10b981]" />
              {server}
            </p>
          ))}
        </div>
      </Tile>

      <Tile icon={ShieldCheck} label="Cybersécurité" className="sm:bottom-0 sm:left-[4%] sm:w-[32%]" delay="-3s">
        <p className="flex items-center gap-2 rounded-md bg-[#ecfdf5] px-2 py-1.5 text-[0.65rem] font-semibold text-[#047857]">
          <Lock aria-hidden="true" size={13} />
          Accès sécurisé
        </p>
      </Tile>

      <Tile icon={Sparkles} label="Data & IA" className="sm:right-[2%] sm:bottom-[2%] sm:w-[34%]" delay="-5s">
        <div className="flex h-10 items-end gap-1">
          {[40, 65, 50, 85, 60, 95].map((height, index) => (
            <span
              key={index}
              className={`hero-bar hero-bar-live flex-1 rounded-t-[2px] ${index === 5 ? "bg-[#2563eb]" : "bg-[#93c5fd]"}`}
              style={{ height: `${height}%`, "--d": `${900 + index * 80}ms` }}
            />
          ))}
          <TrendingUp aria-hidden="true" size={14} className="mb-auto text-[#2563eb]" />
        </div>
      </Tile>
    </div>
  );
}
