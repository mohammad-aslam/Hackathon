import React, { useEffect, useState } from 'react';
import { contentService } from '../services/api';
import { Edit, Trash2, Calendar, User, X } from 'lucide-react';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Admin state
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await contentService.getBlogs();
      setBlogs(data || []);
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    setSaving(true);
    try {
      if (editingId) {
        await contentService.updateBlog(editingId, { title, content, author });
      } else {
        await contentService.createBlog({ title, content, author });
      }
      setTitle('');
      setContent('');
      setAuthor('');
      setEditingId(null);
      await fetchBlogs();
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (b) => {
    setEditingId(b.id);
    setTitle(b.title || '');
    setContent(b.content || '');
    setAuthor(b.author || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog post?')) return;
    try {
      await contentService.deleteBlog(id);
      await fetchBlogs();
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Delete failed');
    }
  };

  const BlogModal = ({ blog, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-t-xl">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold">{blog.title}</h2>
            <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="flex items-center gap-4 mt-2 text-blue-100">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{blog.author || 'Anonymous'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(blog.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="prose max-w-none">
            {blog.content.split('\\n').map((paragraph, idx) => (
              <p key={idx} className="mb-4">{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Our Blog
          </span>
        </h1>
        <p className="text-gray-600 text-center mb-12">Discover insights, updates, and stories from our team</p>

      {isAdmin && (
        <div className="mb-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Post' : 'Create New Post'}</h2>
          <form onSubmit={handleCreateOrUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 block w-full rounded border-gray-300 shadow-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Author</label>
              <input value={author} onChange={(e) => setAuthor(e.target.value)} className="mt-1 block w-full rounded border-gray-300 shadow-sm" placeholder="Optional" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Content</label>
              <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} className="mt-1 block w-full rounded border-gray-300 shadow-sm" />
            </div>

            <div className="flex items-center gap-3">
              <button type="submit" disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded">
                {saving ? 'Saving...' : editingId ? 'Update Post' : 'Create Post'}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setTitle(''); setContent(''); setAuthor(''); }} className="px-3 py-2 border rounded">Cancel</button>
              )}
            </div>
          </form>
        </div>
      )}

      {error && (
        <div className="mb-4 text-red-600">{error}</div>
      )}

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blog posts...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              No blog posts yet.
            </div>
          ) : (
            blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">{blog.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{blog.author || 'Anonymous'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(blog.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{blog.content}</p>
                  
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setSelectedBlog(blog)}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      Read More →
                    </button>
                    
                    {isAdmin && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(blog)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(blog.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
      </div>

      {selectedBlog && <BlogModal blog={selectedBlog} onClose={() => setSelectedBlog(null)} />}
    </div>
  );
};

export default Blog;