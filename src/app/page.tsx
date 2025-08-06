'use client';

import { useState } from 'react';
import { GeneratedContent } from '@/types';

interface GenerationForm {
  market: string;
  keyword: string;
  contentType: string;
}

export default function Home() {
  const [form, setForm] = useState<GenerationForm>({
    market: 'us',
    keyword: 'best coffee brands',
    contentType: 'review'
  });
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Helper functions for content type styling
  const getContentTypeStyle = (type: string) => {
    switch (type) {
      case 'review': return 'bg-green-100 text-green-800';
      case 'guide': return 'bg-blue-100 text-blue-800';
      case 'comparison': return 'bg-purple-100 text-purple-800';
      case 'article': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getContentTypeLabel = (type: string) => {
    switch (type) {
      case 'review': return 'Review';
      case 'guide': return 'Guide';
      case 'comparison': return 'Comparison';
      case 'article': return 'Article';
      default: return 'Article';
    }
  };

  const getSchemaDescription = (schemaType: string, contentType: string) => {
    if (schemaType === 'Review') {
      return ` Review schema with ratings and product data - perfect for SEO rich snippets`;
    }
    if (contentType === 'guide') {
      return ` How-to guide schema with step-by-step structure`;
    }
    if (contentType === 'comparison') {
      return ` Comparison article schema with structured analysis`;
    }
    return ` Article schema with breadcrumb navigation data`;
  };

  // Helper function to parse basic markdown formatting
  const parseMarkdown = (text: string) => {
    // Handle bold text (**text**)
    let parsed = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Handle italic text (*text*)
    parsed = parsed.replace(/\*(.*?)\*/g, '<em>$1</em>');
    return parsed;
  };

  // Component to render formatted text
  const FormattedText = ({ children }: { children: string }) => {
    return <span dangerouslySetInnerHTML={{ __html: parseMarkdown(children) }} />;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setContent(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Generation failed');
      }

      setContent(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h1 className="text-4xl font-bold text-gray-900">
              SEO Content Generation Demo
            </h1>
          </div>
          <p className="text-lg text-gray-600 mb-2">
            AI-Powered Content with Dynamic Schema.org Injection
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
              Fallback Pipeline
            </span>
            <span className="text-gray-400">→</span>
            <span className="font-mono text-xs">DataForSEO → SerpAPI → GPT-4 → GPT-3.5 → Template</span>
          </div>
        </header>

        {/* Generation Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Generate Content</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label htmlFor="market" className="block text-sm font-medium text-gray-700 mb-1">
                  Market
                </label>
                <select
                  id="market"
                  name="market"
                  value={form.market}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="us">United States</option>
                  <option value="uk">United Kingdom</option>
                  <option value="ca">Canada</option>
                  <option value="au">Australia</option>
                </select>
              </div>

              <div>
                <label htmlFor="keyword" className="block text-sm font-medium text-gray-700 mb-1">
                  Keyword
                </label>
                <input
                  id="keyword"
                  name="keyword"
                  type="text"
                  value={form.keyword}
                  onChange={handleInputChange}
                  placeholder="e.g., best coffee brands"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label htmlFor="contentType" className="block text-sm font-medium text-gray-700 mb-1">
                  Content Type
                </label>
                <select
                  id="contentType"
                  name="contentType"
                  value={form.contentType}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="review">Review</option>
                  <option value="guide">Guide</option>
                  <option value="comparison">Comparison</option>
                  <option value="article">Article</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating...' : 'Generate Content'}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        {/* Generated Content */}
        {content && (
          <div className="space-y-6">
            {/* Content Display */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-semibold">Generated Content</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getContentTypeStyle(form.contentType)}`}>
                      {getContentTypeLabel(form.contentType)}
                    </span>
                    <span className="text-xs text-gray-500">
                      {content.metadata.market.toUpperCase()} Market
                    </span>
                  </div>
                </div>
                <div className="text-sm text-gray-500 text-right">
                  <div>Words: {content.metadata.wordCount}</div>
                  <div>Generated: {new Date(content.metadata.generatedAt).toLocaleTimeString()}</div>
                </div>
              </div>

              <div className="prose max-w-none">
                {content.content.split('\n').map((paragraph, index) => {
                  if (paragraph.startsWith('# ')) {
                    return <h1 key={index} className="text-3xl font-bold mt-6 mb-4">{paragraph.slice(2)}</h1>;
                  }
                  if (paragraph.startsWith('## ')) {
                    return <h2 key={index} className="text-2xl font-semibold mt-5 mb-3">{paragraph.slice(3)}</h2>;
                  }
                  if (paragraph.startsWith('### ')) {
                    return <h3 key={index} className="text-xl font-medium mt-4 mb-2">{paragraph.slice(4)}</h3>;
                  }
                  if (paragraph.trim().startsWith('- ')) {
                    return <li key={index} className="ml-4"><FormattedText>{paragraph.slice(2)}</FormattedText></li>;
                  }
                  if (paragraph.trim().match(/^\d+\./)) {
                    return <li key={index} className="ml-4 list-decimal"><FormattedText>{paragraph}</FormattedText></li>;
                  }
                  if (paragraph.includes('|') && paragraph.includes('---')) {
                    // Handle table rows
                    return <div key={index} className="my-4 overflow-x-auto">
                      <table className="min-w-full border border-gray-300">
                        <tbody>
                          <tr className="border-b">
                            {paragraph.split('|').filter(cell => cell.trim()).map((cell, cellIndex) => (
                              <td key={cellIndex} className="px-4 py-2 border-r border-gray-300 bg-gray-50 font-medium">
                                <FormattedText>{cell.trim()}</FormattedText>
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>;
                  }
                  if (paragraph.includes('|') && !paragraph.includes('---')) {
                    // Handle table header/data rows
                    return <div key={index} className="contents">
                      <table className="min-w-full border border-gray-300">
                        <tbody>
                          <tr className="border-b">
                            {paragraph.split('|').filter(cell => cell.trim()).map((cell, cellIndex) => (
                              <td key={cellIndex} className="px-4 py-2 border-r border-gray-300">
                                <FormattedText>{cell.trim()}</FormattedText>
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>;
                  }
                  if (paragraph.trim()) {
                    return <p key={index} className="mb-4"><FormattedText>{paragraph}</FormattedText></p>;
                  }
                  return <br key={index} />;
                })}
              </div>
            </div>

            {/* Schema.org Structured Data */}
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-xl font-semibold">Schema.org Structured Data</h3>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                  SEO Enhanced
                </span>
              </div>

              <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
                <div className="text-sm text-blue-800">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <strong className="text-blue-900">Schema Type:</strong>
                      <div className="font-mono text-xs bg-white px-2 py-1 rounded mt-1">
                        {content.structuredData['@type']}
                      </div>
                    </div>
                    <div>
                      <strong className="text-blue-900">Content Type:</strong>
                      <div className="mt-1">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getContentTypeStyle(form.contentType)}`}>
                          {getContentTypeLabel(form.contentType)}
                        </span>
                      </div>
                    </div>
                    <div>
                      <strong className="text-blue-900">SEO Impact:</strong>
                      <div className="text-xs mt-1 text-green-700">
                        Rich snippets enabled
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-blue-200">
                    <strong className="text-blue-900">Description:</strong>
                    <div className="text-sm mt-1">
                      {getSchemaDescription(content.structuredData['@type'], form.contentType)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <div className="flex items-start gap-2">
                  <div className="text-sm">
                    <strong className="text-yellow-800">Dynamic Schema Injection:</strong>
                    <p className="text-yellow-700 mt-1">
                      This structured data is automatically injected into the HTML &lt;head&gt; section,
                      making your content eligible for rich snippets in search results including star ratings,
                      breadcrumbs, and enhanced product information.
                    </p>
                  </div>
                </div>
              </div>

              <details className="cursor-pointer">
                <summary className="font-medium text-gray-700 hover:text-gray-900 mb-2 flex items-center gap-2">
                  View Complete JSON-LD Schema Code
                </summary>
                <div className="mt-3 p-4 bg-gray-900 rounded-lg overflow-hidden">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-green-400 text-xs font-mono">JSON-LD Schema</span>
                    <span className="text-gray-400 text-xs">Injected in &lt;head&gt;</span>
                  </div>
                  <pre className="text-green-300 text-xs overflow-x-auto">
                    {JSON.stringify(content.structuredData, null, 2)}
                  </pre>
                </div>
              </details>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
