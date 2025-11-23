<script lang="ts">
	import { badgeVariants, type BadgeVariant } from './index.js';
	import { cn } from '$lib/utils';

	let {
		class: className = undefined,
		variant = 'default' as BadgeVariant,
		children,
		...restProps
	} = $props();
</script>

<div class={cn(badgeVariants({ variant }), className)} {...restProps}>
	{@render children?.()}
</div>
