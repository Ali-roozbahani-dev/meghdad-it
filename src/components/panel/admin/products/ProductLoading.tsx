import { Skeleton } from "@/components/ui/skeleton"

export function ProductLoading() {
  return (
    <div className="mb-5">
    <div className="flex justify-between w-full mb-9">            
      <Skeleton className="h-8 w-80" />
      <div className="flex gap-2">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-22" />
      </div>
    </div>
    <div className="flex w-full flex-col gap-2">
      <div className="flex">            
          <Skeleton className="h-10 flex-1 rounded-none" />
          <Skeleton className="h-10 w-40 rounded-none" />
          <Skeleton className="h-10 w-50 rounded-none" />
          <Skeleton className="h-10 w-40 rounded-none" />
          <Skeleton className="h-10 w-50 rounded-none" />
          <Skeleton className="h-10 w-18 rounded-none" />
      </div>
      {Array.from({ length: 4 }).map((_, index) => (
        <div className="flex" key={index}>            
          <Skeleton className="h-20 flex-1 rounded-none" />
          <Skeleton className="h-20 w-40 rounded-none" />
          <Skeleton className="h-20 w-50 rounded-none" />
          <Skeleton className="h-20 w-40 rounded-none" />
          <Skeleton className="h-20 w-50 rounded-none" />
          <Skeleton className="h-20 w-18 rounded-none" />
        </div>
      ))}
    </div>
    </div>
  )
}
