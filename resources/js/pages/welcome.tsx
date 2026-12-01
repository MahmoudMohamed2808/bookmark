import { Head, Link, usePage } from '@inertiajs/react';
import {
    Activity,
    Bell,
    Bookmark,
    Code2,
    DatabaseBackup,
    FolderTree,
    LayoutDashboard,
    Library,
    LogOut,
    Tag,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import AppearanceToggleTab from '@/components/appearance-tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { login, logout, register } from '@/routes/filament/admin/auth';
import { dashboard } from '@/routes/filament/admin/pages';
import activityLogs from '@/routes/filament/admin/resources/activity-logs';
import backups from '@/routes/filament/admin/resources/backups';
import bookmarks from '@/routes/filament/admin/resources/bookmarks';
import categories from '@/routes/filament/admin/resources/categories';
import collections from '@/routes/filament/admin/resources/collections';
import reminders from '@/routes/filament/admin/resources/reminders';
import snippets from '@/routes/filament/admin/resources/snippets';
import tags from '@/routes/filament/admin/resources/tags';
import type { User } from '@/types';

type Service = {
    name: string;
    description: string;
    icon: LucideIcon;
    href: string;
};

const services: Service[] = [
    {
        name: 'Bookmarks',
        description:
            'Save, organize and revisit your favorite links with tags, notes and smart metadata.',
        icon: Bookmark,
        href: bookmarks.index().url,
    },
    {
        name: 'Categories',
        description:
            'Structure your library into a clean, hierarchical tree that scales with you.',
        icon: FolderTree,
        href: categories.index().url,
    },
    {
        name: 'Collections',
        description:
            'Group bookmarks into curated collections for focused browsing sessions.',
        icon: Library,
        href: collections.index().url,
    },
    {
        name: 'Reminders',
        description:
            'Never lose track of a link again — schedule reminders to come back to it.',
        icon: Bell,
        href: reminders.index().url,
    },
    {
        name: 'Snippets',
        description:
            'Keep reusable code snippets and text templates safe, tagged and searchable.',
        icon: Code2,
        href: snippets.index().url,
    },
    {
        name: 'Tags',
        description:
            'Label everything with flexible tags for instant, cross-cutting discovery.',
        icon: Tag,
        href: tags.index().url,
    },
    {
        name: 'Backups',
        description:
            'Automated, scheduled backups keep your library safe and restorable.',
        icon: DatabaseBackup,
        href: backups.index().url,
    },
    {
        name: 'Activity Logs',
        description:
            'A complete audit trail of every change, so nothing happens silently.',
        icon: Activity,
        href: activityLogs.index().url,
    },
];

const getInitials = (name: string): string => name.trim().slice(0, 2).toUpperCase();

export default function Welcome() {
    const { auth } = usePage().props;
    const user: User | null = auth.user;

    return (
        <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
            <Head title="Welcome" />

            {/* Animated aurora background */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(245,158,11,0.04))]" />
                <div className="absolute -top-40 left-1/4 h-[36rem] w-[36rem] rounded-full bg-amber-500/25 blur-[120px] animate-aurora dark:bg-amber-600/20" />
                <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-orange-400/20 blur-[120px] animate-aurora-delayed dark:bg-orange-700/15" />
                <div className="absolute -bottom-48 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-yellow-300/15 blur-[120px] animate-aurora-slow dark:bg-yellow-500/10" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(120,120,120,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(120,120,120,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
            </div>

            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 text-sm font-semibold"
                    >
                        <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-amber-500 text-amber-950 shadow-sm">
                            <AppLogoIcon className="size-5 fill-current" />
                        </div>
                        <span className="text-base tracking-tight">BookMark</span>
                    </Link>

                    <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
                        <a href="#services" className="transition-colors hover:text-foreground">
                            Services
                        </a>
                        <Link
                            href={dashboard()}
                            className="transition-colors hover:text-foreground"
                        >
                            Admin
                        </Link>
                    </nav>

                    <div className="flex items-center gap-3">
                        <AppearanceToggleTab />

                        {user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button
                                        type="button"
                                        aria-label="User menu"
                                        className="rounded-full outline-none ring-offset-background transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                    >
                                        <Avatar className="size-9 border border-border">
                                            <AvatarImage src={user.avatar} alt={user.name} />
                                            <AvatarFallback className="bg-amber-500/15 text-sm font-semibold text-amber-700 dark:text-amber-400">
                                                {getInitials(user.name)}
                                            </AvatarFallback>
                                        </Avatar>
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuLabel>
                                        <div className="flex flex-col gap-0.5">
                                            <span className="truncate font-medium">{user.name}</span>
                                            <span className="truncate text-xs font-normal text-muted-foreground">
                                                {user.email}
                                            </span>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                            <Link href={dashboard()}>
                                                <LayoutDashboard />
                                                Control Panel
                                            </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href={logout()} as="button">
                                            <LogOut />
                                            Log out
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <>
                                <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                                    <Link href={login()}>Log in</Link>
                                </Button>
                                <Button asChild size="sm">
                                    <Link href={register()}>Get started</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-6 pt-24 pb-20 text-center lg:pt-32">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                    <span className="size-1.5 rounded-full bg-amber-500" />
                    Your personal knowledge vault
                </span>

                <h1 className="mt-8 max-w-3xl text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                    Every link, snippet and idea —{' '}
                    <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 bg-clip-text text-transparent dark:from-amber-400 dark:via-orange-300 dark:to-amber-400">
                        organized for good
                    </span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    BookMark is your all-in-one command center for the web. Save links,
                    structure them into collections, store snippets and never forget a
                    reminder again — all inside a beautiful control panel.
                </p>

                <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
                    {user ? (
                        <Button asChild size="lg">
                            <Link href={dashboard()}>
                                <LayoutDashboard />
                                Open Control Panel
                            </Link>
                        </Button>
                    ) : (
                        <>
                            <Button asChild size="lg">
                                <Link href={register()}>Create free account</Link>
                            </Button>
                            <Button asChild variant="outline" size="lg">
                                <a href="#services">Explore services</a>
                            </Button>
                        </>
                    )}
                </div>
            </section>

            {/* Services */}
            <section id="services" className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 pb-28">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Everything you need, in one place
                    </h2>
                    <p className="mt-4 text-muted-foreground">
                        A full suite of tools to capture, organize and protect your
                        digital life — managed from your Filament control panel.
                    </p>
                </div>

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map(({ name, description, icon: Icon, href }) => (
                        <Link
                            key={name}
                            href={href}
                            className="group flex flex-col rounded-xl border border-border bg-card/60 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/5"
                        >
                            <div className="flex size-11 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-amber-950 dark:text-amber-400">
                                <Icon className="size-5" />
                            </div>
                            <h3 className="mt-5 font-semibold">{name}</h3>
                            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                                {description}
                            </p>
                            <span className="mt-5 text-sm font-medium text-amber-600 opacity-0 transition-opacity group-hover:opacity-100 dark:text-amber-400">
                                Open →
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border/60">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
                    <div className="flex items-center gap-2.5">
                        <div className="flex aspect-square size-6 items-center justify-center rounded-md bg-amber-500 text-amber-950">
                            <AppLogoIcon className="size-3.5 fill-current" />
                        </div>
                        <span className="font-medium">BookMark</span>
                    </div>
                    <p>© {new Date().getFullYear()} BookMark. All rights reserved.</p>
                    <Link href={dashboard()} className="transition-colors hover:text-foreground">
                        Control Panel
                    </Link>
                </div>
            </footer>
        </div>
    );
}