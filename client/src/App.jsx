import React, { useState, useEffect } from 'react';
import {
    Zap,
    Landmark,
    Hash,
    Users,
    Plus,
    ImageIcon,
    Send,
    X,
    Clock,
    CheckCircle2,
    XCircle,
    MessageSquare,
    Sparkles,
    Heart,
    Sun,
    Moon,
    Wallet,
    Search,
    Menu,
    Share2,
    ShieldCheck,
    ArrowBigUp,
    ArrowBigDown,
    BarChart3
} from 'lucide-react';
import './index.css';
import { MOCK_POSTS, MOCK_COMMUNITIES, MOCK_PROPOSALS } from './mocks.js';

const Navbar = ({ isDarkMode, setIsDarkMode, walletConnected, account, connectMetaMask, onLogoClick, formatAddress }) => {
    return (
        <nav className="navbar">
            <div className="nav-content">
                <div className="logo-area" onClick={onLogoClick}>
                    <div className="logo-icon" style={{ backgroundColor: 'transparent', padding: 0 }}>
                        <img src="https://cdn-icons-png.flaticon.com/512/1618/1618910.png" alt="Lich Logo" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                    </div>
                    <span className="logo-text">Lich</span>
                </div>
                <div className="search-bar">
                    <Search className="search-icon" size={20} />
                    <input type="text" placeholder="Pesquisar na blockchain..." />
                </div>
                <div className="user-actions">
                    <div className="action-group">
                        <button className="theme-btn" onClick={() => setIsDarkMode(!isDarkMode)}>
                            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button onClick={connectMetaMask} className={`wallet-btn ${walletConnected ? 'connected' : ''}`}>
                            <Wallet size={18} />
                            <span>{walletConnected ? formatAddress(account) : 'Conectar Carteira'}</span>
                        </button>
                    </div>
                    <Menu className="mobile-menu-icon" />
                </div>
            </div>
        </nav>
    );
};

const SidebarItem = ({ icon: Icon, label, active = false, onClick }) => (
    <div className={`sidebar-item ${active ? 'active' : ''}`} onClick={onClick}>
        <Icon size={20} />
        <span>{label}</span>
    </div>
);

const CreateCommunityModal = ({ isOpen, onClose, onCreate, walletConnected }) => {
    const [name, setName] = useState("");
    const [desc, setDesc] = useState("");
    if (!isOpen) return null;
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !desc) return;
        onCreate({ name: name.startsWith('c/') ? name : `c/${name}`, desc });
        setName(""); setDesc("");
    };
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3 className="modal-title">Criar Nova Comunidade</h3>
                    <X className="modal-close" size={24} onClick={onClose} />
                </div>
                {!walletConnected ? (
                    <div style={{textAlign: 'center', padding: '20px 0'}}><p style={{marginBottom: '16px', color: 'var(--text-secondary)'}}>Você precisa conectar sua carteira para criar uma DAO na blockchain.</p></div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Nome da Comunidade</label>
                            <input type="text" className="form-input" placeholder="Ex: c/minha_dao" value={name} onChange={e => setName(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Descrição / Missão</label>
                            <textarea className="form-textarea" placeholder="Qual o propósito desta comunidade?" value={desc} onChange={e => setDesc(e.target.value)} />
                        </div>
                        <button type="submit" className="create-btn" disabled={!name || !desc}>Lançar Contrato da Comunidade</button>
                    </form>
                )}
            </div>
        </div>
    );
};

const CreateProposalModal = ({ isOpen, onClose, onCreate, walletConnected }) => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    if (!isOpen) return null;
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !desc) return;
        onCreate({ title, desc });
        setTitle(""); setDesc("");
    };
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3 className="modal-title">Criar Nova Proposta (BIP)</h3>
                    <X className="modal-close" size={24} onClick={onClose} />
                </div>
                {!walletConnected ? (
                    <div style={{textAlign: 'center', padding: '20px 0'}}><p style={{marginBottom: '16px', color: 'var(--text-secondary)'}}>Você precisa conectar sua carteira para propor mudanças na rede.</p></div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Título da Proposta</label>
                            <input type="text" className="form-input" placeholder="Ex: Reduzir tempo de blocos" value={title} onChange={e => setTitle(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Descrição Detalhada</label>
                            <textarea className="form-textarea" placeholder="Explique tecnicamente sua proposta e os benefícios esperados..." value={desc} onChange={e => setDesc(e.target.value)} />
                        </div>
                        <button type="submit" className="create-btn" disabled={!title || !desc}>Submeter Proposta On-Chain</button>
                    </form>
                )}
            </div>
        </div>
    );
};

