import { GradientHeader } from "@/components/gradient-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  BookOpen,
  PenLine,
  TrendingUp,
  Users,
  Bookmark,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-12">
      <GradientHeader
        title="Welcome to Spendly"
        subtitle="Your personal finance blog. Read articles, share your journey, and learn from a community passionate about financial freedom."
      >
        <div className="flex gap-4 justify-center pt-4">
          <Button
            asChild
            size="lg"
            className="bg-white text-purple-600 hover:bg-gray-100 shadow-md font-semibold rounded-full px-6 transition-all duration-200"
          >
            <Link href="/post/new" className="flex items-center gap-2">
              Write a Post <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-white/20 text-white border border-white/40 hover:bg-white/30 shadow-md font-semibold rounded-full px-6 transition-all duration-200 backdrop-blur-sm"
          >
            <Link href="/posts" className="flex items-center gap-2">
              Browse Articles <BookOpen className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </GradientHeader>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Why Spendly?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader>
              <PenLine className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg font-semibold">
                Share Your Story
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Write about your financial journey, share tips and strategies,
                and inspire others with your experiences.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg font-semibold">
                Connect with Others
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Join a community of people passionate about financial freedom.
                Exchange ideas, give feedback, and grow together.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg font-semibold">
                Grow Financially
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Learn from real stories and practical advice. Discover new
                strategies to take control of your financial future.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Bookmark className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg font-semibold">
                See Your Growth in the Community
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Track your progress, celebrate milestones, and see how your
                voice grows within the Spendly community.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold text-center">Explore by Category</h2>
        <p className="text-muted-foreground text-center">
          Find articles that match your interests
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            "Investing",
            "Budgeting",
            "Savings",
            "Debt",
            "Real Estate",
            "Crypto",
            "Retirement",
            "Side Hustle",
          ].map((category) => (
            <Link
              key={category}
              href={`/posts?category=${category.toLowerCase()}`}
              className="flex items-center justify-center rounded-xl border bg-muted px-4 py-6 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-200"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
