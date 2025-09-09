import React, { useState } from "react";
import { Mail, Lock, Boxes, Wrench, ShieldCheck, QrCode, LogIn, KeyRound, Home, Phone } from "lucide-react";

export default function PowerlinkPortalMock() {
  const [tab, setTab] = useState<"stock" | "warranty" | "parts">("stock");
  const [agree, setAgree] = useState(false);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 to-slate-100 text-slate-800">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        {/* Brand / Story Panel with background image */}
        <div
          className="relative flex min-h-[40vh] flex-1 items-end justify-start overflow-hidden bg-slate-900 p-8 lg:min-h-screen lg:p-12 bg-cover bg-center"
          style={{ backgroundImage: "url('portal bg.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a3acc] via-[#0a1a3a99] to-[#0e3a7bcc]" />

          {/* Top-right nav */}
          <div className="absolute right-6 top-6 z-20 flex items-center gap-3">
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur hover:bg-white/20"><Home size={14}/> Home</a>
            <a href="#" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur hover:bg-white/20"><Phone size={14}/> Contact us</a>
          </div>

          <div className="relative z-10 max-w-xl text-white">
            <img src="7d43674c-c1f0-4fc6-ad09-9080273395da.png" alt="Powerlink Logo" className="mb-6 h-16 w-auto" />
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
              <ShieldCheck size={14} /> Trusted Partner Portal
            </div>
            <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              PowerLink Online Portal
            </h1>
            <p className="mt-3 text-sm/relaxed text-white/80 sm:text-base">
              Access live stock, submit warranty & service enquiries, and manage parts requests — all in one secure place.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-sm text-white/85 sm:max-w-md">
              <li className="flex items-center gap-2"><Boxes size={16}/> Live Stock Lookup</li>
              <li className="flex items-center gap-2"><Wrench size={16}/> Service & Warranty</li>
              <li className="flex items-center gap-2"><QrCode size={16}/> QR Asset Linking</li>
              <li className="flex items-center gap-2"><ShieldCheck size={16}/> Secure SSO Ready</li>
            </ul>
          </div>
        </div>

        {/* Form Panel */}
        <div className="flex w-full flex-1 items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-md">
            {/* Logo + Heading */}
            <div className="mb-6">
              <div className="text-sm font-semibold tracking-wider text-slate-500">Powerlink Australia Support System</div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">Select and Sign in to your portal</h2>
              <p className="mt-1 text-sm text-slate-500">Use your Login details to continue.</p>
            </div>

            {/* Tabs */}
            <div className="mb-5 flex rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
              <button
                onClick={() => setTab("stock")}
                className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  tab === "stock" ? "bg-[#020da5] text-white" : "text-slate-600 hover:text-slate-900"
                }`}
                aria-pressed={tab === "stock"}
              >
                Stock Enquiries
              </button>
              <button
                onClick={() => setTab("warranty")}
                className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  tab === "warranty" ? "bg-[#020da5] text-white" : "text-slate-600 hover:text-slate-900"
                }`}
                aria-pressed={tab === "warranty"}
              >
                Warranty & Service
              </button>
              <button
                onClick={() => setTab("parts")}
                className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium transition ${
                  tab === "parts" ? "bg-[#020da5] text-white" : "text-slate-600 hover:text-slate-900"
                }`}
                aria-pressed={tab === "parts"}
              >
                Spare Parts
              </button>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                {/* Email */}
                <label className="block text-sm font-medium text-slate-700" htmlFor="email">Email</label>
                <div className="group relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={18} />
                  <input
                    id="email"
                    type="email"
                    defaultValue="marketing.au@powerlinkworld.com.au"
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-white px-10 py-3 text-sm outline-none ring-offset-2 transition placeholder:text-slate-400 focus:border-[#020da5] focus:ring-2 focus:ring-[#020da5]/40"
                  />
                </div>

                {/* Password */}
                <label className="mt-3 block text-sm font-medium text-slate-700" htmlFor="password">Password</label>
                <div className="group relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-50" size={18} />
                  <input
                    id="password"
                    type="password"
                    defaultValue=""
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 bg-white px-10 py-3 text-sm outline-none ring-offset-2 transition placeholder:text-slate-400 focus:border-[#020da5] focus:ring-2 focus:ring-[#020da5]/40"
                  />
                </div>

                {/* Contextual helper (changes by tab) */}
                <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                  {tab === "stock" && (
                    <p>
                      <strong className="font-semibold">Stock Enquiries:</strong> Search availability, lead times, and pricing visibility for distributors.
                    </p>
                  )}
                  {tab === "warranty" && (
                    <p>
                      <strong className="font-semibold">Warranty & Service:</strong> Submit RMA/service tickets and track job status across sites.
                    </p>
                  )}
                  {tab === "parts" && (
                    <p>
                      <strong className="font-semibold">Spare Parts:</strong> Search BOMs, request quotes, and link part orders to asset serials.
                    </p>
                  )}
                </div>

                {/* Terms */}
                <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                  />
                  <span>
                    I have read and agree with <a className="font-medium text-slate-900 underline-offset-4 hover:underline" href="#">IMS Terms and Conditions</a>.
                  </span>
                </label>

                {/* Actions */}
                <button
                  type="submit"
                  disabled={!agree}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#020da5] px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#011a70] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LogIn size={18} className="transition group-hover:translate-x-0.5"/>
                  Login
                </button>

                <div className="flex items-center justify-between text-sm">
                  <a href="#" className="inline-flex items-center gap-2 text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline"><KeyRound size={16}/> Forgot your password?</a>
                  <a href="#" className="inline-flex items-center gap-2 text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline"><QrCode size={16}/> Download QR Code</a>
                </div>
              </form>
            </div>

            {/* Footer copy */}
            <p className="mt-6 text-center text-xs text-slate-500">
              © {new Date().getFullYear()} Powerlink Australia. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
