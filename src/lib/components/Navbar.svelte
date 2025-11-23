<script lang="ts">
	import { page } from '$app/stores';
	import { Button } from '$lib/components/ui/button';

	let { session, supabase } = $props();

	const handleLogout = async () => {
		await supabase.auth.signOut();
		window.location.href = '/login';
	};
</script>

<nav class="border-border bg-card border-b">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-16 justify-between">
			<div class="flex">
				<div class="flex flex-shrink-0 items-center">
					<a href="/dashboard" class="text-primary text-xl font-bold">Task Manager</a>
				</div>
			</div>
			<div class="flex items-center">
				{#if session}
					<div class="flex items-center gap-4">
						<span class="text-muted-foreground text-sm">{session.user.email}</span>
						<Button onclick={handleLogout} variant="secondary" size="sm">Logout</Button>
					</div>
				{:else}
					<div class="flex items-center gap-4">
						<Button href="/login" variant="ghost" size="sm">Login</Button>
						<Button href="/register" size="sm">Sign up</Button>
					</div>
				{/if}
			</div>
		</div>
	</div>
</nav>
