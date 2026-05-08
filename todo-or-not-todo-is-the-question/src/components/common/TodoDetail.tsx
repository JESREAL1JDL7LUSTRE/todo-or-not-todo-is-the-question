import { useNavigate, useParams } from "react-router-dom";
import type { Todo } from "../../types";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, CheckCircle2, Clock } from "lucide-react";

export default function TodoDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [todo, setTodo] = useState<Todo | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Check custom todos stored locally first
        const custom: Todo[] = JSON.parse(localStorage.getItem("custom") || "[]");
        const localTodo = custom.find((t) => t.id === Number(id));

        if (localTodo) {
            setTodo(localTodo);
            setLoading(false);
            return;
        }

        const token = localStorage.getItem("token");

        // Fixed: https → http, fixed broken .then chain (return was inside throw block)
        fetch(`http://localhost:5000/api/todos/${id}`, {
            headers: {
                "Content-Type": "application/json",
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
        })
            .then((response) => {
                if (!response.ok) throw new Error("Failed to fetch todo");
                return response.json(); // Fixed: was unreachably inside the throw block
            })
            .then((data: Todo) => setTodo(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="container mx-auto p-6 max-w-2xl">
                <div className="animate-pulse space-y-4">
                    <div className="h-8 bg-muted rounded w-1/3" />
                    <div className="h-6 bg-muted rounded w-2/3" />
                    <div className="h-24 bg-muted rounded" />
                </div>
            </div>
        );
    }

    if (error || !todo) {
        return (
            <div className="container mx-auto p-6 max-w-2xl">
                <Button variant="outline" className="mb-6" onClick={() => navigate(-1)}>
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back
                </Button>
                <div className="text-center py-16 text-muted-foreground">
                    <p className="text-lg font-medium">Todo not found</p>
                    {error && <p className="text-sm mt-1">{error}</p>}
                </div>
            </div>
        );
    }

    const isDone = todo.status?.toLowerCase() === "done";

    return (
        <div className="container mx-auto p-6 max-w-2xl">
            <Button variant="outline" className="mb-6 gap-2" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-4 w-4" /> Back
            </Button>

            <div className="space-y-4">
                <div className="flex items-start gap-3">
                    <h1 className="text-2xl font-bold leading-tight flex-1">
                        {todo.title}
                    </h1>
                    <Badge
                        variant={isDone ? "default" : "secondary"}
                        className="gap-1.5 shrink-0"
                    >
                        {isDone ? (
                            <CheckCircle2 className="h-3 w-3" />
                        ) : (
                            <Clock className="h-3 w-3" />
                        )}
                        {isDone ? "Done" : "Pending"}
                    </Badge>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                    {todo.description || (
                        <span className="italic opacity-60">No description provided.</span>
                    )}
                </p>

                <div className="border-t pt-4 text-sm text-muted-foreground space-y-2">
                    <p className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 shrink-0" />
                        <span className="font-medium text-foreground">Created:</span>
                        {todo.dateAdded
                            ? new Date(todo.dateAdded as string).toLocaleString()
                            : "—"}
                    </p>
                    {todo.dateCompleted && (
                        <p className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
                            <span className="font-medium text-foreground">Completed:</span>
                            {new Date(todo.dateCompleted as string).toLocaleString()}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}