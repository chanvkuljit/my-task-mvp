<script lang="ts">
	import { superForm } from 'sveltekit-superforms';
	import LoadingSpinner from '$lib/components/LoadingSpinner.svelte';
	import type { PageData } from './$types';
	import * as Card from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Button } from '$lib/components/ui/button';

	let { data, form } = $props();
	const { form: formData, errors, constraints, enhance, delayed } = superForm(data.form);
</script>

<div class="bg-muted/50 flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
	<Card.Root class="w-full max-w-md">
		<Card.Header class="text-center">
			<Card.Title class="text-3xl font-bold">Sign in to your account</Card.Title>
			<Card.Description>
				Or <a href="/register" class="text-primary hover:text-primary/90 font-medium"
					>create a new account</a
				>
			</Card.Description>
		</Card.Header>
		<Card.Content>
			{#if form?.error}
				<div class="bg-destructive/15 text-destructive mb-6 rounded-md p-4 text-sm">
					{form.error}
				</div>
			{/if}

			<form class="space-y-6" method="POST" use:enhance>
				<div class="space-y-4">
					<div class="space-y-2">
						<Label for="email">Email address</Label>
						<Input
							id="email"
							name="email"
							type="email"
							autocomplete="email"
							aria-invalid={$errors.email ? 'true' : undefined}
							bind:value={$formData.email}
							{...$constraints.email}
							placeholder="you@example.com"
						/>
						{#if $errors.email}
							<p class="text-destructive text-sm">{$errors.email}</p>
						{/if}
					</div>
					<div class="space-y-2">
						<Label for="password">Password</Label>
						<Input
							id="password"
							name="password"
							type="password"
							autocomplete="current-password"
							aria-invalid={$errors.password ? 'true' : undefined}
							bind:value={$formData.password}
							{...$constraints.password}
							placeholder="••••••••"
						/>
						{#if $errors.password}
							<p class="text-destructive text-sm">{$errors.password}</p>
						{/if}
					</div>
				</div>

				<Button type="submit" disabled={$delayed} class="w-full">
					{#if $delayed}
						<LoadingSpinner size="sm" color="border-primary-foreground" />
						<span class="ml-2">Signing in...</span>
					{:else}
						Sign in
					{/if}
				</Button>
			</form>
		</Card.Content>
	</Card.Root>
</div>
