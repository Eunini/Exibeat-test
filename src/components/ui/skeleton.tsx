import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-[#364153] animate-pulse rounded-[4px] opacity-2", className)}
      {...props}
    />
  )
}

export { Skeleton }
