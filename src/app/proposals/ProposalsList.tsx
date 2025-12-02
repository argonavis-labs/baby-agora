import proposals from "@/data/syndicate/proposals.json";

interface Proposal {
  id: string;
  title: string;
  status: "active" | "passed" | "failed" | "pending";
  proposer: string;
  createdAt: string;
  votesFor: number;
  votesAgainst: number;
  description: string;
}

const statusColors: Record<Proposal["status"], string> = {
  active: "bg-blue-100 text-blue-800",
  passed: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  pending: "bg-yellow-100 text-yellow-800",
};

export default function ProposalsList() {
  const proposalData = proposals as Proposal[];

  if (proposalData.length === 0) {
    return (
      <div className="bg-neutral border border-line rounded-xl p-12 text-center">
        <p className="text-secondary">No proposals currently</p>
      </div>
    );
  }

  return (
    <div className="bg-neutral border border-line rounded-xl divide-y divide-line">
      {proposalData.map((proposal) => (
        <article
          key={proposal.id}
          className="p-5 hover:bg-wash/50 transition-colors cursor-pointer"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[proposal.status]}`}
                >
                  {proposal.status.charAt(0).toUpperCase() + proposal.status.slice(1)}
                </span>
                <span className="text-sm text-tertiary">
                  {new Date(proposal.createdAt).toLocaleDateString()}
                </span>
              </div>
              <h3 className="text-base font-semibold text-primary mb-1.5">
                {proposal.title}
              </h3>
              <p className="text-sm text-secondary line-clamp-2 mb-2">
                {proposal.description}
              </p>
              <p className="text-xs text-tertiary">
                Proposed by{" "}
                <span className="font-mono">
                  {proposal.proposer.slice(0, 6)}...{proposal.proposer.slice(-4)}
                </span>
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-sm font-medium text-green-600 mb-0.5">
                For: {proposal.votesFor.toLocaleString()}
              </div>
              <div className="text-sm font-medium text-red-500">
                Against: {proposal.votesAgainst.toLocaleString()}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
