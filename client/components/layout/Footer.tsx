export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-white/60 backdrop-blur dark:bg-zinc-900/40">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="text-2xl font-extrabold tracking-tight text-primary">DWLR</div>
            <p className="mt-3 max-w-md text-sm text-foreground/70">
              Data-driven seasonal water insights for every district in India. Built for clarity, reliability, and action.
            </p>
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground/80">Product</div>
            <ul className="mt-3 space-y-2 text-sm text-foreground/70">
              <li><a href="/location" className="hover:text-foreground">Locations</a></li>
              <li><a href="/analysis" className="hover:text-foreground">Analysis</a></li>
              <li><a href="/ai" className="hover:text-foreground">AI Assistant</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground/80">Company</div>
            <ul className="mt-3 space-y-2 text-sm text-foreground/70">
              <li><a href="#" className="hover:text-foreground">About</a></li>
              <li><a href="#" className="hover:text-foreground">Contact</a></li>
              <li><a href="#" className="hover:text-foreground">Privacy</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-6 text-xs text-foreground/60">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p>© {new Date().getFullYear()} DWLR. All rights reserved.</p>
            <p>Crafted with performance and accessibility in mind.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
