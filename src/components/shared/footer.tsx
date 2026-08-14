import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="content-container flex flex-col items-center justify-between gap-md py-xl md:flex-row">
        <p className="text-body-sm text-on-surface-variant">
          © {new Date().getFullYear()} HireFlow. All rights reserved.
        </p>
        <div className="flex gap-lg text-body-sm text-on-surface-variant">
          <Link href="/jobs" className="hover:text-on-surface">Find jobs</Link>
          <Link href="/companies" className="hover:text-on-surface">Companies</Link>
          <Link href="/register" className="hover:text-on-surface">Post a job</Link>
        </div>
      </div>
    </footer>
  );
}
