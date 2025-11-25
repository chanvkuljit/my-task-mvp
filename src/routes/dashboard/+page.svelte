<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';
	import { formatDate } from '$lib/utils';
	import LoadingSpinner from '$lib/components/LoadingSpinner.svelte';
	import { Button } from '$lib/components/ui/button';
	import { Input } from '$lib/components/ui/input';
	import * as Card from '$lib/components/ui/card';
	import { Badge, type BadgeVariant } from '$lib/components/ui/badge';
	import * as Select from '$lib/components/ui/select';
	import { page } from '$app/stores';

	let { data } = $props();
	let { tasks } = $derived(data);
	let searchValue = $state(data.search || '');
	let togglingTaskId = $state<string | null>(null);

	$effect(() => {
		searchValue = data.search || '';
	});

	function handleSearch() {
		const params = new URLSearchParams(window.location.search);
		if (searchValue) {
			params.set('search', searchValue);
		} else {
			params.delete('search');
		}
		goto(`?${params.toString()}`);
	}

	function updateFilter(key: string, value: string) {
		const params = new URLSearchParams($page.url.searchParams);
		if (value && value !== 'all') {
			params.set(key, value);
		} else {
			params.delete(key);
		}
		goto(`?${params.toString()}`);
	}

	function getPriorityVariant(priority: string): BadgeVariant {
		switch (priority) {
			case 'High':
				return 'destructive';
			case 'Medium':
				return 'secondary'; // You might want to customize this for yellow
			case 'Low':
				return 'outline';
			default:
				return 'secondary';
		}
	}
</script>

<div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
	<div class="mb-8 flex items-center justify-between">
		<h1 class="text-foreground text-2xl font-bold">My Tasks</h1>
		<Button href="/tasks/new">Create Task</Button>
	</div>

	<!-- Search and Filters -->
	<Card.Root class="mb-6">
		<Card.Content class="space-y-4 p-4">
			<!-- Search Input -->
			<div class="flex gap-2">
				<Input
					type="text"
					bind:value={searchValue}
					onkeydown={(e) => e.key === 'Enter' && handleSearch()}
					placeholder="Search tasks by title..."
					class="flex-1"
				/>
				<Button onclick={handleSearch}>Search</Button>
				{#if searchValue}
					<Button
						variant="outline"
						onclick={() => {
							searchValue = '';
							handleSearch();
						}}
					>
						Clear
					</Button>
				{/if}
			</div>

			<!-- Filters -->
			<div class="flex flex-wrap gap-4">
				<div class="flex items-center gap-2">
					<span class="text-foreground text-sm font-medium">Status:</span>
					<Select.Root
						type="single"
						value={$page.url.searchParams.get('status') ?? 'all'}
						onValueChange={(v) => updateFilter('status', v)}
					>
						<Select.Trigger class="w-[140px]">
							{($page.url.searchParams.get('status') ?? 'all') === 'all'
								? 'All'
								: $page.url.searchParams.get('status')}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="all">All</Select.Item>
							<Select.Item value="Pending">Pending</Select.Item>
							<Select.Item value="In Progress">In Progress</Select.Item>
							<Select.Item value="Completed">Completed</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>
				<div class="flex items-center gap-2">
					<span class="text-foreground text-sm font-medium">Priority:</span>
					<Select.Root
						type="single"
						value={$page.url.searchParams.get('priority') ?? 'all'}
						onValueChange={(v) => updateFilter('priority', v)}
					>
						<Select.Trigger class="w-[140px]">
							{($page.url.searchParams.get('priority') ?? 'all') === 'all'
								? 'All'
								: $page.url.searchParams.get('priority')}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="all">All</Select.Item>
							<Select.Item value="High">High</Select.Item>
							<Select.Item value="Medium">Medium</Select.Item>
							<Select.Item value="Low">Low</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>
				<div class="flex items-center gap-2">
					<span class="text-foreground text-sm font-medium">Sort:</span>
					<Select.Root
						type="single"
						value={$page.url.searchParams.get('sort') ?? 'created_at'}
						onValueChange={(v) => updateFilter('sort', v)}
					>
						<Select.Trigger class="w-[140px]">
							{($page.url.searchParams.get('sort') ?? 'created_at') === 'created_at'
								? 'Newest'
								: 'Due Date'}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="created_at">Newest</Select.Item>
							<Select.Item value="due_date">Due Date</Select.Item>
						</Select.Content>
					</Select.Root>
				</div>
			</div>
		</Card.Content>
	</Card.Root>

	{#if tasks.length === 0}
		<div class="border-border rounded-lg border border-dashed p-12 text-center">
			<h3 class="text-foreground mt-2 text-sm font-semibold">No tasks</h3>
			<p class="text-muted-foreground mt-1 text-sm">
				{searchValue ? 'No tasks match your search.' : 'Get started by creating a new task.'}
			</p>
			<div class="mt-6">
				{#if searchValue}
					<Button
						onclick={() => {
							searchValue = '';
							handleSearch();
						}}
					>
						Clear Search
					</Button>
				{:else}
					<Button href="/tasks/new">Create Task</Button>
				{/if}
			</div>
		</div>
	{:else}
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each tasks as task (task.id)}
				<Card.Root class="flex flex-col transition-shadow hover:shadow-md">
					<Card.Header class="flex flex-row items-start justify-between space-y-0 pb-2">
						<Card.Title class="text-lg font-semibold">{task.title}</Card.Title>
						<Badge variant={getPriorityVariant(task.priority)}>
							{task.priority}
						</Badge>
					</Card.Header>
					<Card.Content class="flex-1">
						<p class="text-muted-foreground line-clamp-3 text-sm">
							{task.description || 'No description'}
						</p>
					</Card.Content>
					<Card.Footer class="flex flex-col items-stretch gap-3 border-t pt-4">
						<div class="text-muted-foreground flex items-center justify-between text-xs">
							<span>Due: {formatDate(task.due_date)}</span>
							<span class="capitalize">{task.status}</span>
						</div>
						<div class="flex justify-end gap-2">
							<!-- Quick Status Toggle -->
							<form
								method="POST"
								action="?/toggleStatus"
								use:enhance={() => {
									togglingTaskId = task.id;
									return async ({ update }) => {
										await update();
										togglingTaskId = null;
									};
								}}
							>
								<input type="hidden" name="taskId" value={task.id} />
								<input type="hidden" name="currentStatus" value={task.status} />
								<Button
									type="submit"
									variant="ghost"
									size="sm"
									disabled={togglingTaskId === task.id}
									class="text-primary hover:text-primary/80"
								>
									{#if togglingTaskId === task.id}
										<LoadingSpinner size="sm" color="border-primary" />
									{:else}
										{task.status === 'Completed' ? '↩️' : '✓'}
									{/if}
									<span class="ml-2">{task.status === 'Completed' ? 'Reopen' : 'Complete'}</span>
								</Button>
							</form>
							<Button
								href={`/tasks/${task.id}/edit`}
								variant="ghost"
								size="sm"
								class="text-primary hover:text-primary/80"
							>
								Edit
							</Button>
						</div>
					</Card.Footer>
				</Card.Root>
			{/each}
		</div>
	{/if}
</div>
