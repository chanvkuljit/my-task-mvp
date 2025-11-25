import { fail, redirect } from '@sveltejs/kit';
import { superValidate, type SuperValidated } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
});

export const load: PageServerLoad = async ({ locals: { safeGetSession } }) => {
    const { session } = await safeGetSession();
    if (session) {
        throw redirect(303, '/dashboard');
    }

    // @ts-ignore
    const form = (await superValidate(zod(schema))) as SuperValidated<z.infer<typeof schema>>;
    return { form };
};

export const actions: Actions = {
    default: async ({ request, locals: { supabase } }) => {
        // @ts-ignore
        const form = (await superValidate(request, zod(schema))) as SuperValidated<z.infer<typeof schema>>;

        if (!form.valid) {
            return fail(400, { form, error: '' });
        }

        const { error } = await supabase.auth.signInWithPassword({
            email: form.data.email,
            password: form.data.password
        });

        if (error) {
            return fail(400, {
                form,
                error: error.message
            });
        }

        throw redirect(303, '/dashboard');
    }
};
