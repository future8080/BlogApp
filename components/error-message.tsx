import { AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface ErrorMessageProps {
  message: string
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <Card className="border-destructive/20 bg-destructive/5">
      <CardContent className="p-6">
        <div className="flex items-center space-x-3">
          <AlertCircle className="h-5 w-5 text-destructive" />
          <p className="text-destructive font-medium">{message}</p>
        </div>
      </CardContent>
    </Card>
  )
}
