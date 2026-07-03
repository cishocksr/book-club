import Link from "next/link";
import {
    BookOpen,
    Compass,
    Library,
    MessageSquare,
    Settings,
    Users,
} from "lucide-react";

const links = [
    {
        title: "Discover",
        href: "/discover",
        icon: Compass,
    },
    {
        title: "My Clubs",
        href: "/clubs",
        icon: Library,
    },
    {
        title: "Create Club",
        href: "/clubs/new",
        icon: BookOpen,
    },
    {
        title: "Messages",
        href: "/messages",
        icon: MessageSquare,
    },
    {
        title: "Members",
        href: "/members",
        icon: Users,
    },
    {
        title: "Settings",
        href: "/settings",
        icon: Settings,
    },
];

export function AppSidebar() {
    return (
        <aside className="flex h-screen w-64 flex-col border-r">
            <div className="border-b p-6">
                <h2 className="text-xl font-bold">BookClub</h2>
            </div>

            <nav className="flex flex-col gap-1 p-3">
                {links.map(({ title, href, icon: Icon }) => (
                    <Link
                        key={href}
                        href={href}
                        className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-accent"
                    >
                        <Icon className="h-5 w-5" />
                        <span>{title}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
}