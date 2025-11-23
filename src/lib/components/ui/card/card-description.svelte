<script lang="ts">
	import { cn } from '$lib/utils';

	let { class: className = undefined, children, ...restProps } = $props();
</script>

<p class={cn('text-muted-foreground text-sm', className)} {...restProps}>
	{@render children?.()}
</p>
