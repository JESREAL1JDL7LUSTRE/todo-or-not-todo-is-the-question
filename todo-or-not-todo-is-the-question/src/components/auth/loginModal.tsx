import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";

interface LoginModalProps {
    open: boolean;
    onSuccess: (token: string) => void;
}

type Mode = "login" | "register";

const API = "http://localhost:5000/api/auth";

export default function LoginModal({ open, onSuccess }: LoginModalProps) {
    const [mode, setMode] = useState<Mode>("login");
    const [form, setForm] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        username: "",
        password: "",
    });
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
        setError(null);
    };

    const handleSubmit = async () => {
        setError(null);

        if (!form.username.trim() || !form.password.trim()) {
            setError("Username and password are required.");
            return;
        }
        if (mode === "register" && (!form.firstName.trim() || !form.lastName.trim())) {
            setError("First name and last name are required.");
            return;
        }

        setLoading(true);
        try {
            const body =
                mode === "login"
                    ? { username: form.username, password: form.password }
                    : form;

            const res = await fetch(`${API}/${mode}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Something went wrong.");
                return;
            }

            if (mode === "register") {
                // After registering, switch to login
                setMode("login");
                setForm((prev) => ({ ...prev, password: "" }));
                setError(null);
                return;
            }

            localStorage.setItem("token", data.token);
            onSuccess(data.token);
        } catch {
            setError("Could not connect to the server.");
        } finally {
            setLoading(false);
        }
    };

    const switchMode = () => {
        setMode((m) => (m === "login" ? "register" : "login"));
        setError(null);
    };

    return (
        <Dialog open={open}>
            <DialogContent
                className="sm:max-w-md"
                // Prevent closing by clicking outside — user must authenticate
                onInteractOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-xl font-semibold">
                        {mode === "login" ? "Welcome back" : "Create an account"}
                    </DialogTitle>
                    <p className="text-sm text-muted-foreground">
                        {mode === "login"
                            ? "Sign in to access your todos."
                            : "Register to start managing your todos."}
                    </p>
                </DialogHeader>

                <div className="grid gap-4 py-2">
                    {mode === "register" && (
                        <>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <Label htmlFor="firstName">First Name <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="firstName"
                                        value={form.firstName}
                                        onChange={set("firstName")}
                                        placeholder="Juan"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="lastName">Last Name <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="lastName"
                                        value={form.lastName}
                                        onChange={set("lastName")}
                                        placeholder="dela Cruz"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="middleName">
                                    Middle Name{" "}
                                    <span className="text-muted-foreground text-xs">(optional)</span>
                                </Label>
                                <Input
                                    id="middleName"
                                    value={form.middleName}
                                    onChange={set("middleName")}
                                    placeholder="Santos"
                                />
                            </div>
                        </>
                    )}

                    <div className="space-y-1">
                        <Label htmlFor="username">Username <span className="text-destructive">*</span></Label>
                        <Input
                            id="username"
                            value={form.username}
                            onChange={set("username")}
                            placeholder="juandelacruz"
                            autoComplete="username"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="password">Password <span className="text-destructive">*</span></Label>
                        <Input
                            id="password"
                            type="password"
                            value={form.password}
                            onChange={set("password")}
                            placeholder="••••••••"
                            autoComplete={mode === "login" ? "current-password" : "new-password"}
                            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                        />
                    </div>

                    {error && (
                        <p className="text-sm font-medium text-destructive bg-destructive/10 px-3 py-2 rounded-md">
                            {error}
                        </p>
                    )}
                </div>

                <div className="flex flex-col gap-3 pt-1">
                    <Button onClick={handleSubmit} disabled={loading} className="w-full">
                        {loading
                            ? "Please wait…"
                            : mode === "login"
                            ? "Sign In"
                            : "Create Account"}
                    </Button>

                    <p className="text-center text-sm text-muted-foreground">
                        {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                        <button
                            type="button"
                            onClick={switchMode}
                            className="font-medium text-primary underline-offset-4 hover:underline"
                        >
                            {mode === "login" ? "Register" : "Sign in"}
                        </button>
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}