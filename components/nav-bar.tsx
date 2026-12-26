import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export default function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-background-dark/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-end gap-4 px-4 py-3 text-sm sm:px-6 lg:px-8">
        <Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link>
        <Link href="/blog" className="text-muted-foreground hover:text-foreground">Blog</Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
