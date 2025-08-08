import { Skeleton } from "@/src/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/src/components/ui/card"

interface ChartSkeletonProps {
  title?: boolean
  height?: number
}

export function ChartSkeleton({ title = true, height = 300 }: ChartSkeletonProps) {
  return (
    <Card>
      {title && (
        <CardHeader className="pb-2">
          <Skeleton className="h-7 w-1/3" />
        </CardHeader>
      )}
      <CardContent>
        <Skeleton className="h-[300px] w-full" style={{ height }} />
      </CardContent>
    </Card>
  )
}
