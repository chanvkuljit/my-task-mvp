import { fail, redirect } from '@sveltejs/kit';
import { superValidate, type SuperValidated } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const schema = z.object({
    title: z.string().min(1).max(100),
    description: z.string().max(500).optional(),
    priority: z.enum(['Low', 'Medium', 'High']),
    due_date: z.string().refine((val) => !isNaN(Date.parse(val)), {
        message: 'Invalid date'
    }),
    status: z.enum(['Pending', 'In Progress', 'Completed']).default('Pending')
});

export const load: PageServerLoad = async ({ locals: { safeGetSession } }) => {
    const { session } = await safeGetSession();
    if (!session) {
        throw redirect(303, '/login');
    }

    // @ts-ignore
    const form = (await superValidate(zod(schema))) as SuperValidated<z.infer<typeof schema>>;
    return { form };
};

export const actions: Actions = {
    default: async ({ request, locals: { supabase, safeGetSession } }) => {
        const { session } = await safeGetSession();
        if (!session) {
            throw redirect(303, '/login');
        }

        // @ts-ignore
        const form = (await superValidate(request, zod(schema))) as SuperValidated<z.infer<typeof schema>>;

        if (!form.valid) {
            return fail(400, { form, error: '' });
        }

        const { error } = await supabase.from('tasks').insert({
            title: form.data.title,
            description: form.data.description,
            priority: form.data.priority,
            due_date: form.data.due_date,
            status: form.data.status,
            user_id: session.user.id
        });

        if (error) {
            return fail(500, {
                form,
                error: error.message
            });
        }

        throw redirect(303, '/dashboard');
    }
};
