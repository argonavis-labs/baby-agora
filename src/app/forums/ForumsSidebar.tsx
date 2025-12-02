import forums from "@/data/syndicate/forums.json";

const categories = [
  { id: "all", name: "All discussions", color: null },
  { id: "duna", name: "DUNA", color: "#F59E0B" },
];

export default function ForumsSidebar() {
  const forumData = forums as { id: string; lastActivity: string }[];
  
  // Get last activity time
  const lastActivity = forumData.length > 0 
    ? new Date(Math.max(...forumData.map(f => new Date(f.lastActivity).getTime())))
    : null;

  const formatTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "today";
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="bg-neutral border border-line rounded-xl p-4">
      <h3 className="font-semibold text-primary mb-3">Categories</h3>
      
      <div className="space-y-1 mb-4">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
              category.id === "all" 
                ? "bg-primary text-white" 
                : "text-primary hover:bg-wash"
            }`}
          >
            <div className="flex items-center gap-2">
              {category.color && (
                <span 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: category.color }}
                />
              )}
              {category.name}
            </div>
            <span className={category.id === "all" ? "text-white/70" : "text-tertiary"}>
              {forumData.length} topic{forumData.length !== 1 ? 's' : ''}
            </span>
          </button>
        ))}
      </div>

      <div className="border-t border-line pt-3 mb-3">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-primary bg-wash hover:bg-line transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-secondary">
            <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M7 4.5V7L8.5 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          Official DUNA Admin
        </button>
      </div>

      {lastActivity && (
        <div className="flex items-center justify-between text-xs text-tertiary px-1">
          <span>Last comment</span>
          <span>{formatTimeAgo(lastActivity)}</span>
        </div>
      )}
    </div>
  );
}


