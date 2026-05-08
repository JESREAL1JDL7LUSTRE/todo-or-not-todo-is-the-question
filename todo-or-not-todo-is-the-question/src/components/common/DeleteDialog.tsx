import { useState } from "react";
import { Button } from "../ui/button";
import { Dialog, 
    DialogContent,
    DialogFooter, 
    DialogHeader, 
    DialogTitle, 
    DialogTrigger } from "../ui/dialog";


interface DeleteDialogProps {
    onConfirm: () => void;
}

export default function DeleteDialog({ onConfirm }: DeleteDialogProps) {
    const [open, setOpen] = useState<boolean>(false);

    const handleConfirm = () => {
        onConfirm();
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="destructive">
                    Delete
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Confirm Deletion</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-muted-foreground">
                    Are you sure you want to delete this item? This action cannot be undone.
                </p>
                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button variant="destructive" onClick={handleConfirm}>
                        Delete
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
