import type { Todo } from "../../types";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Star, StarOff } from "lucide-react";
import DeleteDialog from "./DeleteDialog";

interface TodoCardProps {
    todo: Todo;
    isFavorite?: boolean;
    onFavorite: (todo: Todo) => void;
    onDelete?: (id: number) => void;
}

export default function TodoCard({
    todo,
    isFavorite = false,
    onFavorite,
    onDelete,
}: TodoCardProps) {
    const navigate = useNavigate();
    // Status from API comes as lowercase 'pending'/'Done'; type uses 'Pending'/'Done'
    const isDone =
        todo.status?.toLowerCase() === "done";

    return (
        <Card className="flex flex-col cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 border-border/60">
            <CardHeader
                className="pb-2"
                onClick={() => navigate(`/todos/${todo.id}`)}
            >
                <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base leading-snug line-clamp-2">
                        {todo.title}
                    </CardTitle>
                    <Badge
                        variant={isDone ? "default" : "secondary"}
                        className="shrink-0 text-xs"
                    >
                        {isDone ? "Done" : "Pending"}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="flex flex-col flex-1">
                <p className="text-sm text-muted-foreground line-clamp-3 flex-1 mb-4">
                    {todo.description || (
                        <span className="italic opacity-50">No description</span>
                    )}
                </p>
                {todo.isCustom && (
                    <span className="text-xs text-muted-foreground/60 mb-2 italic">
                        Custom todo
                    </span>
                )}
                <div className="flex gap-2">
                    <Button
                        size="sm"
                        variant={isFavorite ? "default" : "outline"}
                        className="gap-1.5 flex-1"
                        onClick={(e) => {
                            e.stopPropagation();
                            onFavorite(todo);
                        }}
                    >
                        {isFavorite ? (
                            <StarOff className="h-3.5 w-3.5" />
                        ) : (
                            <Star className="h-3.5 w-3.5" />
                        )}
                        {isFavorite ? "Unfavorite" : "Favorite"}
                    </Button>
                    {onDelete && (
                        <div onClick={(e) => e.stopPropagation()}>
                            <DeleteDialog onConfirm={() => onDelete(todo.id)} />
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}