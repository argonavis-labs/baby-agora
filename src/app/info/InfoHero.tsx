import Image from "next/image";
import Link from "next/link";
import { getTenant } from "@/lib/tenant";
import info from "@/data/syndicate/info.json";

interface InfoLink {
  title: string;
  url: string;
  description: string;
  image?: string;
}

export default function InfoHero() {
  const tenant = getTenant();
  const pageConfig = tenant.pages.info;
  const infoData = info as { links: InfoLink[] };

  return (
    <section className="py-6 sm:py-8">
      <div className="flex flex-col lg:flex-row lg:items-start gap-8">
        {/* Left: Title and Description */}
        <div className="flex-1">
          <h1 className="text-3xl sm:text-4xl font-black text-primary mb-3 leading-tight max-w-md">
            Welcome to Syndicate Network Collective
          </h1>
          <p className="text-secondary text-sm sm:text-base leading-relaxed max-w-lg mb-4">
            {pageConfig.description}
          </p>
          <Link 
            href="#disclosures"
            className="inline-flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M8 5V8.5M8 11V11.01" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            View Syndicate DUNA Member Disclosures
          </Link>
        </div>

        {/* Right: Info Cards */}
        <div className="flex gap-3 flex-shrink-0">
          {infoData.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-24 group"
            >
              <div className="aspect-square rounded-xl border border-line bg-neutral overflow-hidden mb-2 group-hover:shadow-md transition-shadow">
                {link.image && (
                  <Image
                    src={link.image}
                    alt=""
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <p className="text-xs text-primary font-medium leading-tight">
                {link.title}
              </p>
            </a>
          ))}
          <Link
            href="/document-archive"
            className="block w-24 group"
          >
            <div className="aspect-square rounded-xl border border-line bg-neutral overflow-hidden mb-2 group-hover:shadow-md transition-shadow flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-tertiary">
                <path d="M8 6H24V26H8V6Z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M12 12H20M12 16H20M12 20H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <p className="text-xs text-primary font-medium leading-tight">
              Document Archive*
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}


