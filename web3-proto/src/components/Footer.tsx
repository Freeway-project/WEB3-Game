export function Footer() {
  return (
    <footer className="mt-12 border-t border-border py-6 text-xs flex items-center justify-between px-6 text-muted-foreground">
      <div>
        Educational prototype. No deposits, withdrawals, or monetary value.
      </div>
      <div className="flex items-center gap-4">
        <a href="#" className="hover:underline hover:text-primary transition-colors">Docs</a>
        <a href="#" className="hover:underline hover:text-primary transition-colors">Support</a>
      </div>
    </footer>
  )
}