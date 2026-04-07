"use client";

import { useAuth, useUser, SignInButton, UserButton } from "@clerk/nextjs";
import { Map, MessageSquare, Sparkle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { ThemeToggle } from "./theme-toggle";
import { motion } from "framer-motion";

export default function Navbar() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const pathname = usePathname();

  const navLinks = [
    { name: "Roadmap", href: "/roadmap", icon: Map },
    { name: "Posting", href: "/posting", icon: MessageSquare },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/60 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        {/* Lado Esquerdo: Logo + Nav */}
        <div className="flex items-center gap-10">
          <Link href="/" className="group flex items-center gap-2 transition-opacity hover:opacity-90">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-400 to-purple-800 shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
              <Sparkle className="h-5 w-5 text-white fill-white/20" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Spendly
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative flex items-center gap-2 text-sm font-medium transition-colors hover:text-purple-400 ${
                    isActive ? "text-purple-400" : "text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {link.name}
                  
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-[22px] left-0 right-0 h-[2px] bg-purple-500"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Lado Direito: Theme e Auth */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          <div className="h-6 w-[1px] bg-white/10 mx-1 hidden sm:block" />

          {isSignedIn ? (
            <div className="flex items-center gap-3 pl-2">
              {/* Nome do usuário vindo do Clerk */}
              {user?.firstName && (
                <span className="hidden sm:block text-sm font-medium text-muted-foreground">
                  Hi, <span className="text-white">{user.firstName}</span>
                </span>
              )}
              
              <UserButton 
                appearance={{
                  elements: {
                    userButtonAvatarBox: "h-9 w-9 border border-white/10 hover:border-purple-500/50 transition-colors shadow-sm",
                    userButtonPopoverCard: "bg-background border border-white/10 shadow-xl"
                  }
                }}
              />
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <SignInButton mode="modal">
                <Button variant="ghost" className="text-sm font-medium hover:bg-white/5 transition-colors px-4">
                  Sign In
                </Button>
              </SignInButton>
              
              <Link href="/sign-up">
                <Button className="bg-purple-600 text-white hover:bg-purple-700 rounded-full px-6 shadow-lg shadow-purple-500/20 transition-all hover:scale-105 active:scale-95 font-semibold">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}