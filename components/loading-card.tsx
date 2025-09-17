import { Card, CardContent } from "@/components/ui/card"

export function LoadingCard() {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-8">
        <div className="animate-pulse">
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-5 bg-muted rounded w-16"></div>
            <div className="h-4 bg-muted rounded w-20"></div>
          </div>
          <div className="h-8 bg-muted rounded mb-4"></div>
          <div className="space-y-2 mb-6">
            <div className="h-4 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="h-4 bg-muted rounded w-24"></div>
            <div className="h-4 bg-muted rounded w-16"></div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
