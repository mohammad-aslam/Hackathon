  import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Briefcase, Users, FileText, MessageSquare, 
  BarChart3, Settings, Search, Filter, Download, Eye, Trash2,
  Edit, Plus, CheckCircle, XCircle, Clock, TrendingUp, TrendingDown,
  Mail, Phone, Calendar, MapPin, DollarSign, Target, Award, LogOut,
  User, Code2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { contentService, authService } from '../services/api';
import ProjectsPage from './project';
import MastersolisServices from './service';
import AdminJobsManagement from './AdminJobsManagement';
import Inqueries from './inqueries';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  // Blog state
  const [blogs, setBlogs] = useState([]);
  const [blogTitle, setBlogTitle] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogAuthor, setBlogAuthor] = useState('');
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [savingBlog, setSavingBlog] = useState(false);

  useEffect(() => {
    if (activeTab === 'blog') {
      fetchBlogs();
    }
  }, [activeTab]);

  // Mock data - replace with API calls
  const stats = {
    totalApplications: 145,
    applicationsChange: 12,
    activeJobs: 8,
    jobsChange: 2,
    inquiries: 23,
    inquiriesChange: -5,
    blogPosts: 34,
    postsChange: 3
  };

  // Blog management functions
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const data = await contentService.getBlogs();
      setBlogs(data || []);
    } catch (err) {
      setError('Failed to load blogs: ' + (err.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    if (!blogTitle || !blogContent) return;
    setSavingBlog(true);
    try {
      if (editingBlogId) {
        await contentService.updateBlog(editingBlogId, { 
          title: blogTitle, 
          content: blogContent,
          author: blogAuthor 
        });
      } else {
        await contentService.createBlog({ 
          title: blogTitle, 
          content: blogContent,
          author: blogAuthor 
        });
      }
      setBlogTitle('');
      setBlogContent('');
      setBlogAuthor('');
      setEditingBlogId(null);
      await fetchBlogs();
    } catch (err) {
      setError('Failed to save blog: ' + (err.response?.data?.detail || err.message));
    } finally {
      setSavingBlog(false);
    }
  };

  const handleEditBlog = (blog) => {
    setEditingBlogId(blog.id);
    setBlogTitle(blog.title || '');
    setBlogContent(blog.content || '');
    setBlogAuthor(blog.author || '');
  };

  const handleDeleteBlog = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await contentService.deleteBlog(id);
      await fetchBlogs();
    } catch (err) {
      setError('Failed to delete blog: ' + (err.response?.data?.detail || err.message));
    }
  };

  const recentApplications = [
    { id: 1, name: 'John Doe', position: 'Senior Frontend Developer', email: 'john@example.com', status: 'pending', date: '2025-11-07', skills: ['React', 'TypeScript', 'Node.js'] },
    { id: 2, name: 'Sarah Smith', position: 'UI/UX Designer', email: 'sarah@example.com', status: 'shortlisted', date: '2025-11-06', skills: ['Figma', 'Adobe XD', 'Prototyping'] },
    { id: 3, name: 'Mike Johnson', position: 'Backend Developer', email: 'mike@example.com', status: 'reviewed', date: '2025-11-06', skills: ['Python', 'Django', 'PostgreSQL'] },
    { id: 4, name: 'Emily Chen', position: 'Full Stack Developer', email: 'emily@example.com', status: 'pending', date: '2025-11-05', skills: ['React', 'Python', 'AWS'] },
  ];

  const jobs = [
    { id: 1, title: 'Senior Frontend Developer', department: 'Engineering', location: 'Remote', type: 'Full-time', applications: 23, status: 'active', posted: '2025-10-15' },
    { id: 2, title: 'UI/UX Designer', department: 'Design', location: 'Bangalore', type: 'Full-time', applications: 18, status: 'active', posted: '2025-10-20' },
    { id: 3, title: 'Backend Developer', department: 'Engineering', location: 'Remote', type: 'Full-time', applications: 31, status: 'active', posted: '2025-10-10' },
    { id: 4, title: 'DevOps Engineer', department: 'Operations', location: 'Hybrid', type: 'Full-time', applications: 15, status: 'active', posted: '2025-11-01' },
  ];

  const inquiries = [
    { id: 1, name: 'Acme Corp', email: 'contact@acme.com', subject: 'Web Development Project', status: 'new', date: '2025-11-07' },
    { id: 2, name: 'Tech Startup', email: 'hello@startup.com', subject: 'Mobile App Development', status: 'responded', date: '2025-11-06' },
    { id: 3, name: 'Enterprise Solutions', email: 'info@enterprise.com', subject: 'AI Integration', status: 'new', date: '2025-11-05' },
  ];

  const StatCard = ({ icon: Icon, label, value, change, color }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-gray-900">{value}</h3>
          <div className="flex items-center mt-2">
            {change > 0 ? (
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
            )}
            <span className={`text-sm font-medium ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}% from last month
            </span>
          </div>
        </div>
        <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );

  const StatusBadge = ({ status }) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      reviewed: 'bg-blue-100 text-blue-800',
      shortlisted: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      active: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-800',
      new: 'bg-purple-100 text-purple-800',
      responded: 'bg-blue-100 text-blue-800'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Users} 
          label="Total Applications" 
          value={stats.totalApplications} 
          change={stats.applicationsChange}
          color="bg-gradient-to-br from-blue-500 to-blue-600"
        />
        <StatCard 
          icon={Briefcase} 
          label="Active Jobs" 
          value={stats.activeJobs} 
          change={stats.jobsChange}
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
        <StatCard 
          icon={MessageSquare} 
          label="New Inquiries" 
          value={stats.inquiries} 
          change={stats.inquiriesChange}
          color="bg-gradient-to-br from-orange-500 to-orange-600"
        />
        <StatCard 
          icon={FileText} 
          label="Blog Posts" 
          value={stats.blogPosts} 
          change={stats.postsChange}
          color="bg-gradient-to-br from-green-500 to-green-600"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Applications</h3>
          <div className="space-y-4">
            {recentApplications.slice(0, 3).map(app => (
              <div key={app.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{app.name}</h4>
                  <p className="text-sm text-gray-600">{app.position}</p>
                  <div className="flex items-center gap-2 mt-2">
                    {app.skills.slice(0, 2).map((skill, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <StatusBadge status={app.status} />
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm">
            View All Applications →
          </button>
        </div>

        {/* Recent Inquiries */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Inquiries</h3>
          <div className="space-y-4">
            {inquiries.map(inquiry => (
              <div key={inquiry.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{inquiry.name}</h4>
                  <p className="text-sm text-gray-600">{inquiry.subject}</p>
                  <p className="text-xs text-gray-500 mt-1">{inquiry.date}</p>
                </div>
                <StatusBadge status={inquiry.status} />
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm">
            View All Inquiries →
          </button>
        </div>
      </div>
    </div>
  );

  const ApplicationsTab = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search applications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
          </select>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Applicant</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Position</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Skills</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentApplications.map(app => (
                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{app.name}</div>
                      <div className="text-sm text-gray-500">{app.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{app.position}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {app.skills.slice(0, 3).map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{app.date}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={app.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const JobsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Job Postings</h2>
        <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Job Posting
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {jobs.map(job => (
          <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                <p className="text-sm text-gray-600 mt-1">{job.department}</p>
              </div>
              <StatusBadge status={job.status} />
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <MapPin className="w-4 h-4 mr-2" />
                {job.location}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Briefcase className="w-4 h-4 mr-2" />
                {job.type}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-2" />
                Posted: {job.posted}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">{job.applications} Applications</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-600 to-purple-700 text-white p-6 shadow-xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Mastersolis</h1>
          <p className="text-blue-200 text-sm">Admin Dashboard</p>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
            { id: 'applications', icon: Users, label: 'Applications' },
            { id: 'job-manager', icon: Briefcase, label: 'Job Manager' },
            { id: 'projects', icon: Award, label: 'Projects' },
            { id: 'blog', icon: FileText, label: 'Blog Posts' },
            { id: 'services', icon: Code2, label: 'Services' },
            { id: 'inquiries', icon: MessageSquare, label: 'Inquiries' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? 'bg-white/20 shadow-lg'
                  : 'hover:bg-white/10'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-white/90 hover:bg-white/10 mt-4"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-3xl font-bold text-gray-900">
                {activeTab === 'overview' && 'Dashboard Overview'}
                {activeTab === 'applications' && 'Applications Management'}
                {activeTab === 'job-manager' && 'Job Management'}
                {activeTab === 'projects' && 'Projects Management'}
                {activeTab === 'services' && 'Services Management'}
                {activeTab === 'blog' && 'Blog Management'}
                {activeTab === 'inquiries' && 'Customer Inquiries'}
                {activeTab === 'analytics' && 'Analytics & Reports'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
            </div>
            <p className="text-gray-600">
              {activeTab === 'overview' && 'Welcome back! Here\'s what\'s happening with your company.'}
              {activeTab === 'applications' && 'Review and manage job applications'}
              {activeTab === 'job-manager' && 'Manage job postings and applications'}
              {activeTab === 'blog' && 'Create, edit, and manage your blog posts'}
            </p>
          </div>

          {/* Content */}
              {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'applications' && <ApplicationsTab />}
          {activeTab === 'job-manager' && <AdminJobsManagement />}
              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <ProjectsPage />
                </div>
              )}

              {activeTab === 'services' && (
                <div className="space-y-6">
                  <MastersolisServices />
                </div>
              )}

              {activeTab === 'blog' && (
            <div className="space-y-6">
              {/* Hero banner similar to Contact page */}
              <div className="relative mb-6">
                <div className="max-w-7xl mx-auto px-4 pt-6 pb-6 text-center">
                  <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-4">
                    <FileText className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium text-blue-700">Create & Manage Blog</span>
                  </div>
                  <h2 className="text-3xl font-bold mb-2 text-gray-900">Blog Management</h2>
                  <p className="text-sm text-gray-600 max-w-2xl mx-auto">Create, edit, and publish posts that engage your audience.</p>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {editingBlogId ? 'Edit Blog Post' : 'Create New Blog Post'}
                </h3>
                <form onSubmit={handleBlogSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={blogTitle}
                      onChange={(e) => setBlogTitle(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter blog title"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
                    <input
                      type="text"
                      value={blogAuthor}
                      onChange={(e) => setBlogAuthor(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Optional"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                    <textarea
                      value={blogContent}
                      onChange={(e) => setBlogContent(e.target.value)}
                      rows={8}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Write your blog content here..."
                      required
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      disabled={savingBlog}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                      {savingBlog ? 'Saving...' : editingBlogId ? 'Update Post' : 'Create Post'}
                    </button>
                    {editingBlogId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingBlogId(null);
                          setBlogTitle('');
                          setBlogContent('');
                          setBlogAuthor('');
                        }}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <div className="flex">
                    <div className="ml-3">
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogs.length === 0 ? (
                  <div className="col-span-full text-center py-12 text-gray-500">
                    No blog posts yet. Create your first post above.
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
                        
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditBlog(blog)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(blog.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <Inqueries />
            </div>
          )}
          {/* Analytics and Settings removed from sidebar per design */}
        </div>
      </div>
    </div>
  );
}
