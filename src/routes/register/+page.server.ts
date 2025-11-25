import { fail, redirect } from '@sveltejs/kit';
import { superValidate, type SuperValidated } from 'sveltekit-superforms';
import { zod } from 'sveltekit-superforms/adapters';
import { z } from 'zod';
import type { Actions, PageServerLoad } from './$types';

const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    confirmPassword: z.string().min(6)
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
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

        const { error } = await supabase.auth.signUp({
            email: form.data.email,
            password: form.data.password
        });

        if (error) {
            return fail(400, {
                form,
                error: error.message
            });
        }

        // If email confirmation is enabled, we might want to show a message.
        // For now, we'll assume auto-confirm or just redirect to login/dashboard.
        // If auto-confirm is off, they can't login yet.
        // Let's redirect to a "check email" page or just login with a message.
        // For this MVP, let's assume we can just redirect to dashboard if it auto-logs in,
        // or login page if not.

        // Supabase signUp returns a session if auto-confirm is on.
        // If not, session is null.

        // Let's just redirect to dashboard and let the guard handle it, or login.
        throw redirect(303, '/login?message=Registration successful! Please sign in.');
    }
};
