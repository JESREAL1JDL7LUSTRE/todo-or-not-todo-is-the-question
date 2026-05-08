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
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [favorites, setFavorites] = useState<Todo[]>(
        () => JSON.parse(localStorage.getItem('favorites') || '[]')
    );
    const [custom, setCustom] = useState<Todo[]>(
        () => JSON.parse(localStorage.getItem('custom') || '[]')
    );

    useEffect(() => {
        setLoading(true);
        fetch(API, { headers: authHeaders() })
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch todos');
                return res.json();
            })
            .then(setTodos)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    // Fixed: Omit (not Omni)
    const addTodo = (todo: Omit<Todo, 'id' | 'isCustom'>) => {
        const newTodo: Todo = { ...todo, id: Date.now(), isCustom: true };
        const updated = [...custom, newTodo];
        setCustom(updated);
        localStorage.setItem('custom', JSON.stringify(updated));
    };

    const deleteTodo = (id: number) => {
        const updated = custom.filter((t) => t.id !== id);
        setCustom(updated);
        localStorage.setItem('custom', JSON.stringify(updated));
    };

    const toggleFavorite = (todo: Todo) => {
        const isFav = favorites.some((f) => f.id === todo.id);
        const updated = isFav
            ? favorites.filter((f) => f.id !== todo.id)
            : [...favorites, todo];
        setFavorites(updated);
        localStorage.setItem('favorites', JSON.stringify(updated));
    };

    // Merge API todos + custom todos for the "All" tab
    const allTodos = [...todos, ...custom];

    return { todos: allTodos, favorites, custom, loading, error, addTodo, deleteTodo, toggleFavorite };
}