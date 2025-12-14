import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

const AdvancedFetchingDemo = () => {
    const [users, setUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [userPosts, setUserPosts] = useState([]);
    const [loading, setLoading] = useState({ users: true, posts: false });
    const [error, setError] = useState({ users: null, posts: null });

    // ... (useEffect untuk fetch users dan user posts, kode ini sudah benar)
    useEffect(() => {
        const source = axios.CancelToken.source();
        const fetchUsers = async () => {
            try {
                setLoading(prev => ({ ...prev, users: true }));
                setError(prev => ({ ...prev, users: null }));
                await new Promise(resolve => setTimeout(resolve, 500));
                const response = await axios.get(
                    'https://jsonplaceholder.typicode.com/users',
                    { cancelToken: source.token }
                );
                setUsers(response.data);
            } catch (err) {
                if (!axios.isCancel(err)) {
                    setError(prev => ({ ...prev, users: 'Gagal memuat daftar user' }));
                }
            } finally {
                setLoading(prev => ({ ...prev, users: false }));
            }
        };
        fetchUsers();
        return () => {
            source.cancel('Request dibatalkan karena component unmount');
        };
    }, []);

    useEffect(() => {
        if (!selectedUserId) {
            setUserPosts([]);
            setError(prev => ({ ...prev, posts: null }));
            return;
        }

        const source = axios.CancelToken.source();

        const fetchUserPosts = async () => {
            try {
                setLoading(prev => ({ ...prev, posts: true }));
                setError(prev => ({ ...prev, posts: null }));
                await new Promise(resolve => setTimeout(resolve, 300));
                const response = await axios.get(
                    `https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}&_limit=3`,
                    { cancelToken: source.token }
                );
                setUserPosts(response.data);
            } catch (err) {
                if (!axios.isCancel(err)) {
                    setError(prev => ({ ...prev, posts: 'Gagal memuat posts user' }));
                }
            } finally {
                setLoading(prev => ({ ...prev, posts: false }));
            }
        };

        fetchUserPosts();

        return () => {
            source.cancel('Posts request dibatalkan karena user/dependencies berubah');
        };
    }, [selectedUserId]);
    // ... (Akhir useEffect)


    const filteredUsers = useMemo(() => {
        return users.filter(user =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [users, searchTerm]);

    const handleUserSelect = (userId) => {
        setSelectedUserId(userId);
    };

    const selectedUser = users.find(u => u.id === selectedUserId);

    return (
        <div className="advanced-fetching-demo">
            <h2>Advanced Fetching (Users & Posts)</h2>

            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Cari User berdasarkan nama/email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="content-grid">
                <div className="users-panel">
                    <h3>Daftar Users</h3>
                    {loading.users && (
                        <div className="loading-small">Memuat Users...</div>
                    )}
                    {error.users && (
                        <div className="error-message-small">{error.users}</div>
                    )}
                    <div className="users-list">
                        {filteredUsers.map(user => (
                            <div
                                key={user.id}
                                className={`user-item ${selectedUserId === user.id ? 'active' : ''}`}
                                onClick={() => handleUserSelect(user.id)}
                            >
                                <h4>{user.name}</h4>
                                <p>{user.email}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="details-panel">
                    <h3>Detail & Posts</h3>
                    {!selectedUserId ? (
                        <div className="placeholder-message">
                            <p>Silakan pilih user dari panel di samping.</p>
                        </div>
                    ) : (
                        <div className="user-details-card">
                            <h4>{selectedUser.name}</h4>
                            <p><strong>Email:</strong> {selectedUser.email}</p>
                            <p><strong>Username:</strong> {selectedUser.username}</p>
                            <p><strong>Website:</strong> {selectedUser.website}</p>
                            
                            <h4 className="posts-heading">Posts (Latest 3)</h4>
                            {loading.posts && (
                                <div className="loading-small">Memuat Posts...</div>
                            )}
                            {error.posts && (
                                <div className="error-message-small">{error.posts}</div>
                            )}
                            
                            <div className="posts-list">
                                {userPosts.map(post => (
                                    <div key={post.id} className="post-item">
                                        <h4>{post.title}</h4>
                                        <p>{post.body}</p>
                                    </div>
                                ))}
                                {/* PERBAIKAN SINTAKS: Pastikan operator conditional diapit kurung kurawal */}
                                {userPosts.length === 0 && !loading.posts && (
                                    <div className="empty-state">
                                        <p>User ini belum membuat posts</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="stats-section">
                <h4>Statistics:</h4>
                <div className="stats-grid">
                    <div className="stat-card">
                        {/* PERBAIKAN SINTAKS: Kurung kurawal hilang di sini */}
                        <span className="stat-number">{users.length}</span>
                        <span className="stat-label">Total Users</span>
                    </div>
                    <div className="stat-card">
                        {/* PERBAIKAN SINTAKS: Kurung kurawal hilang di sini */}
                        <span className="stat-number">{filteredUsers.length}</span>
                        <span className="stat-label">Filtered Users</span>
                    </div>
                    <div className="stat-card">
                        {/* PERBAIKAN SINTAKS: Kurung kurawal hilang di sini */}
                        <span className="stat-number">{userPosts.length}</span>
                        <span className="stat-label">User Posts</span>
                    </div>
                    <div className="stat-card">
                        {/* PERBAIKAN SINTAKS: Kurung kurawal hilang di sini */}
                        <span className="stat-number">{selectedUserId ? 'Ya': 'Tidak'}</span>
                        <span className="stat-label">User Selected</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdvancedFetchingDemo;