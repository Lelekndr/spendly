"use client";
import { CATEGORIES } from "@/app/data/category-data";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { toast } from "sonner";

async function submitPost(
  prevState: { success: boolean; error: string },
  formData: FormData,
  router: ReturnType<typeof useRouter>,
) {
  const loadingToast = toast.loading("Submitting...");
  try {
    const response = await fetch("/api/posting", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: formData.get("title"),
        description: formData.get("description"),
        category: formData.get("category"),
      }),
    });

    if (!response.ok) throw new Error("Failed to create post");

    toast.dismiss(loadingToast);
    toast.success("Post created!");
    router.push("/postings");
    return { success: true, error: "" };
  } catch (error) {
    toast.dismiss(loadingToast);
    toast.error("Something went wrong");
    console.log(error)
    return { success: false, error: "Failed to create post" };
  }
}

export default function NewPosting() {
  const router = useRouter();
  const [state, action, isPending] = useActionState(
    (prevState: { success: boolean; error: string }, formData: FormData) =>
      submitPost(prevState, formData, router),
    { success: false, error: "" },
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          asChild
          size="icon"
          className="text-zinc-50 hover:text-zinc-300"
        >
          <Link href="/posting">
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold text-white">New Posting</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Posting</CardTitle>
          <CardDescription>
            Create a new post about your hints finances
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={action} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="How's the name of your idea?"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select name="category" defaultValue="">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(CATEGORIES).map(([key, design]) => {
                    const Icon = design.icon;
                    return (
                      <SelectItem key={key} value={key}>
                        <div className="flex items-center gap-2">
                          <div
                            className={`p-1 rounded-md ${design.light} border ${design.border}`}
                          >
                            <Icon className={`h-3 w-3 ${design.text}`} />
                          </div>
                          <span>{key}</span>
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Describe"
                required
              />
            </div>
            <div className="flex gap-4">
              <Button type="submit" disabled={isPending}>
                {isPending ? "Submitting..." : "Submit Post"}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href="/posting">Back</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
