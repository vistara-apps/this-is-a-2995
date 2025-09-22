import React from 'react';
import { Card } from './Card';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export const LearningPathProgress = ({ learningPath }) => {
  const { getProgress } = useContent();
  const progress = getProgress(learningPath.pathId);
  
  const completedCount = Object.values(progress).filter(Boolean).length;
  const progressPercent = (completedCount / learningPath.totalSteps) * 100;

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">{learningPath.name}</h3>
          <p className="text-text-secondary">{learningPath.description}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">{Math.round(progressPercent)}%</div>
          <div className="text-sm text-text-secondary">Complete</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-secondary">Progress</span>
          <span className="text-sm text-text-secondary">{completedCount} / {learningPath.totalSteps}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-text-secondary">
          <Clock className="h-4 w-4" />
          <span className="text-sm">Goal: {learningPath.goal}</span>
        </div>
        <div className="flex items-center space-x-1">
          {completedCount > 0 && <CheckCircle className="h-5 w-5 text-accent" />}
          <span className="text-sm text-text-secondary">
            {completedCount === learningPath.totalSteps ? 'Complete!' : 'In Progress'}
          </span>
        </div>
      </div>
    </Card>
  );
};