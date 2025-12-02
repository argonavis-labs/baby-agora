import ForumsList from "./ForumsList";
import ForumsSidebar from "./ForumsSidebar";

export default function ForumsPage() {
  return (
    <div className="flex flex-col">
      {/* Section Header */}
      <div className="flex items-center justify-between py-6">
        <h2 className="text-xl font-black text-primary">Discussions</h2>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-line bg-neutral text-sm font-medium text-primary hover:bg-wash">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2V10M2 6H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Create
        </button>
      </div>
      
      <div className="flex gap-6">
        <div className="flex-1 min-w-0">
          <ForumsList />
        </div>
        <div className="w-64 flex-shrink-0 hidden lg:block">
          <ForumsSidebar />
        </div>
      </div>
    </div>
  );
}
