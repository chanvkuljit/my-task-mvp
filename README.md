# Task Management Application

A full-stack task management application built with SvelteKit, Supabase, and TailwindCSS.

## Features

- **Authentication**: Sign up, Login, Logout using Supabase Auth.
- **Task Management**: Create, Read, Update, Delete tasks.
- **Filtering & Sorting**: Filter by status/priority and sort by date.
- **Responsive Design**: Optimized for mobile and desktop.
- **Secure**: Row Level Security (RLS) ensures users only see their own tasks.

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- Supabase Account

### Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the root directory with your Supabase credentials:
    ```env
    PUBLIC_SUPABASE_URL=your_supabase_url
    PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```
4.  Set up the database schema:
    - Go to your Supabase SQL Editor.
    - Run the contents of `schema.sql`.

### Running the App

```bash
npm run dev
```

## Tech Stack

- **Framework**: SvelteKit
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Validation**: Zod & SvelteKit Superforms
