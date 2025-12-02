import forums from "@/data/syndicate/forums.json";

interface ForumTopic {
  id: string;
  title: string;
  category: string;
  author: string;
  createdAt: string;
  replyCount: number;
  lastActivity: string;
  excerpt: string;
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "today";
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

export default function ForumsList() {
  const forumData = forums as ForumTopic[];

  if (forumData.length === 0) {
    return (
      <div className="bg-neutral border border-line rounded-xl p-12 text-center">
        <p className="text-secondary">No topics found</p>
      </div>
    );
  }

  return (
    <div className="bg-neutral border border-line rounded-xl divide-y divide-line">
      {forumData.map((topic) => (
        <article
          key={topic.id}
          className="flex items-center gap-4 p-4 hover:bg-wash/50 transition-colors cursor-pointer"
        >
          {/* Author Avatar */}
          <div className="w-10 h-10 rounded-full bg-wash flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-medium text-tertiary">
              {topic.author.charAt(0).toUpperCase()}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-primary mb-0.5 truncate">
              {topic.title}
            </h3>
            <p className="text-xs text-secondary">
              By: {topic.author}
            </p>
          </div>

          {/* Meta */}
          <div className="flex items-center gap-6 text-xs text-tertiary flex-shrink-0">
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M4 5H10M4 8H7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                <rect x="1.5" y="2" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.2"/>
              </svg>
              {topic.replyCount}
            </div>
            <div className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M7 4V7L9 8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              {formatTimeAgo(topic.createdAt)}
            </div>
          </div>

          {/* Vote Count */}
          <div className="flex flex-col items-center text-xs text-tertiary flex-shrink-0 w-8">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="mb-0.5">
              <path d="M6 2L9 6H3L6 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
            </svg>
            <span>{topic.replyCount}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
