import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/src/components/ui/card";
import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";

interface MetricCardProps {
  title: string;
  value: number;
  percentageChange: number;
  linkHref: string;
  linkText?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  percentageChange,
  linkHref,
  linkText = "View details",
}) => {
  const isNegative = percentageChange < 0;
  const textColorClass = isNegative
    ? "text-red-500 bg-red-100 py-0.5 px-1 rounded "
    : "text-[#1C6E0F] bg-[#1C6E0F1A] py-0.5 px-1 rounded";
  const changeText = `${isNegative ? "" : "+"}${percentageChange}%`;

  return (
    <Card className="border-2 border-[#00000033] hover:shadow-md transition-shadow duration-200 ease-in-out tracking-wide p-0 scale-in-center">
      <CardHeader className="pb-2 px-4 pt-4">
        {" "}
        {/* Add px/pt manually */}
        <CardTitle className="text-base font-medium text-[#000000B2] text-nowrap">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-2">
        <div className="text-2xl font-bold">{value.toLocaleString()}</div>
        <p className="text-xs text-muted-foreground font-semibold tracking-normal">
          vs last month <span className={textColorClass}>{changeText}</span>
        </p>
      </CardContent>
      <CardFooter className="px-4 pb-4 pt-3">
        <Link
          href={linkHref}
          className="text-sm text-primary flex items-center font-semibold"
        >
          {linkText} <ChevronRight className="ml-1 h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
};
