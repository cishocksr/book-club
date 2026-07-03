import Link from "next/link";
import { Button } from "@/components/ui/button";

export function MarketingNav() {
    return (
        <header className="border-b">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
                <Link href="/" className="text-xl font-bold">
                    BookClub
                </Link>

                <nav className="flex items-center gap-6">
                    <Link href="/features">Features</Link>
                    <Link href="/discover">Explore Clubs</Link>

                    <Button variant="ghost">
                        <Link href="/auth/sign-in">Sign In</Link>
                    </Button>

                    <Button>
                        <Link href="/auth/sign-up">Get Started</Link>
                    </Button>
                </nav>
            </div>
        </header>
    );
}