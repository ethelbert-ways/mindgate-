import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2 font-bold text-xl text-primary">
          <div className="h-8 w-8 rounded-lg bg-primary" />
          <span>MindGate</span>
        </Link>
        <div className="flex items-center space-x-6 text-sm font-medium">
          <Link href="/about" className="hover:text-primary transition-colors">About</Link>
          <Link href="/how-it-works" className="hover:text-primary transition-colors">How It Works</Link>
          <Link href="/register" className="bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-primary/90 transition-colors">Register</Link>
        </div>
      </div>
    </nav>
  );
}