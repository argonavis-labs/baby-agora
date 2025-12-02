"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getTenant } from "@/lib/tenant";

const navItems = [
  { href: "/proposals", label: "Proposals" },
  { href: "/forums", label: "Discussions" },
  { href: "/delegates", label: "Voters" },
  { href: "/info", label: "Info" },
];

export default function Header() {
  const pathname = usePathname();
  const tenant = getTenant();

  return (
    <header className="mx-auto max-w-[1280px] w-full px-4 sm:px-8 mt-4">
      <div className="border-line border rounded-full">
        <div className="flex h-16 items-center justify-between px-2 sm:px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src={tenant.assets.logo}
              alt={tenant.name}
              width={40}
              height={40}
              className="h-10 w-10"
            />
          </Link>

          {/* Navigation */}
          <nav className="flex items-center bg-neutral gap-1 rounded-full p-1 border border-line ">
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-wash text-primary"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Connect Wallet Button */}
          <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-line bg-neutral text-sm font-medium text-primary hover:bg-wash transition-colors">
            Connect Wallet
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-primary">
              <path d="M3.33334 8H12.6667M12.6667 8L8.66668 4M12.6667 8L8.66668 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
