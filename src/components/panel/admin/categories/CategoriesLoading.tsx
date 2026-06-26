import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function CategoriesLoading() {
  return (
    <>
    <Card className="w-full h-100 max-w-lg mx-auto mb-6">      
      <CardContent className={"h-full"}>
        <Skeleton className="aspect-video w-full h-full" />
      </CardContent>
    </Card>
    <Card className="w-full max-w-4xl mx-auto">      
      <CardContent>
        <Skeleton className="aspect-video w-full" />
      </CardContent>
    </Card>
    </>
  )
}
