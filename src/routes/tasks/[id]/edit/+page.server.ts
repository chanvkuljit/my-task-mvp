import { fail, redirect } from '@sveltejs/kit';
import { superValidate, type SuperValidated } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const schema = z.object({
    title: z.string().min(1).max(100),
    description: z.string().max(500).optional().nullable(),
    priority: z.enum(['Low', 'Medium', 'High']),
    due_date: z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: 'Invalid date'
    }),
    status: z.enum(['Pending', 'In Progress', 'Completed'])
});

export const load: PageServerLoad = async ({ params, locals: { safeGetSession, supabase } }) => {
    const { session } = await safeGetSession();
    if (!session) {
        throw redirect(303, '/login');
    }

    const { data: task, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('id', params.id)
        .single();

    if (error || !task) {
        throw redirect(303, '/dashboard');
    }

    const form = (await superValidate(
        {
            ...task,
            description: task.description || '', // Handle null description
        },
        // @ts-ignore
        zod(schema)
    )) as SuperValidated<z.infer<typeof schema>>;

    return { form, task };
};

export const actions: Actions = {
    update: async ({ request, params, locals: { supabase, safeGetSession } }) => {
        const { session } = await safeGetSession();
        if (!session) {
            throw redirect(303, '/login');
        }

        // @ts-ignore
        const form = (await superValidate(request, zod(schema))) as SuperValidated<z.infer<typeof schema>>;

        if (!form.valid) {
            return fail(400, { form, error: '' });
        }

        const { error } = await supabase
            .from('tasks')
            .update({
                title: form.data.title,
                description: form.data.description,
                priority: form.data.priority,
                due_date: form.data.due_date,
                status: form.data.status
            })
            .eq('id', params.id)
            .eq('user_id', session.user.id);

        if (error) {
            return fail(500, {
                form,
                error: error.message
            });
        }

        throw redirect(303, '/dashboard');
    },
    delete: async ({ params, locals: { supabase, safeGetSession } }) => {
        const { session } = await safeGetSession();
        if (!session) {
            throw redirect(303, '/login');
        }

        const { error } = await supabase
            .from('tasks')
            .delete()
            .eq('id', params.id)
            .eq('user_id', session.user.id);

        if (error) {
            return fail(500, { error: error.message });
        }

        throw redirect(303, '/dashboard');
    }
};
