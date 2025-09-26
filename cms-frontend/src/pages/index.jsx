import React, { useEffect, useState } from 'react';

const SANITY_PROJECT_ID = '2kwej06w'; // Replace with your Sanity project ID
const SANITY_DATASET = 'production'; // Replace if using a different dataset
const SANITY_API_VERSION = '2023-01-01'; // Use your preferred API version
const QUERY = encodeURIComponent(`*[_type == "post"]{_id, title, slug, mainImage{asset->{url}}, body, publishedAt}`);

const fetchSanityPosts = async () => {
    const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}?query=${QUERY}`;
    const res = await fetch(url);
    const data = await res.json();
    return data.result;
};

export default function Blog() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSanityPosts()
            .then(setPosts)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
            <h1>Sanity Blog</h1>
            {posts.length === 0 && <p>No posts found.</p>}
            {posts.map(post => (
                <div key={post._id} style={{ marginBottom: 32, borderBottom: '1px solid #eee', paddingBottom: 16 }}>
                    <h2>{post.title}</h2>
                    {post.mainImage?.asset?.url && (
                        <img src={post.mainImage.asset.url} alt={post.title} style={{ maxWidth: '100%', height: 'auto' }} />
                    )}
                    <p><em>{new Date(post.publishedAt).toLocaleDateString()}</em></p>
                    <div>
                        {/* This is a simple rendering. For rich text, use @portabletext/react */}
                        {Array.isArray(post.body) ? post.body.map((block, i) => (
                            <p key={i}>{block.children?.map(child => child.text).join(' ')}</p>
                        )) : null}
                    </div>
                </div>
            ))}
        </div>
    );
}