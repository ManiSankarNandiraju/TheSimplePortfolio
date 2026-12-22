import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="page-head wrap">
      <h1>Page not found</h1>
      <p><Link className="btn" href="/">Go home</Link></p>
    </div>
  );
}
