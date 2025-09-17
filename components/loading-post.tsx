import { Card, CardContent } from "@/components/ui/card"

export function LoadingPost() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-4">
          <div className="h-10 bg-muted rounded w-32 animate-pulse"></div>
        </div>
      </header>

      <div className="py-12 lg:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="animate-pulse">
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-6 bg-muted rounded w-24"></div>
              <div className="h-4 bg-muted rounded w-20"></div>
              <div className="h-4 bg-muted rounded w-16"></div>
            </div>
            <div className="h-16 bg-muted rounded mb-12"></div>

            <Card className="border-border">
              <CardContent className="p-8 lg:p-12">
                <div className="space-y-4">
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
