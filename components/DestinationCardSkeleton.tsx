import { Card, CardContent } from './ui/card';
import { Skeleton } from './ui/skeleton';

export function DestinationCardSkeleton() {
    return (
        <Card className="overflow-hidden border-border bg-card animate-pulse">
            <div className="relative">
                <Skeleton className="w-full h-48 bg-muted" />
                <div className="absolute top-3 left-3">
                    <Skeleton className="h-6 w-20 bg-muted-foreground/20" />
                </div>
                <div className="absolute top-3 right-3">
                    <Skeleton className="h-6 w-12 bg-muted-foreground/20 rounded-full" />
                </div>
            </div>

            <CardContent className="p-4">
                <Skeleton className="h-5 w-3/4 mb-2 bg-muted" />

                <div className="flex items-center space-x-1 mb-3">
                    <Skeleton className="h-4 w-4 bg-muted" />
                    <Skeleton className="h-4 w-24 bg-muted" />
                </div>

                <Skeleton className="h-4 w-full mb-2 bg-muted" />
                <Skeleton className="h-4 w-2/3 mb-4 bg-muted" />

                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                        <Skeleton className="h-4 w-4 bg-muted" />
                        <Skeleton className="h-4 w-12 bg-muted" />
                    </div>
                    <Skeleton className="h-4 w-16 bg-muted" />
                </div>

                <div className="flex items-center justify-between">
                    <div>
                        <Skeleton className="h-5 w-16 bg-muted" />
                        <Skeleton className="h-3 w-20 bg-muted mt-1" />
                    </div>
                    <Skeleton className="h-8 w-24 bg-muted rounded" />
                </div>
            </CardContent>
        </Card>
    );
}

interface DestinationGridSkeletonProps {
    count?: number;
}

export function DestinationGridSkeleton({ count = 8 }: DestinationGridSkeletonProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, index) => (
                <DestinationCardSkeleton key={index} />
            ))}
        </div>
    );
}
