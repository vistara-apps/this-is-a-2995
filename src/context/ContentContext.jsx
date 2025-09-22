import React, { createContext, useContext, useState, useEffect } from 'react';

const ContentContext = createContext();

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

// Sample data for development
const sampleContent = [
  {
    contentId: '1',
    title: 'Introduction to Smart Contracts',
    description: 'Learn the basics of smart contracts and how they work on the blockchain',
    type: 'tutorial',
    format: 'video',
    url: '#',
    authorId: 'user1',
    authorName: 'Alex Chen',
    tags: ['smart contracts', 'blockchain', 'beginner'],
    difficultyLevel: 'beginner',
    creationDate: '2024-01-15',
    rating: 4.8,
    price: 0,
    duration: '15 min'
  },
  {
    contentId: '2',
    title: 'DeFi Yield Farming Explained',
    description: 'Deep dive into yield farming strategies and risks',
    type: 'course',
    format: 'article',
    url: '#',
    authorId: 'user2',
    authorName: 'Sarah Kim',
    tags: ['defi', 'yield farming', 'intermediate'],
    difficultyLevel: 'intermediate',
    creationDate: '2024-01-20',
    rating: 4.6,
    price: 15,
    duration: '30 min'
  },
  {
    contentId: '3',
    title: 'NFT Marketplace Development',
    description: 'Build your own NFT marketplace from scratch',
    type: 'course',
    format: 'video',
    url: '#',
    authorId: 'user3',
    authorName: 'Mike Johnson',
    tags: ['nft', 'development', 'advanced'],
    difficultyLevel: 'advanced',
    creationDate: '2024-01-25',
    rating: 4.9,
    price: 25,
    duration: '2 hours'
  }
];

const sampleLearningPaths = [
  {
    pathId: '1',
    name: 'Become a Solidity Developer',
    description: 'Complete guide to becoming a proficient Solidity developer',
    goal: 'Master smart contract development',
    creationDate: '2024-01-01',
    contentIds: ['1', '3'],
    totalSteps: 8,
    completedSteps: 2
  },
  {
    pathId: '2',
    name: 'DeFi Mastery Path',
    description: 'Understand and participate in decentralized finance',
    goal: 'Become DeFi expert',
    creationDate: '2024-01-05',
    contentIds: ['2'],
    totalSteps: 6,
    completedSteps: 1
  }
];

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(sampleContent);
  const [learningPaths, setLearningPaths] = useState(sampleLearningPaths);
  const [userProgress, setUserProgress] = useState({});

  const addContent = (newContent) => {
    const contentWithId = {
      ...newContent,
      contentId: Date.now().toString(),
      creationDate: new Date().toISOString().split('T')[0],
      rating: 0
    };
    setContent(prev => [...prev, contentWithId]);
    return contentWithId;
  };

  const getContentById = (id) => {
    return content.find(item => item.contentId === id);
  };

  const getContentByAuthor = (authorId) => {
    return content.filter(item => item.authorId === authorId);
  };

  const getLearningPathById = (pathId) => {
    return learningPaths.find(path => path.pathId === pathId);
  };

  const updateProgress = (pathId, contentId, completed) => {
    setUserProgress(prev => ({
      ...prev,
      [pathId]: {
        ...prev[pathId],
        [contentId]: completed
      }
    }));
  };

  const getProgress = (pathId) => {
    return userProgress[pathId] || {};
  };

  return (
    <ContentContext.Provider value={{
      content,
      learningPaths,
      addContent,
      getContentById,
      getContentByAuthor,
      getLearningPathById,
      updateProgress,
      getProgress
    }}>
      {children}
    </ContentContext.Provider>
  );
};