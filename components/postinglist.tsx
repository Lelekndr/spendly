"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { MessageSquare, ThumbsUp, User } from "lucide-react"
import { STATUS_GROUPS } from "@/app/data/status-data"
import { getCategoryStyles } from "@/app/data/category-data"
import { Badge } from "./ui/badge"
import { formatDistanceToNow } from "date-fns"
import { Button } from "./ui/button"
import { toast } from "sonner"

export default function PostingList({
  initialPosts,
  userId
}: {
  initialPosts: any[],
  userId: string | null
}) {
  const [posts, setPosts] = useState(initialPosts)

  const handleVote = async (postId: string) => {
    if (!userId) {
      toast.error("Sign in first");
      return;
    }

    const loadingToast = toast.loading("Submitting...");
    try {
      const response = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId }),
      });

      if (!response.ok) throw new Error("Failed to vote");

      const { voted } = await response.json();

      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          return {
            ...p,
            votes: voted
              ? [...p.votes, { userId }]
              : p.votes.filter((v: any) => v.userId !== userId),
          };
        })
      );

      toast.dismiss(loadingToast);
      toast.success(voted ? "Vote added!" : "Vote removed!");
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="space-y-4 w-full">
      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-900/10">
          <p className="text-zinc-500 text-sm">No posts yet. Be the first!</p>
        </div>
      ) : (
        posts.map((post) => (
          <Card key={post.id} className="hover:shadow-md transition-shadow border">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    <User className="h-3 w-3" />
                    {post.author.name}
                    <span className="whitespace-nowrap">
                      {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                    </span>
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {(() => {
                    const statusGroup = STATUS_GROUPS[post.status as keyof typeof STATUS_GROUPS];
                    if (!statusGroup) return null;
                    const StatusIcon = statusGroup.icon;
                    return (
                      <Badge className={`${statusGroup.countColor} border ${statusGroup.color} flex items-center gap-2`}>
                        <StatusIcon className="h-3 w-3" />
                        {statusGroup.title}
                      </Badge>
                    );
                  })()}
                  {(() => {
                    const design = getCategoryStyles(post.category);
                    if (!design) return null;
                    const CategoryIcon = design.icon;
                    return (
                      <Badge variant="outline" className={`${design.light} border ${design.border} ${design.text} flex items-center gap-2`}>
                        <CategoryIcon className="h-3 w-3" />
                        {post.category}
                      </Badge>
                    );
                  })()}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-3">{post.description}</p>
              <div className="flex items-center justify-between">
                <Button variant="outline" size="sm" onClick={() => handleVote(post.id)} className="gap-2">
                  <ThumbsUp className={`h-4 w-4 ${post.votes.some((v: any) => v.userId === userId) ? "fill-current" : ""}`} />
                  {post.votes.length} Votes
                </Button>
                <div className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors">
                  <MessageSquare className="h-4 w-4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )
}