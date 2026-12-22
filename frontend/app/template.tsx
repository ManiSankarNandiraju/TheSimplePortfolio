// Remounts on every navigation, which replays the fade on each page.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
