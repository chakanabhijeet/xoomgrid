export default function ServiceCard({ title, desc, icon }) {
  return (
    <div className="p-6 rounded-xl border border-slate-200 bg-white hover:shadow-lg hover:-translate-y-1 transition">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{desc}</p>
    </div>
  );
}