import React, { useState } from 'react';
import { Upload, Save, Eye, FileText, Video, Image } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useContent } from '../context/ContentContext';
import { useUser } from '../context/UserContext';

export const CreatePage = () => {
  const { addContent } = useContent();
  const { user } = useUser();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    format: 'article',
    type: 'tutorial',
    difficultyLevel: 'beginner',
    tags: '',
    price: 0,
    duration: '',
    content: ''
  });

  const [isPreview, setIsPreview] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please log in to create content');
      return;
    }

    setIsSaving(true);
    try {
      const newContent = {
        ...formData,
        authorId: user.userId,
        authorName: user.username,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        price: parseFloat(formData.price) || 0,
        url: '#', // In a real app, this would be the actual content URL
      };

      addContent(newContent);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        format: 'article',
        type: 'tutorial',
        difficultyLevel: 'beginner',
        tags: '',
        price: 0,
        duration: '',
        content: ''
      });
      
      alert('Content created successfully!');
    } catch (error) {
      console.error('Error creating content:', error);
      alert('Failed to create content. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const formatIcons = {
    article: FileText,
    video: Video,
    infographic: Image
  };

  const FormatIcon = formatIcons[formData.format];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Create Content</h1>
        <p className="text-text-secondary">Share your Web3 knowledge with the community</p>
      </div>

      {/* Content Creation Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-text-primary">Basic Information</h2>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter a compelling title for your content"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    placeholder="Describe what learners will gain from this content"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Format *
                    </label>
                    <select
                      name="format"
                      value={formData.format}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="article">Article</option>
                      <option value="video">Video</option>
                      <option value="infographic">Infographic</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Type *
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="tutorial">Tutorial</option>
                      <option value="course">Course</option>
                      <option value="guide">Guide</option>
                      <option value="explanation">Explanation</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Difficulty Level *
                    </label>
                    <select
                      name="difficultyLevel"
                      value={formData.difficultyLevel}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Duration
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      placeholder="e.g., 15 min, 2 hours"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Price (USD)
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleInputChange}
                    placeholder="e.g., blockchain, smart contracts, defi"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              {/* Content Editor */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-text-primary">Content</h2>
                  <div className="flex items-center space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setIsPreview(!isPreview)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      {isPreview ? 'Edit' : 'Preview'}
                    </Button>
                  </div>
                </div>

                {isPreview ? (
                  <Card className="p-6 min-h-[300px] bg-gray-50">
                    <div className="prose max-w-none">
                      <h3 className="text-lg font-semibold text-text-primary mb-4">Preview</h3>
                      {formData.content ? (
                        <div className="whitespace-pre-wrap text-text-primary">
                          {formData.content}
                        </div>
                      ) : (
                        <p className="text-text-secondary italic">No content to preview</p>
                      )}
                    </div>
                  </Card>
                ) : (
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleInputChange}
                    rows={12}
                    placeholder="Write your content here. Use markdown for formatting..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-mono"
                  />
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    if (confirm('Are you sure you want to discard this content?')) {
                      setFormData({
                        title: '',
                        description: '',
                        format: 'article',
                        type: 'tutorial',
                        difficultyLevel: 'beginner',
                        tags: '',
                        price: 0,
                        duration: '',
                        content: ''
                      });
                    }
                  }}
                >
                  Discard
                </Button>
                <Button
                  type="submit"
                  disabled={isSaving || !formData.title || !formData.description}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? 'Publishing...' : 'Publish Content'}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Content Preview Card */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Content Preview</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <FormatIcon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-text-primary">
                    {formData.title || 'Untitled Content'}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {formData.format} • {formData.difficultyLevel}
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-text-secondary">
                {formData.description || 'No description provided'}
              </p>
              
              {formData.tags && (
                <div className="flex flex-wrap gap-1">
                  {formData.tags.split(',').map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-full"
                    >
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Price:</span>
                <span className="font-medium text-accent">
                  {formData.price > 0 ? `$${formData.price}` : 'Free'}
                </span>
              </div>
            </div>
          </Card>

          {/* Tips */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Content Tips</h3>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• Use clear, descriptive titles</li>
              <li>• Include relevant tags for better discovery</li>
              <li>• Structure your content with headings</li>
              <li>• Add practical examples</li>
              <li>• Test your content before publishing</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};