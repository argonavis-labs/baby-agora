import info from "@/data/syndicate/info.json";
import { getTenant } from "@/lib/tenant";

interface InfoSection {
  id: string;
  title: string;
  content: string;
}

interface InfoData {
  about: string;
  sections: InfoSection[];
}

export default function InfoContent() {
  const tenant = getTenant();
  const infoData = info as InfoData;

  return (
    <div className="space-y-6">
      {/* Roadmap Section Title */}
        <h2 className="text-xl font-black text-primary">
        Syndicate Network Collective Roadmap
      </h2>

      {/* About Card with Timeline */}
      <div className="bg-neutral border border-line rounded-xl p-6">
        <h3 className="text-base font-semibold text-primary mb-4">
          About {tenant.organization.title}
        </h3>
        
        <div className="text-sm text-secondary leading-relaxed space-y-3 mb-6">
          {infoData.about.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* Timeline Item */}
        <div className="flex items-start gap-4 pt-4 border-t border-line">
          <div className="w-10 h-10 rounded-full bg-wash flex items-center justify-center flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-tertiary">
              <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M7 10L9 12L13 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-primary mb-1">November 3, 2025</h4>
            <p className="text-sm text-secondary">
              Token governance is live, with a temp-check and tax reporting intake (via Cowrie – Administrator Services tooling) completed upon passage of the governance proposal.
            </p>
          </div>
        </div>
      </div>

      {/* Additional Sections */}
      {infoData.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="bg-neutral border border-line rounded-xl p-6"
        >
          <h3 className="text-base font-semibold text-primary mb-4">
            {section.title}
          </h3>
          <div className="text-sm text-secondary leading-relaxed whitespace-pre-line">
            {section.content}
          </div>
        </section>
      ))}
    </div>
  );
}
