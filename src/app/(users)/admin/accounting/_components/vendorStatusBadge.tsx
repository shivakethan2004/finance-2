import { cn } from "@/src/lib/utils";

interface VendorStatusBadgeProps {
  status: string;
  className?: string;
}

export function VendorStatusBadge({
  status,
  className,
}: VendorStatusBadgeProps) {
  const statusLower = status.toLowerCase();

  const getStatusStyles = () => {
    switch (statusLower) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        getStatusStyles(),
        className
      )}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
