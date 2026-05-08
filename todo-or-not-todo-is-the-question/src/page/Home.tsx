import { useState } from "react";
import { useTodos } from "../hooks/useTodos";
import SearchBar from "../components/common/SearchBar";
import AddTodoDialog from "../components/common/AddTodoDialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import TodoCard from "../components/common/TodoCard";
import { Button } from "../components/ui/button";
import { LogOut, Star, ListTodo } from "lucide-react";
import LoginModal from "@/components/auth/loginModal";

const Home = () => {
    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem("token")
    );
    const { todos, favorites, addTodo, deleteTodo, toggleFavorite, loading, error } =
        useTodos();
    const [search, setSearch] = useState<string>("");

    const handleLogout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    const handleLoginSuccess = (t: string) => {
        setToken(t);
    };

    const filteredTodos = todos.filter(
        (todo) =>
            todo.title.toLowerCase().includes(search.toLowerCase()) ||
            (todo.description ?? "").toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            {/* Login modal — shown when not authenticated */}
            <LoginModal open={!token} onSuccess={handleLoginSuccess} />

            {/* Fixed: ms-auto → mx-auto */}
            <div className="container mx-auto p-4 max-w-6xl">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Todo List</h1>
                        <p className="text-sm text-muted-foreground mt-0.5">
                            Manage your tasks, stay organized.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <AddTodoDialog onAdd={addTodo} />
                        {token && (
                            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2">
                                <LogOut className="h-4 w-4" />
                                Logout
                            </Button>
                        )}
                    </div>
                </div>

                {/* Fixed: prop names were "search" / "setSearch" but SearchBar expects "value" / "onchange" */}
                <SearchBar value={search} onchange={setSearch} />

                {error && (
                    <div className="text-sm text-destructive bg-destructive/10 px-4 py-3 rounded-md mb-4">
                        {error}
                    </div>
                )}

                <Tabs defaultValue="all" className="w-full">
                    <TabsList className="mb-6">
                        <TabsTrigger value="all" className="gap-2">
                            <ListTodo className="h-4 w-4" />
                            All Todos
                            {filteredTodos.length > 0 && (
                                <span className="ml-1 text-xs bg-muted rounded-full px-1.5 py-0.5">
                                    {filteredTodos.length}
                                </span>
                            )}
                        </TabsTrigger>
                        <TabsTrigger value="favorites" className="gap-2">
                            <Star className="h-4 w-4" />
                            Favorites
                            {favorites.length > 0 && (
                                <span className="ml-1 text-xs bg-muted rounded-full px-1.5 py-0.5">
                                    {favorites.length}
                                </span>
                            )}
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="all">
                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="h-40 rounded-lg bg-muted animate-pulse"
                                    />
                                ))}
                            </div>
                        ) : filteredTodos.length === 0 ? (
                            <div className="text-center py-20 text-muted-foreground">
                                <ListTodo className="h-10 w-10 mx-auto mb-3 opacity-30" />
                                <p className="font-medium">
                                    {search ? "No todos match your search." : "No todos yet."}
                                </p>
                                {!search && (
                                    <p className="text-sm mt-1">Click "Add Todo" to get started.</p>
                                )}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {filteredTodos.map((todo) => (
                                    <TodoCard
                                        key={todo.id}
                                        todo={todo}
                                        isFavorite={favorites.some((f) => f.id === todo.id)}
                                        onFavorite={toggleFavorite}
                                        onDelete={deleteTodo}
                                    />
                                ))}
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="favorites">
                        {favorites.length === 0 ? (
                            <div className="text-center py-20 text-muted-foreground">
                                <Star className="h-10 w-10 mx-auto mb-3 opacity-30" />
                                <p className="font-medium">No favorites yet.</p>
                                <p className="text-sm mt-1">
                                    Star a todo from the All tab to save it here.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {favorites.map((todo) => (
                                    <TodoCard
                                        key={todo.id}
                                        todo={todo}
                                        isFavorite={true}
                                        onFavorite={toggleFavorite}
                                        onDelete={deleteTodo}
                                    />
                                ))}
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </>
    );
};

export default Home;