<script lang="ts">
	import { superForm } from 'sveltekit-superforms';
	import type { PageData } from './$types';
	import * as Card from '$lib/components/ui/card';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { Button } from '$lib/components/ui/button';
	import { Textarea } from '$lib/components/ui/textarea';
	import * as Select from '$lib/components/ui/select';

	let { data, form } = $props();
	const { form: formData, errors, constraints, enhance, delayed } = superForm(data.form);
</script>

<div class="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
	<div class="mb-8 flex items-center justify-between">
		<h1 class="text-foreground text-2xl font-bold">Edit Task</h1>
		<form method="POST" action="?/delete" use:enhance>
			<Button
				type="submit"
				variant="destructive"
				size="sm"
				onclick={(e: MouseEvent) => {
					if (!confirm('Are you sure you want to delete this task?')) {
						e.preventDefault();
					}
				}}
			>
				Delete Task
			</Button>
		</form>
	</div>

	{#if form?.error}
		<div class="bg-destructive/15 text-destructive mb-6 rounded-md p-4 text-sm">
			{form.error}
		</div>
	{/if}

	<Card.Root>
		<Card.Content class="p-6">
			<form method="POST" action="?/update" use:enhance class="space-y-6">
				<div class="space-y-2">
					<Label for="title">Title</Label>
					<Input
						id="title"
						name="title"
						type="text"
						aria-invalid={$errors.title ? 'true' : undefined}
						bind:value={$formData.title}
						{...$constraints.title}
					/>
					{#if $errors.title}
						<p class="text-destructive text-sm">{$errors.title}</p>
					{/if}
				</div>

				<div class="space-y-2">
					<Label for="description">Description</Label>
					<Textarea
						id="description"
						name="description"
						rows={3}
						aria-invalid={$errors.description ? 'true' : undefined}
						bind:value={$formData.description}
						{...$constraints.description}
					/>
					{#if $errors.description}
						<p class="text-destructive text-sm">{$errors.description}</p>
					{/if}
				</div>

				<div class="grid gap-6 sm:grid-cols-2">
					<div class="space-y-2">
						<Label for="priority">Priority</Label>
						<Select.Root type="single" name="priority" bind:value={$formData.priority}>
							<Select.Trigger {...$constraints.priority}>
								{$formData.priority ? $formData.priority : 'Select a priority'}
							</Select.Trigger>
							<Select.Content>
								<Select.Item value="Low">Low</Select.Item>
								<Select.Item value="Medium">Medium</Select.Item>
								<Select.Item value="High">High</Select.Item>
							</Select.Content>
						</Select.Root>
						{#if $errors.priority}
							<p class="text-destructive text-sm">{$errors.priority}</p>
						{/if}
					</div>

					<div class="space-y-2">
						<Label for="due_date">Due Date</Label>
						<Input
							id="due_date"
							name="due_date"
							type="date"
							bind:value={$formData.due_date}
							{...$constraints.due_date}
						/>
						{#if $errors.due_date}
							<p class="text-destructive text-sm">{$errors.due_date}</p>
						{/if}
					</div>
				</div>

				<div class="space-y-2">
					<Label for="status">Status</Label>
					<Select.Root type="single" name="status" bind:value={$formData.status}>
						<Select.Trigger {...$constraints.status}>
							{$formData.status ? $formData.status : 'Select a status'}
						</Select.Trigger>
						<Select.Content>
							<Select.Item value="Pending">Pending</Select.Item>
							<Select.Item value="In Progress">In Progress</Select.Item>
							<Select.Item value="Completed">Completed</Select.Item>
						</Select.Content>
					</Select.Root>
					{#if $errors.status}
						<p class="text-destructive text-sm">{$errors.status}</p>
					{/if}
				</div>

				<div class="flex justify-end gap-4">
					<Button href="/dashboard" variant="outline">Cancel</Button>
					<Button type="submit" disabled={$delayed}>
						{#if $delayed}
							Saving...
						{:else}
							Save Changes
						{/if}
					</Button>
				</div>
			</form>
		</Card.Content>
	</Card.Root>
</div>
