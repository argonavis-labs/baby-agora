export default function Footer() {
  return (
    <footer className="border-t border-line mt-auto">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-tertiary">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M4 1V3M10 1V3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            <path d="M1 6H13" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
          <span>agora</span>
        </div>
      </div>
    </footer>
  );
}


