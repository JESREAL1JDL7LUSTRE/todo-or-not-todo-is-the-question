import type { Todo } from "../../types";
import { Button } from "../ui/button";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useState } from "react";
import { Plus } from "lucide-react";

interface AddTodoDialogProps {
    onAdd: (todo: Omit<Todo, "id" | "isCustom">) => void;
}

export default function AddTodoDialog({ onAdd }: AddTodoDialogProps) {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [userId, setUserId] = useState<number>(1);
    const [error, setError] = useState<string | null>(null);

    const handleAdd = () => {
        if (!title.trim()) {
            setError("Title is required.");
            return;
        }
        if (userId < 1 || userId > 10) {
            setError("User ID must be between 1 and 10.");
            return;
        }

        onAdd({
            title: title.trim(),
            description: description.trim(),
            status: "pending",
            dateAdded: new Date().toISOString(),
            dateCompleted: "",
            userId,
        });

        setTitle("");
        setDescription("");
        setUserId(1);
        setError(null);
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Todo
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Add New Todo</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                    <div className="space-y-1">
                        <Label htmlFor="title">
                            Title <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="title"
                            value={title}
                            onChange={(e) => { setTitle(e.target.value); setError(null); }}
                            placeholder="e.g. Buy groceries"
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="description">Description</Label>
                        <textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Optional details…"
                            className="w-full border border-input rounded-md px-3 py-2 text-sm resize-none bg-background"
                            rows={3}
                        />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="userId">
                            User ID <span className="text-destructive">*</span>{" "}
                            <span className="text-muted-foreground text-xs">(1–10)</span>
                        </Label>
                        <Input
                            id="userId"
                            type="number"
                            min={1}
                            max={10}
                            value={userId}
                            onChange={(e) => { setUserId(Number(e.target.value)); setError(null); }}
                        />
                    </div>
                    {error && (
                        <p className="text-xs text-destructive">{error}</p>
                    )}
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleAdd}>Add Todo</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}