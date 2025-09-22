import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, Trophy, BookOpen } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { ContentItem } from '../components/ContentItem';
import { useContent } from '../context/ContentContext';
import { useUser } from '../context/UserContext';

export const HomePage = () => {
  const { content } = useContent();
  const { isAuthenticated, user } = useUser();
  
  const featuredContent = content.slice(0, 3);
  const stats = [
    { label: 'Active Learners', value: '10,000+', icon: Users },
    { label: 'Courses Available', value: '500+', icon: BookOpen },
    { label: 'Success Stories', value: '2,500+', icon: Trophy },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-text-primary mb-6">
            Learn Web3,<br />
            <span className="text-primary">Teach Web3,</span><br />
            <span className="text-accent">Earn Together</span>
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Join the premier community for Web3 education. Learn from experts, 
            share your knowledge, and earn while you grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/explore">
              <Button size="lg" className="w-full sm:w-auto">
                Start Learning
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/create">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Become a Teacher
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6 text-center">
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-text-primary mb-2">{stat.value}</div>
              <div className="text-text-secondary">{stat.label}</div>
            </Card>
          );
        })}
      </section>

      {/* Featured Content */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text-primary mb-2">Featured Content</h2>
            <p className="text-text-secondary">Handpicked courses and tutorials from our top creators</p>
          </div>
          <Link to="/explore">
            <Button variant="outline">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredContent.map((item) => (
            <ContentItem key={item.contentId} content={item} />
          ))}
        </div>
      </section>

      {/* Learning Paths Preview */}
      {isAuthenticated && (
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Your Learning Journey</h2>
              <p className="text-text-secondary">Continue where you left off</p>
            </div>
            <Link to="/dashboard">
              <Button variant="outline">
                View Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Welcome back, {user?.username}!
                </h3>
                <p className="text-text-secondary mb-4">
                  You have 3 courses in progress. Keep up the great work!
                </p>
                <Link to="/dashboard">
                  <Button>
                    Continue Learning
                    <Play className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <div className="hidden md:block">
                <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-accent" />
                </div>
              </div>
            </div>
          </Card>
        </section>
      )}

      {/* Call to Action */}
      {!isAuthenticated && (
        <section className="text-center py-12">
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              Ready to Start Your Web3 Journey?
            </h2>
            <p className="text-text-secondary mb-6">
              Join thousands of learners and creators in the most comprehensive Web3 education platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/explore">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Courses
                </Button>
              </Link>
              <Link to="/create">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Start Teaching
                </Button>
              </Link>
            </div>
          </Card>
        </section>
      )}
    </div>
  );
};