import { GradientHeader } from "@/components/gradient-header";
import { Button } from "@/components/ui/button";
import { PageAnimate } from "@/components/page-animate";
import { MagneticButton } from "@/components/magnetic-button";
import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { CATEGORIES, type Category } from "../data/category-data";

import * as motion from "framer-motion/client";
import PostingList from "@/components/postinglist";

export default async function Posting() {
  const { userId } = await auth();

  // Buscamos os posts e o agrupamento por categoria no banco
  const [posts, dbCategories] = await Promise.all([
    prisma.post.findMany({
      include: { author: true, votes: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.post.groupBy({
      by: ["category"],
      _count: { category: true },
    }),
  ]);

  return (
    <PageAnimate>
      <div className="space-y-6">
        <GradientHeader
          title="Posting"
          subtitle="Share your ideas and feedback with the community!"
        >
          <div className="flex flex-wrap gap-4 justify-center pt-8 items-center">
            <MagneticButton>
              <Button
                asChild
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 shadow-xl font-semibold rounded-full px-8 active:scale-95"
              >
                <Link href="/post/new" className="flex items-center gap-2">
                  Write a Post <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 text-white border-white/40 hover:bg-white/20 shadow-xl font-semibold rounded-full px-8 backdrop-blur-md active:scale-95"
              >
                <Link href="/posts" className="flex items-center gap-2">
                  Browse Articles <BookOpen className="w-4 h-4" />
                </Link>
              </Button>
            </MagneticButton>
          </div>
        </GradientHeader>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1">
            <Card className="bg-zinc-900/40 border-zinc-800 backdrop-blur-sm sticky top-6">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-white">
                  Categories
                </CardTitle>
                <CardDescription className="text-zinc-500">
                  Filter by topic
                </CardDescription>
              </CardHeader>
              <CardContent>
                <nav className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                  {Object.entries(CATEGORIES).map(([key, design], index) => {
                    const dbMatch = dbCategories.find(
                      (c) => c.category === key,
                    );
                    const count = dbMatch?._count.category || 0;
                    const Icon = design.icon;

                    return (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="group flex items-center justify-between p-2 rounded-xl hover:bg-zinc-800/40 transition-all cursor-pointer border border-transparent hover:border-zinc-700/50"
                      >
                        <div className="flex items-center gap-3 col-span-3 ">
                          <div
                            className={`p-2 rounded-lg ${design.light} border ${design.border} group-hover:scale-110 transition-transform`}
                          >
                            <Icon className={`h-4 w-4 ${design.text}`} />
                          </div>

                          <div className="flex flex-col ">
                            <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                              {key}
                            </span>
                            {count === 0 && (
                              <span className="text-[10px] text-zinc-600 italic leading-none">
                                Be the first!
                              </span>
                            )}
                          </div>
                        </div>

                        <Badge
                          variant="secondary"
                          className="bg-zinc-800/80 text-zinc-500 border-zinc-700/50 text-[10px]"
                        >
                          {count}
                        </Badge>
                      </motion.div>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </aside>

          <main className="lg:col-span-3">
            {<PostingList initialPosts={posts} userId={userId} />}
          </main>
        </div>
      </div>
    </PageAnimate>
  );
}
