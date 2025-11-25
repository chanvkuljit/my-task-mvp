<script lang="ts">
    import { Button } from '$lib/components/ui/button';
</script>

<section class="w-full py-16 md:py-24 bg-muted/20">
    <div class="container px-4 md:px-6">
        <div class="flex flex-col items-center space-y-6 text-center">
            <div class="max-w-3xl">
                <h1 class="text-4xl font-bold tracking-tight sm:text-5xl text-foreground">
                    Stop Juggling, Start Achieving
                </h1>
                <p class="mt-4 text-lg text-muted-foreground">
                    Task MVP is the simple, no-fuss way to manage your projects. Get organized, stay on
                    track, and bring your team together.
                </p>
            </div>

            <div class="mt-10 w-full max-w-2xl rounded-lg border bg-background p-6 shadow-sm">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="font-semibold text-card-foreground">Project Alpha Tasks</h3>
                    <span class="text-sm font-medium text-muted-foreground">In Progress</span>
                </div>
                <div class="space-y-3">
                    <div class="flex items-center gap-3 rounded-md bg-muted/50 p-3">
                        <div class="h-5 w-5 rounded-sm bg-primary"></div>
                        <span class="flex-1">Design the new dashboard layout</span>
                    </div>
                    <div class="flex items-center gap-3 rounded-md bg-muted/50 p-3">
                        <div class="h-5 w-5 rounded-sm border-2 border-muted-foreground"></div>
                        <span class="flex-1">Develop the API endpoints for user profiles</span>
                    </div>
                    <div class="flex items-center gap-3 rounded-md bg-muted/50 p-3 opacity-60">
                        <div class="h-5 w-5 rounded-sm border-2 border-muted-foreground"></div>
                        <span class="flex-1 line-through">Fix authentication bug</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>x