import {
  School,
  Download,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Header({ children, onDownloadReport }: { children?: React.ReactNode, onDownloadReport: () => void }) {
  const userAvatar = PlaceHolderImages.find((img) => img.id === "user-avatar");

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:px-6">
      <div className="flex items-center gap-2">
        {children}
        <School className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold text-foreground">
          EduInsights Dashboard
        </h1>
      </div>

      <div className="flex-1 flex justify-center">
        <Button
          variant="destructive"
          asChild
        >
          <a href="https://aristeksystems.com/portfolio/building-staff-insights-dashboards-for-a-state-education-agency" target="_blank" rel="noopener noreferrer">
            Back to Aristek Systems portfolio
          </a>
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={onDownloadReport}>
          <Download className="mr-2 h-4 w-4" />
          Download Report
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={userAvatar?.imageUrl}
                  alt="User Avatar"
                  data-ai-hint={userAvatar?.imageHint}
                />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
