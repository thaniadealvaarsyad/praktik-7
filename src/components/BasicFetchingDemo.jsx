import React, { useState, useEffect } from 'react';

const BasicFetchingDemo = () => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchPosts = async () => {
            try {
                setLoading(true);
                setError (null);
                console.log('Memulai fetching data...');
                await new Promise(resolve => setTimeout(resolve, 1000));
                const response = await
                    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');

                if (!response.ok) {
                    // Pastikan variabel response.status diapit kurung kurawal dalam string
                    throw new Error( `HTTP Error! Status: ${response.status}` );
                }

                const data = await response.json();
                setPosts(data);
                console.log('Data berhasil difetch');
            } catch (err) {
                setError(err.message || 'Gagal memuat data');
                console.error('Fetching error:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
                <p>Memuat data posts...</p>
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
        <div className="basic-fetching-demo">
            <h2>Basic Fetching (Posts)</h2>
            <div className="posts-list">
                {posts.map(post => (
                    <div key={post.id} className="post-item">
                        <h4>{post.title}</h4>
                        <p>{post.body}</p>
                        <span className="post-id">ID: {post.id}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BasicFetchingDemo;