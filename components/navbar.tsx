"use client";

import { useAuth, SignInButton, UserButton } from "@clerk/nextjs";
import { Map, MessageSquare, Sparkle } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import {ThemeToggle} from "./theme-toggle";

export default function Navbar() {
  const { isSignedIn } = useAuth();

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-linear-to-r from-pink-400 to-purple-800 flex items-center justify-center">
                <Sparkle className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold">Spendly</span>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/roadmap"
              className="text-sm hover:text-primary flex items-center gap-2"
            >
              <Map className="h-4 w-4" />
              Roadmap
            </Link>
            <Link
              href="/feedback"
              className="text-sm hover:text-primary flex items-center gap-2"
            >
              <MessageSquare className="h-4 w-4" />
              Feedback
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          {isSignedIn ? (
            <UserButton />
          ) : (
            <div className="flex items-center gap-2">
              <SignInButton>
                <Button variant="ghost">Sign In</Button>
              </SignInButton>
              <Link href="/sign-up">
                <Button>Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
