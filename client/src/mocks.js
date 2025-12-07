// Minimal mock data used by App.jsx for initial rendering

export const MOCK_COMMUNITIES = [
  { id: 1, name: 'c/geral', desc: 'Discussões gerais sobre Web3 e governance.', members: '12.3k membros', joined: true },
  { id: 2, name: 'c/devs', desc: 'Comunidade de desenvolvedores blockchain.', members: '4.1k membros', joined: false },
  { id: 3, name: 'c/dao_br', desc: 'DAO brasileira focada em educação cripto.', members: '980 membros', joined: true }
];

export const MOCK_POSTS = [
  {
    id: 101,
    community: 'c/geral',
    author: '0x12...A3f4',
    timestamp: '2h',
    title: 'Bem-vindos ao Lich! ✨',
    content: 'Esta é uma prévia do feed social com votação e governança on-chain.',
    image: null,
    votes: 12,
    comments: 3,
    commentsList: [
      { id: 1, author: '0x88...dE12', text: 'Show! Ansioso pelas features.', timestamp: '1h', likes: 2, replies: [] }
    ]
  },
  {
    id: 102,
    community: 'c/devs',
    author: '0x45...9bCd',
    timestamp: '5h',
    title: 'Qual lib de carteiras vocês usam?',
    content: 'Estou testando ethers + wagmi. Sugestões?',
    image: null,
    votes: 8,
    comments: 1,
    commentsList: []
  }
];

export const MOCK_PROPOSALS = [
  {
    id: 201,
    title: 'Financiar workshop Web3 para iniciantes',
    desc: 'Proposta para alocar 500 LICH para um workshop introdutório.',
    author: '0x12...A3f4',
    votesFor: 34,
    votesAgainst: 6,
    status: 'Ativo',
    voted: null,
    expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    commentsList: []
  },
  {
    id: 202,
    title: 'Parceria com comunidade devs',
    desc: 'Estabelecer parceria para conteúdos semanais.',
    author: '0x88...dE12',
    votesFor: 52,
    votesAgainst: 12,
    status: 'Ativo',
    voted: null,
    expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    commentsList: []
  }
];
