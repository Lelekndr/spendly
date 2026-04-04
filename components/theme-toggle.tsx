"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

// useSyncExternalStore é a forma "oficial" do React para isso
function useIsMounted() {
  return useSyncExternalStore(
    () => () => {}, // subscribe: nada a escutar
    () => true,     // getSnapshot (cliente)
    () => false,    // getServerSnapshot
  );
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useIsMounted();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {!mounted ? (
        <span className="h-4 w-4" />
      ) : theme === "light" ? (
        <Sun className="h-4 w-4 text-amber-500" />
      ) : (
        <Moon className="h-4 w-4 text-violet-400" />
      )}
    </Button>
  );
}