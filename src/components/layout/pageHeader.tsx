import { Bell } from "lucide-react";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({
  title,
  description = "Get a quick snapshot of the most important metrics and updates.",
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="text-gray-600">{description}</p>
      </div>
      <div className="flex items-center justify-end px-4 md:px-6 md:py-2">
        <div className="flex items-center gap-4">
          <Button
            size="icon"
            className="relative bg-muted text-black hover:bg-muted/80 border"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary"></span>
          </Button>
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
