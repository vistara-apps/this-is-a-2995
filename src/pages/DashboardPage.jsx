import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, TrendingUp, Users, DollarSign, Star, BookOpen } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ContentItem } from '../components/ContentItem';
import { LearningPathProgress } from '../components/LearningPathProgress';
import { useContent } from '../context/ContentContext';
import { useUser } from '../context/UserContext';

export const DashboardPage = () => {
  const { content, learningPaths, getContentByAuthor } = useContent();
  const { user } = useUser();

  if (!user) {
    return (
      <div className="text-center py-12">
        <Card className="p-8 max-w-md mx-auto">
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Please log in to access your dashboard
          </h2>
          <p className="text-text-secondary mb-6">
            Connect your wallet or continue as a guest to get started.
          </p>
        </Card>
      </div>
    );
  }

  const userContent = getContentByAuthor(user.userId);
  
  const stats = [
    {
      label: 'Content Created',
      value: userContent.length,
      icon: BookOpen,
      change: '+2 this week'
    },
    {
      label: 'Total Views',
      value: '1,234',
      icon: Users,
      change: '+15% this month'
    },
    {
      label: 'Earnings',
      value: '$156.50',
      icon: DollarSign,
      change: '+$45 this week'
    },
    {
      label: 'Average Rating',
      value: '4.8',
      icon: Star,
      change: '+0.2 this month'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Welcome back, {user.username}!
          </h1>
          <p className="text-text-secondary">
            Here's what's happening with your learning and teaching journey
          </p>
        </div>
        <Link to="/create">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Content
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <TrendingUp className="h-4 w-4 text-accent" />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary mb-2">
                {stat.label}
              </div>
              <div className="text-xs text-accent">
                {stat.change}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Learning Paths Progress */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Your Learning Paths</h2>
          <Link to="/explore">
            <Button variant="outline" size="sm">
              Browse More Paths
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {learningPaths.map((path) => (
            <LearningPathProgress key={path.pathId} learningPath={path} />
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* My Content */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-text-primary">My Content</h2>
            <Link to="/create">
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Create New
              </Button>
            </Link>
          </div>
          
          {userContent.length === 0 ? (
            <Card className="p-8 text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-text-secondary opacity-50" />
              <h3 className="text-lg font-medium text-text-primary mb-2">
                No content yet
              </h3>
              <p className="text-text-secondary mb-4">
                Start sharing your Web3 knowledge with the community
              </p>
              <Link to="/create">
                <Button>Create Your First Content</Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {userContent.slice(0, 3).map((item) => (
                <Card key={item.contentId} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-text-primary">{item.title}</h3>
                      <p className="text-sm text-text-secondary">{item.format} • {item.difficultyLevel}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-text-primary">
                        {item.rating > 0 ? `${item.rating} ⭐` : 'New'}
                      </div>
                      <div className="text-sm text-text-secondary">
                        {item.price > 0 ? `$${item.price}` : 'Free'}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Continue Learning */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-text-primary">Continue Learning</h2>
            <Link to="/explore">
              <Button variant="outline" size="sm">
                Explore More
              </Button>
            </Link>
          </div>
          
          <div className="space-y-4">
            {content.slice(0, 3).map((item) => (
              <Card key={item.contentId} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-text-primary">{item.title}</h3>
                    <p className="text-sm text-text-secondary">by {item.authorName}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-accent">
                      {item.rating} ⭐
                    </div>
                    <div className="text-sm text-text-secondary">
                      {item.duration}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};