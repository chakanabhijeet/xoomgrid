import { site, contactData } from "@/lib/data";

function Card({ icon, label, children, href }) {
  const body = (
    <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 bg-white transition hover:border-[var(--brand)] hover:shadow-md">
      <div className="h-11 w-11 shrink-0 rounded-lg bg-red-50 text-xl flex items-center justify-center">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
        <p className="mt-0.5 text-sm sm:text-base font-medium text-slate-800 break-words leading-relaxed">{children}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    body
  );
}

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Card icon="📧" label="Email" href={`mailto:${site.email}`}>
          {site.email}
        </Card>
        <Card icon="📞" label="Phone" href={`tel:${site.phone.replace(/\s/g, "")}`}>
          {site.phone}
        </Card>
        <Card
          icon="💬"
          label="WhatsApp"
          href={`https://wa.me/${contactData.whatsapp}?text=${encodeURIComponent(
            "Hi XoomGrid, I would like to discuss a project."
          )}`}
        >
          Chat with us directly
        </Card>
        <Card icon="📍" label="Location">
          {site.location}
        </Card>
        <Card icon="🕒" label="Working Hours">
          {contactData.hours}
        </Card>
      </div>

      {/* What happens next */}
      <div className="p-6 rounded-2xl bg-slate-950 text-white border border-slate-800">
        <h3 className="text-lg font-bold">What happens next?</h3>
        <ol className="mt-5 space-y-5">
          {contactData.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="h-7 w-7 shrink-0 rounded-full bg-[var(--brand)] text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-sm">{s.title}</p>
                <p className="text-sm text-slate-400">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}