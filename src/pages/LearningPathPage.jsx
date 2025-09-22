import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Circle, Clock, Star } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ContentItem } from '../components/ContentItem';
import { useContent } from '../context/ContentContext';

export const LearningPathPage = () => {
  const { pathId } = useParams();
  const { getLearningPathById, getContentById, getProgress, updateProgress } = useContent();
  
  const learningPath = getLearningPathById(pathId);
  const progress = getProgress(pathId);

  if (!learningPath) {
    return (
      <div className="text-center py-12">
        <Card className="p-8 max-w-md mx-auto">
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Learning Path Not Found
          </h2>
          <p className="text-text-secondary mb-6">
            The learning path you're looking for doesn't exist.
          </p>
          <Link to="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const pathContent = learningPath.contentIds.map(id => getContentById(id)).filter(Boolean);
  const completedCount = Object.values(progress).filter(Boolean).length;
  const progressPercent = (completedCount / learningPath.totalSteps) * 100;

  const toggleContentCompletion = (contentId) => {
    const isCompleted = progress[contentId];
    updateProgress(pathId, contentId, !isCompleted);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Link to="/dashboard" className="inline-flex items-center text-primary hover:text-blue-600 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Link>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">{learningPath.name}</h1>
            <p className="text-text-secondary mb-4">{learningPath.description}</p>
            <div className="flex items-center space-x-4 text-sm text-text-secondary">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>Goal: {learningPath.goal}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4" />
                <span>{learningPath.totalSteps} steps</span>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-3xl font-bold text-primary mb-1">
              {Math.round(progressPercent)}%
            </div>
            <div className="text-sm text-text-secondary">Complete</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Your Progress</h2>
          <span className="text-sm text-text-secondary">
            {completedCount} of {learningPath.totalSteps} completed
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div
            className="bg-accent h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Started {learningPath.creationDate}</span>
          <span className="text-accent font-medium">
            {completedCount === learningPath.totalSteps ? 'Completed!' : 'In Progress'}
          </span>
        </div>
      </Card>

      {/* Content List */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-6">Learning Materials</h2>
        
        <div className="space-y-4">
          {pathContent.map((content, index) => {
            const isCompleted = progress[content.contentId];
            
            return (
              <Card key={content.contentId} className="p-6">
                <div className="flex items-start space-x-4">
                  <button
                    onClick={() => toggleContentCompletion(content.contentId)}
                    className="mt-1 flex-shrink-0"
                  >
                    {isCompleted ? (
                      <CheckCircle className="h-6 w-6 text-accent" />
                    ) : (
                      <Circle className="h-6 w-6 text-text-secondary hover:text-accent transition-colors" />
                    )}
                  </button>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className={`text-lg font-semibold mb-2 ${
                          isCompleted ? 'text-text-secondary line-through' : 'text-text-primary'
                        }`}>
                          Step {index + 1}: {content.title}
                        </h3>
                        <p className="text-text-secondary mb-4">{content.description}</p>
                        
                        <div className="flex items-center space-x-4 text-sm text-text-secondary">
                          <span className="capitalize">{content.format}</span>
                          <span className="capitalize">{content.difficultyLevel}</span>
                          <span>{content.duration}</span>
                          {content.price > 0 && (
                            <span className="text-accent font-medium">${content.price}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm text-text-secondary">{content.rating}</span>
                        </div>
                        <Button
                          size="sm"
                          variant={isCompleted ? 'secondary' : 'primary'}
                          disabled={isCompleted}
                        >
                          {isCompleted ? 'Completed' : 'Start'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Completion Message */}
        {progressPercent === 100 && (
          <Card className="p-8 text-center bg-gradient-to-r from-accent/5 to-primary/5 mt-8">
            <div className="max-w-md mx-auto">
              <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                Congratulations!
              </h3>
              <p className="text-text-secondary mb-6">
                You've completed the "{learningPath.name}" learning path. 
                You're now ready to apply your Web3 knowledge!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/explore">
                  <Button>Explore More Paths</Button>
                </Link>
                <Link to="/create">
                  <Button variant="outline">Share Your Knowledge</Button>
                </Link>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};