const CommentItem = ({ comment, onLike, onReply, walletConnected }) => {
    const [isReplying, setIsReplying] = useState(false);
    const [replyText, setReplyText] = useState("");
    const [hasLiked, setHasLiked] = useState(false);
    const handleReplySubmit = () => { if (!replyText.trim()) return; onReply(comment.id, replyText); setReplyText(""); setIsReplying(false); };
    const toggleLike = () => { if (!walletConnected) return; setHasLiked(!hasLiked); onLike(comment.id); };
    return (
        <div className="comment-item-container">
            <div className="comment-item">
                <div className="comment-avatar"></div>
                <div className="comment-box">
                    <div className="comment-header"><span className="comment-author">{comment.author}</span><span className="comment-time">{comment.timestamp}</span></div>
                    <p className="comment-text">{comment.text}</p>
                    {comment.image && <img src={comment.image} alt="Anexo" style={{maxWidth: '100%', borderRadius: '8px', marginTop: '12px', maxHeight: '200px', objectFit: 'cover', border: '1px solid var(--border-color)'}} />}
                    <div className="comment-actions">
                        <button className={`comment-action-btn ${hasLiked ? 'liked' : ''}`} onClick={toggleLike} title={walletConnected ? "Curtir" : "Conecte para curtir"}>
                            <Heart size={14} fill={hasLiked ? "currentColor" : "none"} /> {comment.likes + (hasLiked ? 1 : 0)}
                        </button>
                        <button className="comment-action-btn" onClick={() => walletConnected && setIsReplying(!isReplying)} title={walletConnected ? "Responder" : "Conecte para responder"}>
                            <MessageSquare size={14} /> Responder
                        </button>
                    </div>
                </div>
            </div>
            {isReplying && (
                <div className="reply-input-wrapper" style={{ marginLeft: '40px' }}>
                    <input type="text" className="reply-input" placeholder="Escreva sua resposta..." value={replyText} onChange={(e) => setReplyText(e.target.value)} autoFocus onKeyPress={(e) => e.key === 'Enter' && handleReplySubmit()} />
                    <button className="comment-submit" style={{padding: '6px 12px', fontSize: '0.8rem'}} onClick={handleReplySubmit}><Send size={14} /></button>
                </div>
            )}
            {comment.replies && comment.replies.length > 0 && <div className="nested-replies">{comment.replies.map(reply => <CommentItem key={reply.id} comment={reply} onLike={onLike} onReply={onReply} walletConnected={walletConnected} />)}</div>}
        </div>
    );
};

