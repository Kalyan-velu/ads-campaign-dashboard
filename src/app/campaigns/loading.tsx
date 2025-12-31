import {Skeleton} from "@/components/ui/skeleton";

export default function CampaignsLoading() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-9 w-48" />
          <Skeleton className="h-5 w-72" />
        </div>
        <Skeleton className="h-10 w-36" />
      </div>

      <div className="space-y-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: Loading skeleton
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>

        <div className="space-y-4">
          <Skeleton className="h-7 w-32" />
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
             {[...Array(8)].map((_, i) => (
               // biome-ignore lint/suspicious/noArrayIndexKey: Loading skeleton
               <Skeleton key={i} className="h-48 w-full" />
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
