import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark" ||
        (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    return true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="relative p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
      aria-label="Toggle theme"
    >
      <Sun className={`h-5 w-5 transition-all ${dark ? "scale-0 rotate-90 absolute" : "scale-100 rotate-0"} text-foreground`} />
      <Moon className={`h-5 w-5 transition-all ${dark ? "scale-100 rotate-0" : "scale-0 -rotate-90 absolute"} text-foreground`} />
    </button>
  );
};

export default ThemeToggle;