const PostCard = ({ post, onCommunityClick, onAddComment, walletConnected }) => {
    const [showComments, setShowComments] = useState(false);
    const [newComment, setNewComment] = useState("");
    const [newCommentImage, setNewCommentImage] = useState(null);
    const [score, setScore] = useState(post.votes);
    const [userVote, setUserVote] = useState(0);

    const handleVote = (direction) => {
        let newVote = userVote; let newScore = score;
        if (direction === 'up') { if (userVote === 1) { newVote = 0; newScore -= 1; } else if (userVote === -1) { newVote = 1; newScore += 2; } else { newVote = 1; newScore += 1; } }
        else { if (userVote === -1) { newVote = 0; newScore += 1; } else if (userVote === 1) { newVote = -1; newScore -= 2; } else { newVote = -1; newScore -= 1; } }
        setUserVote(newVote); setScore(newScore);
    };
    const handleCommentImageUpload = (e) => { const file = e.target.files[0]; if (file) setNewCommentImage(URL.createObjectURL(file)); };
    const submitComment = () => { if (!newComment.trim() && !newCommentImage) return; onAddComment(post.id, newComment, newCommentImage); setNewComment(""); setNewCommentImage(null); };

    return (
        <article className="post-card">
            <div className="vote-column">
                <button className={`vote-btn up ${userVote === 1 ? 'active' : ''}`} onClick={() => handleVote('up')}><ArrowBigUp size={28} /></button>
                <span className={`vote-count ${userVote === 1 ? 'up' : userVote === -1 ? 'down' : ''}`}>{score}</span>
                <button className={`vote-btn down ${userVote === -1 ? 'active' : ''}`} onClick={() => handleVote('down')}><ArrowBigDown size={28} /></button>
            </div>
            <div className="post-content">
                <div className="post-meta">
                    <span className="community-tag" onClick={() => onCommunityClick && onCommunityClick(post.community)}><Hash size={12} /> {post.community}</span>
                    <span className="dot">•</span><span className="author-tag">{post.author}</span><span className="dot">•</span><span className="timestamp">{post.timestamp}</span>
                </div>
                <h3 className="post-title">{post.title}</h3>
                <p className="post-text">{post.content}</p>
                {post.image && <img src={post.image} alt="Post content" className="post-image" />}
                <div className="post-footer">
                    <button className="action-btn" onClick={() => setShowComments(!showComments)}><MessageSquare size={18} /> <span>{post.commentsList ? post.commentsList.reduce((acc, c) => acc + 1 + (c.replies ? c.replies.length : 0), 0) : post.comments} Comentários</span></button>
                    <div className="verified-badge"><ShieldCheck size={18} /> <span>Verificado na Chain</span></div>
                </div>
                {showComments && (
                    <div className="comments-section">
                        <div className="comment-input-area">
                            <div className="comment-input-row">
                                <input type="text" className="comment-input" placeholder={walletConnected ? "Adicione um comentário..." : "Conecte a carteira para comentar"} value={newComment} onChange={(e) => setNewComment(e.target.value)} disabled={!walletConnected} onKeyPress={(e) => e.key === 'Enter' && submitComment()} />
                                <label className={`comment-image-btn ${!walletConnected ? 'disabled' : ''}`}><ImageIcon size={20} /><input type="file" accept="image/*" hidden onChange={handleCommentImageUpload} disabled={!walletConnected} /></label>
                                <button className="comment-submit" disabled={!walletConnected || (!newComment.trim() && !newCommentImage)} onClick={submitComment}><Send size={18} /></button>
                            </div>
                            {newCommentImage && <div className="image-preview-area" style={{paddingLeft: 0}}><div className="image-preview-container"><img src={newCommentImage} alt="Preview" className="image-preview" style={{maxHeight: '150px'}} /><button className="remove-image-btn" onClick={() => setNewCommentImage(null)}><X size={14} /></button></div></div>}
                        </div>
                        <div className="comment-list">
                            {post.commentsList && post.commentsList.length > 0 ? ( post.commentsList.map(comment => <CommentItem key={comment.id} comment={comment} onLike={() => {}} onReply={() => {}} walletConnected={walletConnected} />) ) : (<p style={{color: 'var(--text-light)', fontSize: '0.9rem', paddingLeft: '40px'}}>Seja o primeiro a comentar!</p>)}
                        </div>
                    </div>
                )}
            </div>
        </article>
    );
};

