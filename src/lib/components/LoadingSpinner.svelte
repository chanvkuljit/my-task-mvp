<script lang="ts">
	export let size: 'sm' | 'md' | 'lg' = 'md';
	export let color: string = 'border-blue-600';

	const sizeClasses = {
		sm: 'h-4 w-4 border-2',
		md: 'h-8 w-8 border-3',
		lg: 'h-12 w-12 border-4'
	};
</script>

<div
	class="inline-block animate-spin rounded-full border-solid border-t-transparent {sizeClasses[
		size
	]} {color}"
	role="status"
	aria-label="Loading"
>
	<span class="sr-only">Loading...</span>
</div>
