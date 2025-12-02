import Image from "next/image";
import { getTenant } from "@/lib/tenant";

interface HeroProps {
  page: "home" | "proposals" | "delegates" | "forums" | "info";
}

export default function Hero({ page }: HeroProps) {
  const tenant = getTenant();
  const pageConfig = tenant.pages[page];

  return (
    <section className="py-6 sm:py-8">
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-xl">
          <h1 className="text-2xl sm:text-3xl font-black text-primary mb-2 leading-tight">
            {pageConfig.title}
          </h1>
          <p className="text-secondary text-sm sm:text-base leading-relaxed">
            {pageConfig.description}
          </p>
        </div>
        <div className="hidden md:block flex-shrink-0">
          <Image
            src={tenant.assets.hero}
            alt=""
            width={300}
            height={120}
            className="h-24 w-auto rounded-lg"
          />
        </div>
      </div>
    </section>
  );
}
