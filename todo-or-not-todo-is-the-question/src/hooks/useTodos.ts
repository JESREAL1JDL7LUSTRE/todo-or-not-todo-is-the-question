import { useState, useEffect } from 'react';
import type { Todo } from '../types';

const API = 'http://localhost:5000/api/todos';

function authHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
}

export function useTodos() {
    // Seed state from localStorage immediately — no flicker on refresh
    const [todos, setTodos] = useState<Todo[]>(
        () => JSON.parse(localStorage.getItem('todos') || '[]')
    );
    const [favorites, setFavorites] = useState<Todo[]>(
        () => JSON.parse(localStorage.getItem('favorites') || '[]')
    );
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // On mount: fetch from backend and sync the localStorage cache
    useEffect(() => {
        setLoading(true);
        fetch(API, { headers: authHeaders() })
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch todos');
                return res.json();
            })
            .then((data: Todo[]) => {
                setTodos(data);
                localStorage.setItem('todos', JSON.stringify(data));
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    // POST to backend → update state + localStorage cache
    const addTodo = async (todo: Omit<Todo, 'id' | 'isCustom'>) => {
        try {
            const res = await fetch(API, {
                method: 'POST',
                headers: authHeaders(),
                body: JSON.stringify(todo),
            });
            if (!res.ok) throw new Error('Failed to create todo');
            const created: Todo = await res.json();
            const updated = [...todos, created];
            setTodos(updated);
            localStorage.setItem('todos', JSON.stringify(updated));
        } catch (err: any) {
            setError(err.message);
        }
    };

    // DELETE from backend → remove from state + localStorage cache
    const deleteTodo = async (id: number) => {
        try {
            const res = await fetch(`${API}/${id}`, {
                method: 'DELETE',
                headers: authHeaders(),
            });
            if (!res.ok) throw new Error('Failed to delete todo');
            const updated = todos.filter((t) => t.id !== id);
            setTodos(updated);
            localStorage.setItem('todos', JSON.stringify(updated));
        } catch (err: any) {
            setError(err.message);
        }
    };

    const toggleFavorite = (todo: Todo) => {
        const isFav = favorites.some((f) => f.id === todo.id);
        const updated = isFav
            ? favorites.filter((f) => f.id !== todo.id)
            : [...favorites, todo];
        setFavorites(updated);
        localStorage.setItem('favorites', JSON.stringify(updated));
    };

    return { todos, favorites, loading, error, addTodo, deleteTodo, toggleFavorite };
}