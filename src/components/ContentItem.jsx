import React, { useState } from 'react';
import { Play, FileText, Image, Star, Clock, DollarSign } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';
import { TipButton } from './TipButton';

export const ContentItem = ({ content, variant = 'default', onView }) => {
  const [isViewing, setIsViewing] = useState(false);

  const formatIcons = {
    video: Play,
    article: FileText,
    infographic: Image
  };

  const FormatIcon = formatIcons[content.format] || FileText;

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800'
  };

  const handleView = () => {
    setIsViewing(true);
    if (onView) onView(content);
  };

  return (
    <Card className="p-6 hover:shadow-modal transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <FormatIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">{content.title}</h3>
            <p className="text-sm text-text-secondary">by {content.authorName}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-500 fill-current" />
            <span className="text-sm text-text-secondary">{content.rating}</span>
          </div>
        </div>
      </div>

      <p className="text-text-secondary mb-4 line-clamp-2">{content.description}</p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[content.difficultyLevel]}`}>
            {content.difficultyLevel}
          </span>
          <div className="flex items-center space-x-1 text-text-secondary">
            <Clock className="h-4 w-4" />
            <span className="text-sm">{content.duration}</span>
          </div>
          {content.price > 0 && (
            <div className="flex items-center space-x-1 text-accent">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm font-medium">${content.price}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {content.tags.map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Button
          variant={content.price > 0 ? 'accent' : 'primary'}
          onClick={handleView}
          disabled={isViewing}
        >
          {isViewing ? 'Viewing...' : content.price > 0 ? `Purchase $${content.price}` : 'View Free'}
        </Button>
        <TipButton contentId={content.contentId} authorId={content.authorId} />
      </div>
    </Card>
  );
};