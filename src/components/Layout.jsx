import { useState } from "react";
import { ShieldCheck, Menu, X, Globe, Search, ChevronDown } from "lucide-react";

export default function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen min-w-[100vw] bg-slate-50 font-sans text-slate-900">
      {/* Top Govt Utility Bar */}
      <div className="bg-slate-900 text-white py-2 px-6 md:px-12 flex justify-between items-center text-[11px] font-medium tracking-wide">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            Official Certificate Verification Body Portal
          </span>
        </div>
        <div className="hidden md:flex gap-6 items-center opacity-80">
          <button className="flex items-center gap-1 hover:opacity-100"><Globe size={14}/> English</button>
          <a href="/contact" className="hover:opacity-100">Help Center</a>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-blue-700 p-2 rounded-lg shadow-blue-200 shadow-lg">
              <ShieldCheck className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight leading-none text-slate-900">
                UB<span className="text-blue-700">LIMITED</span>
              </h1>
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-tighter">Universal Benchmarking</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {["Home", "Standards", "Verification", "Publications", "Contact"].map((item) => (
              <a key={item} href={`/${item.toLowerCase()}`} className="text-sm font-semibold text-slate-600 hover:text-blue-700 transition-colors">
                {item}
              </a>
            ))}
            <button className="bg-slate-900 text-white px-5 py-2 rounded-md text-sm font-bold hover:bg-blue-700 transition-all shadow-md">
              Verify Now
            </button>
          </nav>

          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>{children}</main>

      {/* Modern Govt Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 px-6 md:px-12 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white font-bold mb-4 italic">UBML</h3>
            <p className="text-sm leading-relaxed">
              An independent and impartial certification body focusing on performance measurement, analysis, and management systems.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Core Standards</h4>
            <ul className="text-sm space-y-2">
              <li>ISO 9001:2015</li>
              <li>ISO 45001 Certification</li>
              <li>HACCP Compliance</li>
              <li>CE Marking</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="text-sm space-y-2">
              <li>Search Registry</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Accreditation</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Location</h4>
            <p className="text-sm">Registrar of Companies<br/>United Kingdom Agency</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 text-center text-xs">
          © 2024 Universal Benchmarking Limited. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}