"use client";

import { GradientHeader } from "@/components/gradient-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CATEGORIES } from "@/app/data/category-data";
import {
  ArrowRight,
  BookOpen,
  PenLine,
  TrendingUp,
  Users,
  Bookmark,
} from "lucide-react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";



const categories = Object.keys(CATEGORIES);
// Tipagem explícita para evitar o erro de "string" no ease
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.5, 
      ease: "easeOut" 
    } 
  },
};

export default function Home() {
  
  const benefits = [
    { title: "Share Your Story", icon: PenLine, desc: "Write about your financial journey and inspire others." },
    { title: "Connect with Others", icon: Users, desc: "Join a community passionate about financial freedom." },
    { title: "Grow Financially", icon: TrendingUp, desc: "Learn from real stories and practical advice." },
    { title: "See Your Growth", icon: Bookmark, desc: "Track your progress and celebrate milestones." },
  ];

  return (
    <div className="space-y-20 pb-12 overflow-hidden">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <GradientHeader
          title="Welcome to Spendly"
          subtitle="Your personal finance blog. Read articles, share your journey, and learn from a community passionate about financial freedom."
        >
          <div className="flex gap-4 justify-center pt-6">
            <Button
              asChild
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100 shadow-md font-semibold rounded-full px-8 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <Link href="/post/new" className="flex items-center gap-2">
                Write a Post <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white/60 hover:bg-white/20 shadow-md font-semibold rounded-full px-8 transition-all duration-200 backdrop-blur-sm hover:scale-105 active:scale-95"
            >
              <Link href="/posts" className="flex items-center gap-2">
                Browse Articles <BookOpen className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </GradientHeader>
      </motion.div>

      {/* Why Spendly Section */}
      <section className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-10"
        >
          Why Spendly?
        </motion.h2>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((item, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card className="rounded-xl border-white/10 bg-card/50 backdrop-blur-sm hover:border-purple-500/50 transition-colors duration-500 group h-full">
                <CardHeader>
                  <item.icon className="h-8 w-8 text-purple-500 mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <CardTitle className="text-lg font-semibold">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold"
          >
            Explore by Category
          </motion.h2>
          <p className="text-muted-foreground text-sm">Find articles that match your interests</p>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          
          {categories.map((category) => (
            <motion.div key={category} variants={itemVariants}>
              <Link
                href={`/posts?category=${category.toLowerCase()}`}
                className="flex items-center justify-center rounded-xl border border-white/5 bg-muted/50 px-4 py-8 text-sm font-medium hover:bg-purple-600 hover:text-white hover:border-purple-500 transition-all duration-300 shadow-sm hover:shadow-purple-500/20 hover:-translate-y-1"
              >
                {category}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}