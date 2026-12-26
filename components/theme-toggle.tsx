"use client";

import { Icon } from "@iconify/react";
import sunIcon from "@iconify-icons/ph/sun";
import moonIcon from "@iconify-icons/ph/moon";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="text-muted-foreground hover:text-foreground"
    >
      {/* Display is driven by the .dark class, so there is no hydration flash. */}
      <Icon icon={sunIcon} className="size-5 dark:hidden" />
      <Icon icon={moonIcon} className="hidden size-5 dark:block" />
    </Button>
  );
}