const CommunityCard = ({ comm, onClick }) => {
    const [joined, setJoined] = useState(comm.joined);
    return (
        <div className="community-card-view" onClick={onClick} style={{cursor: 'pointer'}}>
            <div className="comm-header">
                <div className="comm-icon">{comm.name.charAt(2).toUpperCase()}</div>
                <div className="comm-info"><h4>{comm.name}</h4><span><Users size={12} /> {comm.members}</span></div>
            </div>
            <p className="comm-desc">{comm.desc}</p>
            <button className={`join-btn ${joined ? 'joined' : ''}`} onClick={(e) => { e.stopPropagation(); setJoined(!joined); }}>{joined ? 'Participando' : 'Participar'}</button>
        </div>
    );
};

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
        if (hours > 24) { const days = Math.floor(hours / 24); return `${days} dia${days !== 1 ? 's' : ''} restantes`; }
        return `${hours} hora${hours !== 1 ? 's' : ''} restantes`;
    };
    const timeLeft = calculateTimeLeft();
    const isEndingSoon = timeLeft && timeLeft.includes("hora");
    const submitComment = () => { if (!newComment.trim()) return; onAddComment(proposal.id, newComment); setNewComment(""); };
    const handleVoteClick = async (type) => { if (!walletConnected) return; setIsVoting(true); await onVote(proposal.id, type); setIsVoting(false); };

    return (
        <div className="proposal-card">
            <div className="proposal-header">
                <span className={`proposal-status ${proposal.status === 'Ativo' ? 'active' : 'closed'}`}>{proposal.status}</span>
                {timeLeft && timeLeft !== "Encerrado" && proposal.status === 'Ativo' && <span className={`proposal-timer ${isEndingSoon ? 'ending-soon' : ''}`}><Clock size={14} /> {timeLeft}</span>}
                <h3 className="proposal-title">{proposal.title}</h3>
                <div className="proposal-meta" style={{fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px'}}>Proposto por <span style={{fontFamily: 'monospace', color: 'var(--brand-color)'}}>{proposal.author}</span></div>
            </div>
            <p className="proposal-desc">{proposal.desc}</p>
            <div className="proposal-voting-area">
                <div className="vote-option"><div className="vote-label-row"><span>A Favor</span><span>{percentFor}% ({proposal.votesFor})</span></div><div className="vote-bar-bg"><div className="vote-bar-fill for" style={{width: `${percentFor}%`}}></div></div></div>
                <div className="vote-option"><div className="vote-label-row"><span>Contra</span><span>{percentAgainst}% ({proposal.votesAgainst})</span></div><div className="vote-bar-bg"><div className="vote-bar-fill against" style={{width: `${percentAgainst}%`}}></div></div></div>
                {proposal.status === 'Ativo' && (
                    <div className="vote-actions">
                        <button className={`vote-btn-action ${proposal.voted === 'for' ? 'voted-for' : ''}`} onClick={() => handleVoteClick('for')} disabled={!walletConnected || proposal.voted || isVoting} title={!walletConnected ? "Conecte para votar" : ""}>{isVoting ? <Sparkles size={18} className="animate-spin" /> : <CheckCircle2 size={18} />} {isVoting ? 'Assinando...' : 'Votar a Favor'}</button>
                        <button className={`vote-btn-action ${proposal.voted === 'against' ? 'voted-against' : ''}`} onClick={() => handleVoteClick('against')} disabled={!walletConnected || proposal.voted || isVoting} title={!walletConnected ? "Conecte para votar" : ""}>{isVoting ? <Sparkles size={18} className="animate-spin" /> : <XCircle size={18} />} {isVoting ? 'Assinando...' : 'Votar Contra'}</button>
                    </div>
                )}
                {proposal.voted && <div style={{textAlign: 'center', marginTop: '12px', fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Você votou {proposal.voted === 'for' ? 'A Favor' : 'Contra'} nesta proposta.</div>}
            </div>
            <div className="proposal-footer"><button className="action-btn" onClick={() => setShowComments(!showComments)}><MessageSquare size={18} /> <span>{proposal.commentsList ? proposal.commentsList.length : 0} Comentários</span></button></div>
            {showComments && (
                <div className="comments-section">
                    <div className="comment-input-area"><div className="comment-input-row"><input type="text" className="comment-input" placeholder={walletConnected ? "Discuta esta proposta..." : "Conecte a carteira para comentar"} value={newComment} onChange={(e) => setNewComment(e.target.value)} disabled={!walletConnected} onKeyPress={(e) => e.key === 'Enter' && submitComment()} /><button className="comment-submit" disabled={!walletConnected || !newComment.trim()} onClick={submitComment}>Enviar</button></div></div>
                    <div className="comment-list">{proposal.commentsList && proposal.commentsList.length > 0 ? ( proposal.commentsList.map(comment => <CommentItem key={comment.id} comment={comment} onLike={() => {}} onReply={() => {}} walletConnected={walletConnected} />) ) : (<p style={{color: 'var(--text-light)', fontSize: '0.9rem', paddingLeft: '40px'}}>Nenhum comentário ainda.</p>)}</div>
                </div>
            )}
        </div>
    );
};

export default function App() {
    const [walletConnected, setWalletConnected] = useState(false);
    const [account, setAccount] = useState("");
    const [posts, setPosts] = useState(MOCK_POSTS);
    const [communities, setCommunities] = useState(MOCK_COMMUNITIES);
    const [proposals, setProposals] = useState(MOCK_PROPOSALS);
    const [newPostText, setNewPostText] = useState("");
    const [newPostTitle, setNewPostTitle] = useState("");
    const [currentView, setCurrentView] = useState('feed');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showCreateProposalModal, setShowCreateProposalModal] = useState(false);
    const [newPostImage, setNewPostImage] = useState(null);
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Helper
    const formatAddress = (addr) => addr ? `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}` : '';

    const connectMetaMask = async () => {
        if (typeof window.ethereum !== 'undefined') {
            try {
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                if (accounts.length > 0) {
                    setAccount(accounts[0]);
                    setWalletConnected(true);
                }
            } catch (error) {
                console.error("Usuário rejeitou ou erro:", error);
            }
        } else {
            alert("MetaMask não encontrada!");
        }
    };

    useEffect(() => {
        const checkConnection = async () => {
            if (typeof window.ethereum !== 'undefined') {
                try {
                    const accounts = await window.ethereum.request({ method: 'eth_accounts' });
                    if (accounts.length > 0) {
                        setAccount(accounts[0]);
                        setWalletConnected(true);
                    }
                } catch (error) {
                    console.error(error);
                }
                window.ethereum.on('accountsChanged', (accounts) => {
                    if (accounts.length > 0) {
                        setAccount(accounts[0]);
                        setWalletConnected(true);
                    } else {
                        setAccount("");
                        setWalletConnected(false);
                    }
                });
            }
        };
        checkConnection();
    }, []);

    const updateCommentRecursive = (comments, targetId, updateFn) => {
        return comments.map(c => {
            if (c.id === targetId) {
                return updateFn(c);
            }
            if (c.replies && c.replies.length > 0) {
                return { ...c, replies: updateCommentRecursive(c.replies, targetId, updateFn) };
            }
            return c;
        });
    };

    const handleCreatePost = () => {
        if (!newPostTitle.trim()) return;
        if (!newPostText.trim() && !newPostImage) return;
        const newPost = {
            id: Date.now(),
            community: currentView.startsWith('c/') ? currentView : "c/geral",
            author: walletConnected ? formatAddress(account) : "Anonimo",
            timestamp: "agora mesmo",
            title: newPostTitle,
            content: newPostText,
            image: newPostImage,
            votes: 0,
            comments: 0,
            commentsList: []
        };
        setPosts([newPost, ...posts]);
        setNewPostText(""); setNewPostTitle(""); setNewPostImage(null);
    };

    const handleImageUpload = (e) => { const file = e.target.files[0]; if (file) setNewPostImage(URL.createObjectURL(file)); };

    const handleAddComment = (postId, text, image = null) => {
        setPosts(posts.map(p => {
            if (p.id === postId) {
                return {
                    ...p,
                    commentsList: [ ...(p.commentsList || []), { id: Date.now(), author: walletConnected ? formatAddress(account) : "Anonimo", text, image, timestamp: "agora mesmo", likes: 0, replies: [] } ]
                };
            }
            return p;
        }));
    };

    const handleAddProposalComment = (proposalId, text) => {
        setProposals(proposals.map(p => {
            if (p.id === proposalId) {
                return {
                    ...p,
                    commentsList: [ ...(p.commentsList || []), { id: Date.now(), author: walletConnected ? formatAddress(account) : "Anonimo", text, timestamp: "agora mesmo", likes: 0, replies: [] } ]
                };
            }
            return p;
        }));
    };

    const handleLikeComment = (postId, commentId) => {
        if (!walletConnected) return;
        setPosts(posts.map(post => {
            if (post.id !== postId) return post;
            return { ...post, commentsList: updateCommentRecursive(post.commentsList, commentId, (c) => ({ ...c, likes: c.likes + 1 })) };
        }));
    };

    const handleReplyComment = (postId, commentId, text) => {
        if (!walletConnected) return;
        setPosts(posts.map(post => {
            if (post.id !== postId) return post;
            return { ...post, commentsList: updateCommentRecursive(post.commentsList, commentId, (c) => ({ ...c, replies: [ ...(c.replies || []), { id: Date.now(), author: formatAddress(account), text: text, timestamp: "agora mesmo", likes: 0, replies: [] } ] })) };
        }));
    };

    const handleCreateCommunity = (newCommData) => {
        const newCommunity = { id: Date.now(), name: newCommData.name, desc: newCommData.desc, members: "1 (Você)", joined: true };
        setCommunities([newCommunity, ...communities]);
        setShowCreateModal(false);
        setCurrentView(newCommunity.name);
    };

    const handleCreateProposal = (newProposalData) => {
        const newProposal = { id: Date.now(), title: newProposalData.title, desc: newProposalData.desc, author: formatAddress(account), votesFor: 0, votesAgainst: 0, status: "Ativo", voted: null, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), commentsList: [] };
        setProposals([newProposal, ...proposals]);
        setShowCreateProposalModal(false);
    };

    const handleVoteProposal = async (proposalId, voteType) => {
        if (!walletConnected || !account) { alert("Por favor, conecte sua carteira para votar."); return; }
        try {
            const timestamp = new Date().toISOString();
            const voteText = voteType === 'for' ? 'A Favor' : 'Contra';
            const message = `Eu confirmo meu voto ${voteText} na Proposta #${proposalId}.\nEndereço: ${account}\nData: ${timestamp}`;
            const encoder = new TextEncoder();
            const encodedMessage = encoder.encode(message);
            let hexMessage = '0x';
            for (const byte of encodedMessage) hexMessage += byte.toString(16).padStart(2, '0');

            const signature = await window.ethereum.request({ method: 'personal_sign', params: [hexMessage, account] });
            console.log("Assinatura:", signature);

            setProposals(proposals.map(p => {
                if (p.id === proposalId) { return { ...p, votesFor: voteType === 'for' ? p.votesFor + 1 : p.votesFor, votesAgainst: voteType === 'against' ? p.votesAgainst + 1 : p.votesAgainst, voted: voteType }; }
                return p;
            }));
            alert("Voto autenticado e registrado com sucesso!");
        } catch (error) { console.error(error); alert("Erro ao votar ou assinatura rejeitada."); }
    };

    const activeCommunityData = currentView.startsWith('c/') ? communities.find(c => c.name === currentView) : null;
    const filteredPosts = currentView === 'feed' ? posts : (currentView === 'communities' || currentView === 'governance') ? [] : posts.filter(p => p.community === currentView);
    const showRightSidebar = true;

    return (
        <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : ''}`}>
            <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} walletConnected={walletConnected} account={account} connectMetaMask={connectMetaMask} onLogoClick={() => setCurrentView('feed')} formatAddress={formatAddress} />
            <div className="main-layout">
                <aside className="sidebar-left">
                    <div className="sidebar-section">
                        <SidebarItem icon={Zap} label="Feed Popular" active={currentView === 'feed'} onClick={() => setCurrentView('feed')} />
                        <SidebarItem icon={Landmark} label="Votação DAO" active={currentView === 'governance'} onClick={() => setCurrentView('governance')} />
                        <SidebarItem icon={Hash} label="Comunidades" active={currentView === 'communities'} onClick={() => setCurrentView('communities')} />
                    </div>
                    <div className="sidebar-divider"></div>
                    <div className="sidebar-section">
                        <h4 className="sidebar-heading">Minhas Comunidades</h4>
                        {communities.filter(c => c.joined).slice(0, 5).map(c => ( <SidebarItem key={c.id} icon={Hash} label={c.name} active={currentView === c.name} onClick={() => setCurrentView(c.name)} /> ))}
                    </div>
                </aside>

                <main className="feed-container">
                    {currentView === 'governance' ? (
                        <>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'}}>
                                <h2 style={{fontSize: '1.5rem', fontWeight: '700'}}>Propostas da Comunidade (BIPs)</h2>
                                <button className="primary-btn" style={{width: 'auto'}} onClick={() => setShowCreateProposalModal(true)}><Plus size={18} style={{marginRight: '8px'}} /> Criar Proposta</button>
                            </div>
                            {proposals.map(proposal => ( <ProposalCard key={proposal.id} proposal={proposal} onVote={handleVoteProposal} walletConnected={walletConnected} onAddComment={handleAddProposalComment} /> ))}
                        </>
                    ) : currentView === 'communities' ? (
                        <div className="community-grid">
                            <div className="community-card-view" style={{borderStyle: 'dashed', borderColor: 'var(--brand-color)', cursor: 'pointer', justifyContent: 'center', alignItems: 'center'}} onClick={() => setShowCreateModal(true)}>
                                <div className="comm-icon" style={{background: 'var(--brand-color)', color: 'white'}}><Plus size={24} /></div>
                                <h4 style={{marginTop: '12px', fontWeight: '700', color: 'var(--brand-color)'}}>Criar Nova DAO</h4>
                            </div>
                            {communities.map(comm => ( <CommunityCard key={comm.id} comm={comm} onClick={() => setCurrentView(comm.name)} /> ))}
                        </div>
                    ) : (
                        <>
                            {activeCommunityData && (
                                <div className="comm-page-header">
                                    <div className="comm-page-icon">{activeCommunityData.name.charAt(2).toUpperCase()}</div>
                                    <div className="comm-page-info">
                                        <h1>{activeCommunityData.name}</h1>
                                        <div className="comm-page-meta"><span><Users size={14} /> {activeCommunityData.members} Membros</span></div>
                                        <p className="comm-page-desc">{activeCommunityData.desc}</p>
                                    </div>
                                    <button className={`comm-page-join ${activeCommunityData.joined ? 'joined' : ''}`}>{activeCommunityData.joined ? 'Membro' : 'Participar'}</button>
                                </div>
                            )}
                            <div className="create-post-container">
                                <div className="create-post">
                                    <div className="avatar"></div>
                                    <div className="create-post-inputs">
                                        <input type="text" className="title-input" placeholder={walletConnected ? "Título da publicação" : "Conecte a carteira..."} value={newPostTitle} onChange={(e) => setNewPostTitle(e.target.value)} disabled={!walletConnected} />
                                        <div className="content-row">
                                            <input type="text" className="content-input" placeholder={walletConnected ? "O que você está pensando?" : ""} value={newPostText} onChange={(e) => setNewPostText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleCreatePost()} disabled={!walletConnected} />
                                            <label className={`action-btn-icon ${!walletConnected ? 'disabled' : ''}`}><ImageIcon size={20} /><input type="file" accept="image/*" hidden onChange={handleImageUpload} disabled={!walletConnected} /></label>
                                            <div className={`send-btn ${(!walletConnected || (!newPostTitle.trim() || (!newPostText.trim() && !newPostImage))) ? 'disabled' : ''}`} onClick={handleCreatePost}><Send size={20} /></div>
                                        </div>
                                    </div>
                                </div>
                                {newPostImage && <div className="image-preview-area"><div className="image-preview-container"><img src={newPostImage} alt="Preview" className="image-preview" /><button className="remove-image-btn" onClick={() => setNewPostImage(null)}><X size={14} /></button></div></div>}
                            </div>
                            {filteredPosts.map(post => ( <PostCard key={post.id} post={post} onCommunityClick={(name) => setCurrentView(name)} onAddComment={handleAddComment} onLikeComment={handleLikeComment} onReplyComment={handleReplyComment} walletConnected={walletConnected} /> ))}
                        </>
                    )}
                </main>

                {showRightSidebar && (
                    <aside className="sidebar-right">
                        <div className="info-card welcome-card">
                            <h2>Bem-vindo ao Lich</h2>
                            <p>Sua rede social descentralizada. Seus dados, sua chave privada.</p>
                            <button className="primary-btn" onClick={() => setShowCreateModal(true)}>Criar Comunidade (DAO)</button>
                        </div>
                    </aside>
                )}
            </div>
            <CreateCommunityModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} onCreate={handleCreateCommunity} walletConnected={walletConnected} />
            <CreateProposalModal isOpen={showCreateProposalModal} onClose={() => setShowCreateProposalModal(false)} onCreate={handleCreateProposal} walletConnected={walletConnected} />
        </div>
    );
}