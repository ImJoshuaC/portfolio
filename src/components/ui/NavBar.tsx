const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Project", href: "#project" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          JOSHUA
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-md font-lato text-black transition-colors hover:text-zinc-500 dark:text-zinc-200 dark:hover:text-zinc-400"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
