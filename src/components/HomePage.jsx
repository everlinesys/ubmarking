"use client";

import React, { useState } from "react";
import { Search, CheckCircle2, FileText, Activity, Loader2, ChevronDown } from "lucide-react";

const STANDARDS = [
  { id: "1", label: "ISO 9001:2015" },
  { id: "2", label: "ISO 14001:2015" },
  { id: "3", label: "ISO 22000:2018" },
  { id: "34", label: "ISO 22222:2005" }, // Added from your payload
  { id: "41", label: "ISO 27001:2022" },
  // ... include other standards here
];

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    certificate_number: "",
    standards: "",
  });

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!formData.certificate_number || !formData.standards) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Get CSRF token from page
      const pageRes = await fetch("https://ubmarking.com/verify-cerificate");
      const html = await pageRes.text();

      const csrfMatch = html.match(/name="csrfmiddlewaretoken" value="(.*?)"/);
      const csrfToken = csrfMatch ? csrfMatch[1] : "";

      // Step 2: Send FORM DATA (NOT JSON)
      const formBody = new URLSearchParams();
      formBody.append("csrfmiddlewaretoken", csrfToken);
      formBody.append("certificate_number", formData.certificate_number);
      formBody.append("standards", formData.standards);

      const response = await fetch("https://ubmarking.com/verify-cerificate", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody,
      });

      const resultHtml = await response.text();

      console.log(resultHtml); // you'll get full HTML page

    } catch (error) {
      console.error(error);
      alert("Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <section className="relative bg-white py-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/40 -skew-x-12 translate-x-32 z-0" />

        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-6 uppercase tracking-wider">
              Global Compliance Authority
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.05] mb-6">
              Empowering Excellence Through <span className="text-blue-700">Standards.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              Universal Benchmarking Limited provides independent certification services across international ISO standards.
            </p>
          </div>

          {/* Verification Form Card */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100 relative">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 shadow-inner">
                <Search size={24} />
              </div>
              <h3 className="text-2xl font-bold">Verify Certificate</h3>
            </div>

            <form onSubmit={handleVerify} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
                  Select ISO Standard
                </label>
                <div className="relative">
                  <select
                    required
                    value={formData.standards}
                    onChange={(e) => setFormData({ ...formData, standards: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none appearance-none font-medium transition-all"
                  >
                    <option value="">-- Choose Standard --</option>
                    {STANDARDS.map((std) => (
                      <option key={std.id} value={std.id}>
                        {std.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">
                  Certificate Number (UID)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UBML-9001-2024-XXXX"
                  value={formData.certificate_number}
                  onChange={(e) => setFormData({ ...formData, certificate_number: e.target.value })}
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-medium transition-all"
                />
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 disabled:bg-slate-400 transition-all shadow-lg flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : "Verify Credential"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}