import Hero from "@/components/Hero";
import ProposalsList from "./ProposalsList";
import InfoBanner from "@/components/InfoBanner";

export default function ProposalsPage() {
  return (
    <div className="flex flex-col">
      <Hero page="proposals" />
      
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black text-primary">All Proposals</h2>
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-neutral text-sm font-medium text-primary hover:bg-wash">
          Relevant
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <InfoBanner 
        text="Learn more about the voting process"
        href="/info#voting-process"
      />
      
      <ProposalsList />
    </div>
  );
}
