import { Skeleton } from "@/components/ui/skeleton"

export function LoadingTable() {
  return (
    <div className="flex w-full mb-5 flex-col gap-2">
        <Skeleton className="h-7 max-w-xs mb-5" />
      {Array.from({ length: 9 }).map((_, index) => (
        <div className="flex gap-y-px" key={index}>
          <Skeleton className="h-10 flex-1  rounded-none" />
          <Skeleton className="h-10 flex-3  rounded-none" />
          <Skeleton className="h-10 flex-1  rounded-none" />
          <Skeleton className="h-10 flex-1  rounded-none" />
          <Skeleton className="h-10 flex-2  rounded-none" />
          <Skeleton className="h-10 flex-1  rounded-none" />
        </div>
      ))}
    </div>
  )
}
