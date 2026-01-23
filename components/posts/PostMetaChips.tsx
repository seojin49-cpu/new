import type { Post } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, CalendarDays, MessageCircle, BookOpen } from "lucide-react";

interface PostMetaChipsProps {
  post: Post;
  size?: "sm" | "default";
}

export function PostMetaChips({ post, size = "sm" }: PostMetaChipsProps) {
  const chips = [
    { icon: BookOpen, label: post.subject, color: "bg-chart-1/10 text-chart-1" },
    { icon: CalendarDays, label: post.day_of_week, color: "bg-chart-2/10 text-chart-2" },
    { icon: MapPin, label: post.location, color: "bg-chart-3/10 text-chart-3" },
    { icon: Clock, label: post.duration, color: "bg-chart-4/10 text-chart-4" },
    { icon: MessageCircle, label: post.contact_method, color: "bg-chart-5/10 text-chart-5" },
  ];

  return (
    <div className="flex flex-wrap gap-1.5">
      {chips.map((chip) => {
        const Icon = chip.icon;
        return (
          <Badge
            key={chip.label}
            variant="secondary"
            className={`${chip.color} ${size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm"} gap-1 rounded-full border-0 font-medium`}
          >
            <Icon className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
            {chip.label}
          </Badge>
        );
      })}
    </div>
  );
}
