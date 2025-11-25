<script lang="ts">
	import { cn } from '$lib/utils';

	let { class: className = undefined, children, ...restProps } = $props();
</script>

<div
	class={cn('bg-card text-card-foreground rounded-lg border shadow-sm', className)}
	{...restProps}
>
	{@render children?.()}
</div>
