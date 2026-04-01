const CrossIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 60 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect x="24" y="0" width="12" height="80" rx="1" fill="currentColor" />
    <rect x="0" y="20" width="60" height="12" rx="1" fill="currentColor" />
  </svg>
);

export default CrossIcon;
