<script lang="ts">
	import { Button as BitsButton } from 'bits-ui';
	import { type ButtonVariant, type ButtonSize, buttonVariants } from './index.js';
	import { cn } from '$lib/utils';

	let {
		class: className = undefined,
		variant = 'default' as ButtonVariant,
		size = 'default' as ButtonSize,
		ref = $bindable(null),
		children,
		...restProps
	} = $props();
</script>

<BitsButton.Root bind:ref class={cn(buttonVariants({ variant, size }), className)} {...restProps}>
	{@render children?.()}
</BitsButton.Root>
