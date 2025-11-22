import { redirect, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { safeGetSession, supabase }, url }) => {
    const { session } = await safeGetSession();

    if (!session) {
        throw redirect(303, '/login');
    }

    const sort = url.searchParams.get('sort') ?? 'created_at';
    const status = url.searchParams.get('status');
    const priority = url.searchParams.get('priority');
    const search = url.searchParams.get('search') ?? '';

    let query = supabase
        .from('tasks')
        .select('*')
        .order(sort, { ascending: sort === 'due_date' });

    if (status) {
        query = query.eq('status', status);
    }

    if (priority) {
        query = query.eq('priority', priority);
    }

    if (search) {
        query = query.ilike('title', `%${search}%`);
    }

    const { data: tasks, error } = await query;

    if (error) {
        console.error('Error fetching tasks:', error);
        return { tasks: [], search };
    }

    return { tasks, search };
};

export const actions: Actions = {
    toggleStatus: async ({ request, locals: { supabase, safeGetSession } }) => {
        const { session } = await safeGetSession();
        if (!session) {
            throw redirect(303, '/login');
        }

        const formData = await request.formData();
        const taskId = formData.get('taskId') as string;
        const currentStatus = formData.get('currentStatus') as string;

        // Toggle status: if Completed -> Pending, otherwise -> Completed
        const newStatus = currentStatus === 'Completed' ? 'Pending' : 'Completed';

        const { error } = await supabase
            .from('tasks')
            .update({ status: newStatus })
            .eq('id', taskId)
            .eq('user_id', session.user.id);

        if (error) {
            return fail(500, { error: error.message });
        }

        return { success: true };
    }
};
