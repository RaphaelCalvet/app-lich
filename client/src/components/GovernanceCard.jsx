import React, { useState } from 'react';
import { Clock, CheckCircle2, XCircle, MessageSquare, Sparkles } from 'lucide-react';
import CommentItem from './CommentItem';

const ProposalCard = ({ proposal, onVote, onAddComment, walletConnected }) => {
    const [showComments, setShowComments] = useState(false);
    const [newComment, setNewComment] = useState("");
    const [isVoting, setIsVoting] = useState(false);

    const totalVotes = proposal.votesFor + proposal.votesAgainst;
    const percentFor = totalVotes === 0 ? 0 : Math.round((proposal.votesFor / totalVotes) * 100);
    const percentAgainst = totalVotes === 0 ? 0 : Math.round((proposal.votesAgainst / totalVotes) * 100);

    const calculateTimeLeft = () => {
        if (!proposal.expiresAt) return null;
        const now = new Date();
        const expiry = new Date(proposal.expiresAt);
        const diffMs = expiry - now;

        if (diffMs <= 0) return "Encerrado";

        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        if (hours > 24) {
            const days = Math.floor(hours / 24);
            return `${days} dia${days !== 1 ? 's' : ''} restantes`;
        }
        return `${hours} hora${hours !== 1 ? 's' : ''} restantes`;
    };

    const timeLeft = calculateTimeLeft();
    const isEndingSoon = timeLeft && timeLeft.includes("hora");

    const submitComment = () => {
        if (!newComment.trim()) return;
        onAddComment(proposal.id, newComment);
        setNewComment("");
    };

    const handleVoteClick = async (type) => {
        if (!walletConnected) return;
        setIsVoting(true);
        await onVote(proposal.id, type);
        setIsVoting(false);
    };

    return (
        <div className="proposal-card">
            <div className="proposal-header">
        <span className={`proposal-status ${proposal.status === 'Ativo' ? 'active' : 'closed'}`}>
          {proposal.status}
        </span>
                {timeLeft && timeLeft !== "Encerrado" && proposal.status === 'Ativo' && (
                    <span className={`proposal-timer ${isEndingSoon ? 'ending-soon' : ''}`}>
            <Clock size={14} /> {timeLeft}
          </span>
                )}
                <h3 className="proposal-title">{proposal.title}</h3>
                <div className="proposal-meta" style={{fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px'}}>
                    Proposto por <span style={{fontFamily: 'monospace', color: 'var(--brand-color)'}}>{proposal.author}</span>
                </div>
            </div>

            <p className="proposal-desc">{proposal.desc}</p>

            <div className="proposal-voting-area">
                <div className="vote-option">
                    <div className="vote-label-row">
                        <span>A Favor</span>
                        <span>{percentFor}% ({proposal.votesFor})</span>
                    </div>
                    <div className="vote-bar-bg">
                        <div className="vote-bar-fill for" style={{width: `${percentFor}%`}}></div>
                    </div>
                </div>

                <div className="vote-option">
                    <div className="vote-label-row">
                        <span>Contra</span>
                        <span>{percentAgainst}% ({proposal.votesAgainst})</span>
                    </div>
                    <div className="vote-bar-bg">
                        <div className="vote-bar-fill against" style={{width: `${percentAgainst}%`}}></div>
                    </div>
                </div>

                {proposal.status === 'Ativo' && (
                    <div className="vote-actions">
                        <button
                            className={`vote-btn-action ${proposal.voted === 'for' ? 'voted-for' : ''}`}
                            onClick={() => handleVoteClick('for')}
                            disabled={!walletConnected || proposal.voted || isVoting}
                            title={!walletConnected ? "Conecte para votar" : ""}
                        >
                            {isVoting ? <Sparkles size={18} className="animate-spin" /> : <CheckCircle2 size={18} />}
                            {isVoting ? 'Assinando...' : 'Votar a Favor'}
                        </button>
                        <button
                            className={`vote-btn-action ${proposal.voted === 'against' ? 'voted-against' : ''}`}
                            onClick={() => handleVoteClick('against')}
                            disabled={!walletConnected || proposal.voted || isVoting}
                            title={!walletConnected ? "Conecte para votar" : ""}
                        >
                            {isVoting ? <Sparkles size={18} className="animate-spin" /> : <XCircle size={18} />}
                            {isVoting ? 'Assinando...' : 'Votar Contra'}
                        </button>
                    </div>
                )}
                {proposal.voted && (
                    <div style={{textAlign: 'center', marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-secondary)'}}>
                        Você votou {proposal.voted === 'for' ? 'A Favor' : 'Contra'} nesta proposta.
                    </div>
                )}
            </div>

            <div className="proposal-footer">
                <button className="action-btn" onClick={() => setShowComments(!showComments)}>
                    <MessageSquare size={18} />
                    <span>{proposal.commentsList ? proposal.commentsList.length : 0} Comentários</span>
                </button>
            </div>

            {showComments && (
                <div className="comments-section">
                    <div className="comment-input-area">
                        <div className="comment-input-row">
                            <input
                                type="text"
                                className="comment-input"
                                placeholder={walletConnected ? "Discuta esta proposta..." : "Conecte a carteira para comentar"}
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                disabled={!walletConnected}
                                onKeyPress={(e) => e.key === 'Enter' && submitComment()}
                            />
                            <button className="comment-submit" disabled={!walletConnected || !newComment.trim()} onClick={submitComment}>
                                Enviar
                            </button>
                        </div>
                    </div>

                    <div className="comment-list">
                        {proposal.commentsList && proposal.commentsList.length > 0 ? (
                            proposal.commentsList.map(comment => (
                                <CommentItem
                                    key={comment.id}
                                    comment={comment}
                                    onLike={() => {}}
                                    onReply={() => {}}
                                    walletConnected={walletConnected}
                                />
                            ))
                        ) : (
                            <p style={{color: 'var(--text-light)', fontSize: '0.9rem', paddingLeft: '40px'}}>Nenhum comentário ainda.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProposalCard;