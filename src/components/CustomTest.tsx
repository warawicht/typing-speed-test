import React, { useState } from 'react';
import { TestText, DifficultyLevel } from '../types';
import { FileText, Upload, Save, X } from 'lucide-react';

interface CustomTestProps {
  onCreateTest: (test: TestText) => void;
  onClose: () => void;
}

const CustomTest: React.FC<CustomTestProps> = ({ onCreateTest, onClose }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(DifficultyLevel.MEDIUM);
  const [language, setLanguage] = useState('en');

  const difficulties = [
    { level: DifficultyLevel.EASY, name: 'Easy' },
    { level: DifficultyLevel.MEDIUM, name: 'Medium' },
    { level: DifficultyLevel.HARD, name: 'Hard' },
    { level: DifficultyLevel.EXPERT, name: 'Expert' }
  ];

  const sampleTexts = [
    {
      title: 'Common English Phrases',
      content: 'The early bird catches the worm. A picture is worth a thousand words. Actions speak louder than words. Better late than never. Every cloud has a silver lining.'
    },
    {
      title: 'Technical Documentation',
      content: 'To install the package, run the following command in your terminal. Make sure you have Node.js version 18 or higher installed. The configuration file should be placed in the root directory.'
    },
    {
      title: 'Literary Quote',
      content: 'It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity.'
    },
    {
      title: 'Programming Code',
      content: 'function calculateSum(numbers) { return numbers.reduce((acc, num) => acc + num, 0); } const result = calculateSum([1, 2, 3, 4, 5]); console.log(result);'
    }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setContent(text);
        if (!title) {
          setTitle(file.name.replace(/\.[^/.]+$/, ""));
        }
      };
      reader.readAsText(file);
    }
  };

  const handleCreateTest = () => {
    if (!content.trim()) {
      alert('Please enter some text for the test');
      return;
    }

    const customTest: TestText = {
      id: `custom-${Date.now()}`,
      content: content.trim(),
      difficulty,
      language,
      wordCount: content.trim().split(/\s+/).length,
      source: title || 'Custom Test'
    };

    onCreateTest(customTest);
    onClose();
  };

  
  const wordCount = content.trim().split(/\s+/).filter(word => word.length > 0).length;
  const estimatedTime = Math.ceil(wordCount / 4); // Assuming average 4 WPM for estimation

  return (
    <div className="modal-overlay">
      <div className="modal-content fade-in">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-title">
            <div className="icon-gradient-bg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h2>Create Custom Test</h2>
          </div>
          <button
            onClick={onClose}
            className="modal-close-btn btn-hover"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="modal-body">
          <div className="custom-test-grid">
            {/* Left Column - Form */}
            <div className="custom-form-section">
              {/* Title */}
              <div className="form-group">
                <label className="form-label">
                  Test Title (Optional)
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a title for your test"
                  className="form-input"
                />
              </div>

              {/* Difficulty */}
              <div className="form-group">
                <label className="form-label">
                  Difficulty Level
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="form-select"
                >
                  {difficulties.map((diff) => (
                    <option key={diff.level} value={diff.level}>
                      {diff.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Language */}
              <div className="form-group">
                <label className="form-label">
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="form-select"
                >
                  <option value="en">English</option>
                  <option value="code">Programming</option>
                  <option value="symbols">Symbols</option>
                </select>
              </div>

              {/* File Upload */}
              <div className="form-group">
                <label className="form-label">
                  Or Upload Text File
                </label>
                <label className="file-upload-area">
                  <input
                    type="file"
                    accept=".txt,.md,.csv"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="file-upload-content">
                    <Upload className="file-upload-icon" />
                    <p className="file-upload-text">
                      Click to upload or drag and drop
                    </p>
                    <p className="file-upload-subtext">
                      TXT, MD, CSV files (MAX. 10MB)
                    </p>
                  </div>
                </label>
              </div>

              {/* Sample Texts */}
              <div className="form-group">
                <label className="form-label">
                  Or Use Sample Text
                </label>
                <div className="sample-texts-grid">
                  {sampleTexts.map((sample, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setTitle(sample.title);
                        setContent(sample.content);
                      }}
                      className="sample-text-button btn-hover"
                    >
                      <p className="sample-text-title">{sample.title}</p>
                      <p className="sample-text-preview">
                        {sample.content.substring(0, 60)}...
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Text Editor */}
            <div className="custom-form-section">
              <div className="form-group">
                <label className="form-label">
                  Test Content
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Enter the text for the typing test..."
                  className="form-textarea"
                />
                <div className="word-count">
                  Words: {wordCount} | Estimated Time: {estimatedTime}s
                </div>
              </div>

              {/* Preview */}
              {content && (
                <div className="form-group">
                  <label className="form-label">
                    Preview
                  </label>
                  <div className="text-preview">
                    <p className="text-preview-content">
                      {content.substring(0, 200)}
                      {content.length > 200 && '...'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="modal-actions">
            <button
              onClick={onClose}
              className="btn-cancel"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateTest}
              disabled={!content.trim()}
              className="btn-create"
            >
              <Save className="w-4 h-4" />
              <span>Create Test</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomTest;