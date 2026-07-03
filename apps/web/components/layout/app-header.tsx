import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function AppHeader() {
    return (
        <header className="flex h-16 items-center justify-between border-b px-6">
            <h1 className="text-xl font-semibold">Discover</h1>

            <div className="flex items-center gap-4">
                <div className="relative w-72">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input className="pl-9" placeholder="Search clubs..." />
                </div>

                <Bell className="h-5 w-5 cursor-pointer" />

                <Avatar>
                    <AvatarFallback>CS</AvatarFallback>
                </Avatar>
            </div>
        </header>
    );
}