"use client"

import type React from "react"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, User, Mail, Calendar, MessageCircle, Send } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { LoadingPost } from "@/components/loading-post"
import { ErrorMessage } from "@/components/error-message"
import { useToast } from "@/hooks/use-toast"

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

interface Comment {
  id: number
  postId: number
  name: string
  email: string
  body: string
}

async function fetchPost(id: string): Promise<Post> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
  if (!response.ok) {
    throw new Error("Failed to fetch post")
  }
  return response.json()
}

async function fetchComments(id: string): Promise<Comment[]> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
  if (!response.ok) {
    throw new Error("Failed to fetch comments")
  }
  return response.json()
}

async function submitComment(postId: string, comment: { name: string; email: string; body: string }) {
  // Simulate API call - in real app this would post to your backend
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return {
    id: Date.now(),
    postId: Number.parseInt(postId),
    name: comment.name,
    email: comment.email,
    body: comment.body,
  }
}

export default function PostPage() {
  const params = useParams()
  const router = useRouter()
  const postId = params.id as string
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const [newComment, setNewComment] = useState({
    name: "",
    email: "",
    body: "",
  })

  const {
    data: post,
    isLoading: postLoading,
    error: postError,
  } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPost(postId),
  })

  const {
    data: comments,
    isLoading: commentsLoading,
    error: commentsError,
  } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => fetchComments(postId),
    enabled: !!postId,
  })

  const commentMutation = useMutation({
    mutationFn: (comment: { name: string; email: string; body: string }) => submitComment(postId, comment),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", postId] })
      setNewComment({ name: "", email: "", body: "" })
      toast({
        title: "Comment submitted!",
        description: "Your comment has been added successfully.",
      })
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to submit comment. Please try again.",
        variant: "destructive",
      })
    },
  })

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.name || !newComment.email || !newComment.body) {
      toast({
        title: "Missing fields",
        description: "Please fill in all fields.",
        variant: "destructive",
      })
      return
    }
    commentMutation.mutate(newComment)
  }

  if (postLoading) return <LoadingPost />
  if (postError) return <ErrorMessage message="Failed to load article. Please try again." />

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="flex items-center space-x-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Articles</span>
          </Button>
        </div>
      </header>

      <article className="py-12 lg:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Article Header */}
          <header className="mb-12">
            <div className="flex items-center space-x-4 mb-6">
              <Badge variant="outline">Featured Article</Badge>
              <div className="flex items-center text-sm text-muted-foreground">
                <User className="h-4 w-4 mr-1" />
                Author {post?.userId}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-1" />5 min read
              </div>
            </div>

            <h1 className="blog-title font-serif font-bold text-foreground mb-6 text-balance">{post?.title}</h1>
          </header>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-16">
            <Card className="border-border bg-card">
              <CardContent className="p-8 lg:p-12">
                <p className="text-lg leading-relaxed text-foreground text-pretty">{post?.body}</p>
              </CardContent>
            </Card>
          </div>

          <Separator className="mb-12" />

          {/* Comments Section */}
          <section>
            <div className="flex items-center space-x-2 mb-8">
              <MessageCircle className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-serif font-bold text-foreground">Comments ({comments?.length || 0})</h2>
            </div>

            <Card className="border-border bg-card mb-8">
              <CardHeader>
                <h3 className="text-lg font-semibold text-foreground">Add a Comment</h3>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmitComment} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Your name"
                      value={newComment.name}
                      onChange={(e) => setNewComment((prev) => ({ ...prev, name: e.target.value }))}
                      className="bg-background border-border"
                    />
                    <Input
                      type="email"
                      placeholder="Your email"
                      value={newComment.email}
                      onChange={(e) => setNewComment((prev) => ({ ...prev, email: e.target.value }))}
                      className="bg-background border-border"
                    />
                  </div>
                  <Textarea
                    placeholder="Write your comment..."
                    value={newComment.body}
                    onChange={(e) => setNewComment((prev) => ({ ...prev, body: e.target.value }))}
                    className="bg-background border-border min-h-[100px]"
                  />
                  <Button
                    type="submit"
                    disabled={commentMutation.isPending}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {commentMutation.isPending ? (
                      "Submitting..."
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Comment
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {commentsError && <ErrorMessage message="Failed to load comments." />}

            {commentsLoading ? (
              <div className="space-y-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="border-border">
                    <CardContent className="p-6">
                      <div className="animate-pulse">
                        <div className="h-4 bg-muted rounded w-1/4 mb-3"></div>
                        <div className="h-3 bg-muted rounded w-1/3 mb-4"></div>
                        <div className="space-y-2">
                          <div className="h-3 bg-muted rounded"></div>
                          <div className="h-3 bg-muted rounded w-3/4"></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {comments?.map((comment) => (
                  <Card key={comment.id} className="border-border bg-card hover-lift">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-foreground text-lg">{comment.name}</h3>
                          <div className="flex items-center text-sm text-muted-foreground mt-1">
                            <Mail className="h-3 w-3 mr-1" />
                            {comment.email}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-foreground leading-relaxed text-pretty">{comment.body}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>

          {/* Back to Home */}
          <div className="mt-16 text-center">
            <Link href="/">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Explore More Articles
              </Button>
            </Link>
          </div>
        </div>
      </article>
    </div>
  )
}
