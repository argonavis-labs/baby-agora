import Image from "next/image";
import delegates from "@/data/syndicate/delegates.json";
import { getTenant } from "@/lib/tenant";

interface Delegate {
  id: string;
  address: string;
  ensName: string | null;
  votingPower: number;
  delegators: number;
  proposalsVoted: number;
  bio: string;
}

function formatVotingPower(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}`;
  }
  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}`;
  }
  return value.toString();
}

export default function DelegatesList() {
  const tenant = getTenant();
  const delegateData = delegates as Delegate[];

  if (delegateData.length === 0) {
    return (
      <div className="bg-neutral border border-line rounded-xl p-12 text-center">
        <p className="text-secondary">No delegates found</p>
      </div>
    );
  }

  return (
    <div className="bg-neutral border border-line rounded-xl overflow-hidden overflow-x-auto">
      <table className="w-full">
        {/* Table Header */}
        <thead>
          <tr className="border-b border-line text-sm font-medium text-secondary">
            <th className="text-left px-5 py-3 font-medium">Name</th>
            <th className="text-left px-4 py-3 font-medium whitespace-nowrap">
              <span className="flex items-center gap-1">
                Voting power
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-tertiary">
                  <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M6 4V6.5M6 8V8.01" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </span>
            </th>
            <th className="text-left px-4 py-3 font-medium">7d Change</th>
            <th className="text-left px-4 py-3 font-medium"># of Delegators</th>
            <th className="text-left px-4 py-3 font-medium">Info</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-line">
          {delegateData.map((delegate) => (
            <tr
              key={delegate.id}
              className="hover:bg-wash/50 transition-colors"
            >
              {/* Name */}
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-wash flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <Image
                      src={tenant.assets.delegate}
                      alt=""
                      width={32}
                      height={32}
                      className="w-full h-full object-cover opacity-50"
                    />
                  </div>
                  <span className="font-medium text-primary">
                    {delegate.ensName || `${delegate.address.slice(0, 6)}...${delegate.address.slice(-4)}`}
                  </span>
                </div>
              </td>

              {/* Voting Power */}
              <td className="px-4 py-4 text-sm text-primary">
                {formatVotingPower(delegate.votingPower)}
              </td>

              {/* 7d Change */}
              <td className="px-4 py-4 text-sm text-green-600">
                +0
              </td>

              {/* Delegators */}
              <td className="px-4 py-4 text-sm text-secondary whitespace-nowrap">
                {delegate.delegators} addresses
              </td>

              {/* Info - empty for now */}
              <td className="px-4 py-4"></td>

              {/* Delegate Button */}
              <td className="px-4 py-4">
                <button className="px-4 py-1.5 text-sm font-medium border border-line rounded-lg hover:bg-wash transition-colors whitespace-nowrap">
                  Delegate
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
