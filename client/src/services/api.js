const API_URL = 'http://localhost:3001/api';

export const fetchPosts = async () => {
    const res = await fetch(`${API_URL}/posts`);
    return res.json();
};

export const createPost = async (postData) => {
    const res = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
    });
    return res.json();
};

export const fetchCommunities = async () => {
    const res = await fetch(`${API_URL}/communities`);
    return res.json();
};

export const fetchProposals = async () => {
    const res = await fetch(`${API_URL}/governance`);
    return res.json();
};

export const voteOnProposal = async (id, voteType) => {
    const res = await fetch(`${API_URL}/governance/${id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voteType })
    });
    return res.json();
};