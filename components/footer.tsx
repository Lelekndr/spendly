import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <span>Made with</span>
          <Heart className="h-4 w-4 text-red-400 fill-red-500" />
          <span>by Leandro</span>
        </div>
        <span className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Spendly. All rights reserved.
        </span>
      </div>
    </footer>
  );
}