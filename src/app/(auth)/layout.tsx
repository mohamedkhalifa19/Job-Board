import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-container-low">
      <header className="content-container flex h-16 items-center">
        <Link href="/" className="font-heading text-headline-md font-semibold text-primary">
          HireFlow
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-md py-2xl">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
