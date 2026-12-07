# Boilerplate

A Next.js starter with Firebase authentication, user roles, an account panel and a basic admin page. It runs without a separate backend: everything talks directly to Firebase.

## Features

- **Navigation**: header with desktop and mobile navigation, language switcher (`en`, `nl`) and theme switcher
- **Authentication**: email/password sign in, register, forgot password and Google sign in
- **Roles**: `user` and `admin`, stored in the Firestore `users` collection
- **Account panel**: view and edit your display name, see account info and change your password (via email)
- **Admin page**: list all users and change their role (admin only)
- **UI components**: shadcn/ui components, including chart wrappers based on Recharts

## Tech stack

- [Next.js](https://nextjs.org/) (App Router), React 19, TypeScript
- [Firebase](https://firebase.google.com/) Authentication and Firestore
- [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/)
- [TanStack Query](https://tanstack.com/query), React Hook Form and Zod

## Getting started

### 1. Create a Firebase project

1. Create a project in the [Firebase console](https://console.firebase.google.com/).
2. Enable **Authentication** and turn on the **Email/Password** and **Google** sign-in providers.
3. Create a **Firestore** database.
4. Add a **web app** to the project and copy its config values.

### 2. Configure the environment

```bash
cp .env.example .env.local
```

Fill in the values from your Firebase web app config.

### 3. Deploy the Firestore rules

The roles are only safe when the rules in `firestore.rules` are active. Copy them into the Firestore **Rules** tab in the console, or deploy them with the Firebase CLI:

```bash
firebase deploy --only firestore:rules
```

### 4. Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Create your first admin

Every new user gets the `user` role. To make the first admin:

1. Register or sign in once, so your profile document is created.
2. In the Firebase console, open **Firestore Database** > `users` > your user document.
3. Change the `role` field from `user` to `admin`.

From then on, admins can change roles of other users on the admin page (`/admin/users`).

## How roles work

When a user signs in for the first time, `context/auth-context.tsx` creates a `users/{uid}` document with `role: "user"`. The role is read from this document and exposed through `useAuthContext()` as `role` and `isAdmin`.

The Firestore rules make sure that:

- users can only read and edit their own profile, and cannot change their own role;
- admins can read all profiles and change roles.

> **Note:** Users that exist in Firebase Authentication but have never signed in through this app do not have a profile document, so they do not show up on the admin page.

If you need stronger guarantees (for example custom claims or listing every Auth user), move the role logic to a server using the Firebase Admin SDK, for example in Next.js route handlers.

## Project structure

```
app/[locale]/      Pages (home, auth, dashboard, profile, admin)
components/        UI, header, auth forms, profile and admin components
context/           Auth and theme providers
firebase/          Firebase config and auth hooks
i18n/              Translations (en, nl) and the useTranslations hook
lib/               Hooks, cookies and utilities
firestore.rules    Firestore security rules
```

## Adding a language

1. Add `i18n/locales/<locale>.json`.
2. Register it in `i18n/index.ts` and in the `locales` array in `proxy.ts`.
3. Add it to `components/header/language-select/language-select.tsx` and the `Locale` type in `types/i18n/index.d.ts`.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Create a production build |
| `npm run start` | Start the production build |
| `npm run lint`  | Run ESLint               |
