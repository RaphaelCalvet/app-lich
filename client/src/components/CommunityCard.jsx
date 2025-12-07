import React, { useState } from 'react';
import { Users } from 'lucide-react';

const CommunityCard = ({ comm, onClick }) => {
    const [joined, setJoined] = useState(comm.joined);

    return (
        <div className="community-card-view" onClick={onClick} style={{cursor: 'pointer'}}>
            <div className="comm-header">
                <div className="comm-icon">
                    {comm.name.charAt(2).toUpperCase()}
                </div>
                <div className="comm-info">
                    <h4>{comm.name}</h4>
                    <span><Users size={12} /> {comm.members}</span>
                </div>
            </div>
            <p className="comm-desc">{comm.desc}</p>
            <button
                className={`join-btn ${joined ? 'joined' : ''}`}
                onClick={(e) => { e.stopPropagation(); setJoined(!joined); }}
            >
                {joined ? 'Participando' : 'Participar'}
            </button>
        </div>
    );
};

export default CommunityCard;