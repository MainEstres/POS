import { Search } from "lucide-react";
import { Input } from "../atoms/Input";

interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> { }

export const SearchBar = (props: SearchBarProps) => {
    return (
        <div className="relative w-full max-w-md">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Search className="h-4 w-4 opacity-50" />
            </div>
            <Input className="pl-9 bg-white/60 focus:bg-white/80" placeholder="Buscar productos..." {...props} />
        </div>
    );
};
