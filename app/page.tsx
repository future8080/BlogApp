"use client"

import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import Link from "next/link"
import { Search, BookOpen, Calendar, User } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LoadingCard } from "@/components/loading-card"
import { ErrorMessage } from "@/components/error-message"
import { ThemeToggle } from "@/components/theme-toggle"

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

async function fetchPosts(): Promise<Post[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts")
  if (!response.ok) {
    throw new Error("Failed to fetch posts")
  }
  return response.json()
}

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("")

  const {
    data: posts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  })

  const filteredPosts =
    posts?.filter((post) => post.title.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 10) || []

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-primary" />
              <span className="text-2xl font-serif font-bold text-foreground">Modern Blog</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="hidden sm:flex">
                Latest Stories
              </Badge>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="blog-title font-serif font-bold text-foreground mb-6 text-balance">
            Discover Amazing
            <br />
            <span className="text-primary">Stories & Insights</span>
          </h1>
          <p className="blog-subtitle text-muted-foreground max-w-2xl mx-auto mb-12 text-pretty">
            Explore our carefully curated collection of articles, thoughts, and stories that inspire and inform.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12 text-base bg-card border-border focus:ring-primary"
            />
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="pb-16 lg:pb-24">
        <div className="container mx-auto px-4">
          {error && <ErrorMessage message="Failed to load articles. Please try again later." />}

          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <LoadingCard key={i} />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
              {filteredPosts.map((post, index) => (
                <Link key={post.id} href={`/post/${post.id}`}>
                  <Card className="hover-lift cursor-pointer border-border bg-card h-full">
                    <CardContent className="p-6 lg:p-8">
                      <div className="flex items-center space-x-4 mb-4">
                        <Badge variant="outline" className="text-xs">
                          Article {index + 1}
                        </Badge>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <User className="h-3 w-3 mr-1" />
                          Author {post.userId}
                        </div>
                      </div>

                      <h2 className="post-title font-serif font-bold text-foreground mb-3 text-balance leading-tight">
                        {post.title}
                      </h2>

                      <p className="post-excerpt text-muted-foreground mb-6 text-pretty leading-relaxed">
                        {post.body.substring(0, 120)}...
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-primary hover:text-primary/80">Read Article →</span>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3 mr-1" />2 min read
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {!isLoading && filteredPosts.length === 0 && searchTerm && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No articles found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-muted-foreground">© 2024 Modern Blog. Crafted with care for amazing storytelling.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
