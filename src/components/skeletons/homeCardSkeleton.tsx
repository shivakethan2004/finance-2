import { Skeleton } from "@/src/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/src/components/ui/card";

export function HomeCardSkeleton() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <Skeleton className="h-5 w-1/2" />
      </CardHeader>
      <CardContent className="pb-16">
        <Skeleton className="h-4 w-3/4" />
      </CardContent>
      <CardFooter className="w-full">
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  );
}
