import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CRUDOperationsDemo = () => {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [newTodo, setNewTodo] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');

    const API_URL = 'https://jsonplaceholder.typicode.com/todos';

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_URL}?_limit=5`);
            setTodos(response.data);
            setError(null);
        } catch (err) {
            setError('Gagal memuat todos');
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTodo = async (e) => {
        e.preventDefault();
        if (newTodo.trim() === '') return;

        try {
            const response = await axios.post(API_URL, {
                title: newTodo,
                completed: false,
                userId: 1,
            });
            // Pastikan todo baru ditambahkan di depan daftar
            setTodos(prev => [response.data, ...prev]);
            setNewTodo('');
        } catch (err) {
            alert('Gagal menambah todo');
            console.error('Add error:', err);
        }
    };

    const handleDeleteTodo = async (id) => {
        const confirmed = window.confirm('Anda yakin ingin menghapus todo ini?');
        if (!confirmed) return;

        try {
            await axios.delete(`${API_URL}/${id}`);
            setTodos(prev => prev.filter(todo => todo.id !== id));
        } catch (err) {
            alert('Gagal menghapus todo');
            console.error('Delete error:', err);
        }
    };

    const handleToggleComplete = async (todo) => {
        try {
            const response = await axios.patch(`${API_URL}/${todo.id}`, {
                completed: !todo.completed,
            });
            // Update todo yang diubah statusnya
            setTodos(prev => prev.map(t => t.id === todo.id ? response.data : t));
        } catch (err) {
            alert('Gagal mengubah status todo');
            console.error('Toggle error:', err);
        }
    };

    const startEdit = (todo) => {
        setEditingId(todo.id);
        setEditText(todo.title);
    };

    const handleEditChange = (e) => {
        setEditText(e.target.value);
    };

    const handleSaveEdit = async (id) => {
        if (editText.trim() === '') return;

        try {
            // Menggunakan PUT untuk update seluruh resource
            const currentTodo = todos.find(t => t.id === id);
            const response = await axios.put(`${API_URL}/${id}`, {
                id,
                title: editText,
                completed: currentTodo.completed,
                userId: currentTodo.userId,
            });
            setTodos(prev => prev.map(t => t.id === id ? response.data : t));
            setEditingId(null);
            setEditText('');
        } catch (err) {
            alert('Gagal menyimpan perubahan');
            console.error('Edit error:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Memuat daftar Todo...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-message">
                Error: {error}
            </div>
        );
    }

    return (
        <div className="crud-demo">
            <h2>CRUD Operations (Todos)</h2>

            <form onSubmit={handleAddTodo} className="add-form">
                <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder="Todo baru..."
                    className="add-input"
                />
                <button type="submit" className="btn btn-primary">
                    Tambah
                </button>
            </form>

            <ul className="todo-list">
                {todos.map(todo => (
                    <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                        {editingId === todo.id ? (
                            <>
                                <input
                                    type="text"
                                    value={editText}
                                    onChange={handleEditChange}
                                    className="edit-input"
                                />
                                <button onClick={() => handleSaveEdit(todo.id)} className="btn btn-save">
                                    Simpan
                                </button>
                                <button onClick={() => setEditingId(null)} className="btn btn-cancel">
                                    Batal
                                </button>
                            </>
                        ) : (
                            <>
                                <span onClick={() => handleToggleComplete(todo)} className="todo-title">
                                    {todo.title}
                                </span>
                                <div className="actions">
                                    <button onClick={() => startEdit(todo)} className="btn btn-edit">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDeleteTodo(todo.id)} className="btn btn-delete">
                                        Hapus
                                    </button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CRUDOperationsDemo;