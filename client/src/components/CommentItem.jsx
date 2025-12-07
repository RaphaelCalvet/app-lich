import React, { useState } from 'react';
import { Heart, MessageSquare, Send } from 'lucide-react';

const CommentItem = ({ comment, onLike, onReply, walletConnected }) => {
    const [isReplying, setIsReplying] = useState(false);
    const [replyText, setReplyText] = useState("");
    const [hasLiked, setHasLiked] = useState(false);

    const handleReplySubmit = () => {
        if (!replyText.trim()) return;
        onReply(comment.id, replyText);
        setReplyText("");
        setIsReplying(false);
    };

    const toggleLike = () => {
        if (!walletConnected) return;
        setHasLiked(!hasLiked);
        onLike(comment.id);
    };

    return (
        <div className="comment-item-container">
            <div className="comment-item">
                <div className="comment-avatar"></div>
                <div className="comment-box">
                    <div className="comment-header">
                        <span className="comment-author">{comment.author}</span>
                        <span className="comment-time">{comment.timestamp}</span>
                    </div>
                    <p className="comment-text">{comment.text}</p>
                    {comment.image && (
                        <img
                            src={comment.image}
                            alt="Anexo"
                            style={{
                                maxWidth: '100%',
                                borderRadius: '8px',
                                marginTop: '12px',
                                maxHeight: '200px',
                                objectFit: 'cover',
                                border: '1px solid var(--border-color)'
                            }}
                        />
                    )}

                    <div className="comment-actions">
                        <button
                            className={`comment-action-btn ${hasLiked ? 'liked' : ''}`}
                            onClick={toggleLike}
                            title={walletConnected ? "Curtir" : "Conecte para curtir"}
                        >
                            <Heart size={14} fill={hasLiked ? "currentColor" : "none"} />
                            {comment.likes + (hasLiked ? 1 : 0)}
                        </button>
                        <button
                            className="comment-action-btn"
                            onClick={() => walletConnected && setIsReplying(!isReplying)}
                            title={walletConnected ? "Responder" : "Conecte para responder"}
                        >
                            <MessageSquare size={14} /> Responder
                        </button>
                    </div>
                </div>
            </div>

            {isReplying && (
                <div className="reply-input-wrapper" style={{ marginLeft: '40px' }}>
                    <input
                        type="text"
                        className="reply-input"
                        placeholder="Escreva sua resposta..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        autoFocus
                        onKeyPress={(e) => e.key === 'Enter' && handleReplySubmit()}
                    />
                    <button className="comment-submit" style={{padding: '6px 12px', fontSize: '0.8rem'}} onClick={handleReplySubmit}>
                        <Send size={14} />
                    </button>
                </div>
            )}

            {comment.replies && comment.replies.length > 0 && (
                <div className="nested-replies">
                    {comment.replies.map(reply => (
                        <CommentItem
                            key={reply.id}
                            comment={reply}
                            onLike={onLike}
                            onReply={onReply}
                            walletConnected={walletConnected}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CommentItem;