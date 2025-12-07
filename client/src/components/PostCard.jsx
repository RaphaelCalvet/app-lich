import React from 'react';
import { MessageSquare, ArrowBigUp, ArrowBigDown, ShieldCheck } from 'lucide-react';

const PostCard = ({ post }) => {
    return (
        <article style={{
            background: 'var(--bg-white)', border: '1px solid var(--border-color)',
            borderRadius: '16px', marginBottom: '20px', display: 'flex', overflow: 'hidden'
        }}>
            <div style={{ width: '48px', background: 'var(--bg-app)', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 0' }}>
                <ArrowBigUp size={24} color="var(--text-light)" />
                <span style={{ fontWeight: 700, margin: '4px 0' }}>{post.votes}</span>
                <ArrowBigDown size={24} color="var(--text-light)" />
            </div>

            <div style={{ padding: '16px', flex: 1 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{post.community}</span> • {post.author} • {post.timestamp}
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{post.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{post.content}</p>
                {post.image && <img src={post.image} alt="Post" style={{ width: '100%', marginTop: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }} />}

                <div style={{ display: 'flex', gap: '16px', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                        <MessageSquare size={18} /> {post.comments || 0} Comentários
                    </div>
                    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--success)', fontSize: '0.8rem', fontWeight: 600 }}>
                        <ShieldCheck size={16} /> Verificado
                    </div>
                </div>
            </div>
        </article>
    );
};

export default PostCard;