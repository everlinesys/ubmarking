export default function StandardsGrid() {
  const standards = [
    { code: "ISO 9001:2015", name: "Quality Management", category: "General" },
    { code: "ISO 45001", name: "Occupational Health & Safety", category: "Safety" },
    { code: "HACCP", name: "Food Safety Management", category: "Food" },
    { code: "CE Marking", name: "Product Conformity", category: "Industrial" },
    { code: "CMMI Compliance", name: "Process Improvement", category: "Software" },
    { code: "ISO 22000", name: "Food Chain Safety", category: "Food" },
  ];

  return (
    <div className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-extrabold mb-2 text-slate-900">Regulatory Standards</h2>
            <p className="text-slate-500 italic">Browse our catalog of certification frameworks.</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold">All</button>
            <button className="px-4 py-2 bg-white text-slate-400 text-sm font-bold hover:text-slate-900">Safety</button>
            <button className="px-4 py-2 bg-white text-slate-400 text-sm font-bold hover:text-slate-900">Industrial</button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {standards.map((s) => (
            <div key={s.code} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-blue-300 transition-all cursor-pointer shadow-sm group">
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded mb-4 inline-block">{s.category}</span>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{s.code}</h3>
              <p className="text-slate-500 text-sm mb-6">{s.name}</p>
              <div className="flex items-center text-xs font-bold text-slate-900 group-hover:gap-2 transition-all">
                LEARN MORE <span className="opacity-0 group-hover:opacity-100">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}