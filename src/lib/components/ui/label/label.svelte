<script lang="ts">
	import { Label as BitsLabel } from 'bits-ui';
	import { cn } from '$lib/utils';

	let { class: className = undefined, ref = $bindable(null), children, ...restProps } = $props();
</script>

<BitsLabel.Root
	bind:ref
	class={cn(
		'text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</BitsLabel.Root>
