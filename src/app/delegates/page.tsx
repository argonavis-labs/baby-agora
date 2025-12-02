import Hero from "@/components/Hero";
import DelegatesList from "./DelegatesList";
import InfoBanner from "@/components/InfoBanner";

export default function DelegatesPage() {
  return (
    <div className="flex flex-col">
      <Hero page="delegates" />
      
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="text-xl font-black text-primary">Delegates</h2>
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="absolute left-3 top-1/2 -translate-y-1/2 text-tertiary">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <input 
              type="text"
              placeholder="Exact ENS or address"
              className="pl-9 pr-4 py-2 text-sm border border-line rounded-lg bg-neutral text-primary placeholder:text-tertiary w-48 focus:outline-none focus:ring-2 focus:ring-line"
            />
          </div>
          
          {/* Sort */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-line bg-neutral text-sm font-medium text-primary hover:bg-wash">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 4H11M5 7H9M6 10H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Sort by
          </button>
          
          {/* Filter */}
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-line bg-neutral text-sm font-medium text-primary hover:bg-wash">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 3.5H12M4 7H10M6 10.5H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Filter
          </button>
          
          {/* View Toggle */}
          <div className="flex items-center border border-line rounded-lg overflow-hidden">
            <button className="p-2 bg-wash text-primary">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="2" y="2" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="8" y="2" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="2" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="8" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </button>
            <button className="p-2 bg-neutral text-secondary hover:text-primary">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 3H12M2 7H12M2 11H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <InfoBanner 
        text="Learn more about voting power & delegation"
        href="/info#voting-power"
      />
      
      <DelegatesList />
    </div>
  );
}
