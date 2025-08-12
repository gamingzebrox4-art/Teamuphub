export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container py-6 text-sm text-muted-foreground flex items-center justify-between">
        <p>© {new Date().getFullYear()} TeamUpHub</p>
        <p className="opacity-70">Built with love.</p>
      </div>
    </footer>
  )
}