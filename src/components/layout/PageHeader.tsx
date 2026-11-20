import { Mountain } from "lucide-react";
import Link from "next/link";

const NAV_LINKS = [
  {
    href: "/",
    title: "Home",
  },
  {
    href: "/",
    title: "Gyms",
  },
  {
    href: "/",
    title: "About",
  },
];

const PageHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-10">
      <div className="flex flex-col items-center gap-2 border-border-muted border-b-1 bg-background-dark px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <Mountain className="h-8 w-8 text-primary" />
          <h1 className="font-bold text-2xl">Climb Where?</h1>
        </div>
        <p className="text-sm text-text-muted">
          Find your next climb in Singapore
        </p>
      </div>
      <div className="flex justify-center pt-4">
        <nav className="rounded-full bg-background/90 px-1 py-1 shadow-sm">
          <ul className="flex gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                className="rounded-full px-4 py-1.5 font-medium text-sm hover:bg-background-dark hover:text-text"
                href={link.href}
              >
                {link.title}
              </Link>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default PageHeader;
