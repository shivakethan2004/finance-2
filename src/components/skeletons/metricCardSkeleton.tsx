import { Skeleton } from "@/src/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/src/components/ui/card";

export function MetricCardSkeleton() {
  return (
    <Card className="p-0">
      <CardHeader className="pb-2 px-4 pt-4">
        <Skeleton className="h-4 w-3/4" />
      </CardHeader>
      <CardContent className="px-4 pb-2">
        <Skeleton className="h-10 w-1/2 mb-2" />
        <Skeleton className="h-4 w-3/4" />
      </CardContent>
      <CardFooter className="px-4 pb-4 pt-3">
        <Skeleton className="h-4 w-2/3" />
      </CardFooter>
    </Card>
  );
}
