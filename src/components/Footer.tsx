import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="px-4 pb-8 pt-4 text-center text-sm opacity-80">
      <p>
        {new Date().getFullYear()} {site.name}. Built with Next.js and a lot of lavender.
      </p>
    </footer>
  );
}