import React, { useState, useEffect } from 'react';
import { Search, Filter, ExternalLink, Code, Calendar, Tag, X, Award, TrendingUp, Users, Sparkles, ArrowRight, ChevronRight, Star, CheckCircle2, Zap } from 'lucide-react';
import { contentService } from '../services/api';

const ProjectsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // projects will be loaded from the backend for real data; fall back to an empty list
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [projectsError, setProjectsError] = useState('');

  // Admin form state for creating/editing projects
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const [editingId, setEditingId] = useState(null);
  const [formTitle, setFormTitle] = useState('');
  const [formClient, setFormClient] = useState('');
  const [formCategory, setFormCategory] = useState('Web Development');
  const [formIndustry, setFormIndustry] = useState('Technology');
  const [formDescription, setFormDescription] = useState('');
  const [formFullDescription, setFormFullDescription] = useState('');
  const [formTechnologies, setFormTechnologies] = useState(''); // comma separated
  const [formImage, setFormImage] = useState('');
  const [formCompletionDate, setFormCompletionDate] = useState(new Date().toISOString().split('T')[0]);
  const [formFeatured, setFormFeatured] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [formTestimonial, setFormTestimonial] = useState('');
  const [formOutcomes, setFormOutcomes] = useState('');
  const [formTeamSize, setFormTeamSize] = useState(1);
  const [formDuration, setFormDuration] = useState('1 month');
  const [formTags, setFormTags] = useState('');
  const [savingProject, setSavingProject] = useState(false);

  const fetchProjects = async () => {
    setLoadingProjects(true);
    setProjectsError('');
    try {
      const data = await contentService.getProjects();
      // normalize id field if backend provides _id or id
      const normalized = (data || []).map(p => ({
        ...p,
        id: p.id || (p._id ? String(p._id) : undefined),
      }));
      setProjects(normalized);
    } catch (err) {
      setProjectsError(err.response?.data?.detail || err.message || 'Failed to load projects');
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const categories = ['All', 'Web Development', 'Mobile Development', 'Enterprise Software', 'IoT & Automation', 'Blockchain'];
  const allTechnologies = ['All', 'React', 'Python', 'Node.js', 'MongoDB', 'Angular', 'Django', 'Vue.js', 'TensorFlow'];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesTech = selectedTech === 'All' || project.technologies.includes(selectedTech);
    
    return matchesSearch && matchesCategory && matchesTech;
  });

  const featuredProjects = projects.filter(p => p.featured);

  // Admin handlers for project CRUD
  const resetProjectForm = () => {
    setEditingId(null);
    setFormTitle('');
    setFormClient('');
    setFormCategory('Web Development');
    setFormIndustry('Technology');
    setFormDescription('');
    setFormFullDescription('');
    setFormTechnologies('');
    setFormImage('');
    setFormCompletionDate(new Date().toISOString().split('T')[0]);
    setFormFeatured(false);
    setFormRating(5);
    setFormTestimonial('');
    setFormOutcomes('');
    setFormTeamSize(1);
    setFormDuration('1 month');
    setFormTags('');
  };

  const handleEditProject = (project) => {
    setEditingId(project.id);
    setFormTitle(project.title || '');
    setFormClient(project.client || '');
    setFormCategory(project.category || 'Web Development');
    setFormIndustry(project.industry || 'Technology');
    setFormDescription(project.description || '');
    setFormFullDescription(project.fullDescription || project.description || '');
    setFormTechnologies((project.technologies || []).join(', '));
    setFormImage(project.image || '');
    setFormCompletionDate(project.completionDate ? project.completionDate.split('T')[0] : new Date().toISOString().split('T')[0]);
    setFormFeatured(!!project.featured);
    setFormRating(project.rating || 5);
    setFormTestimonial(project.testimonial || '');
    setFormOutcomes((project.outcomes || []).join(', '));
    setFormTeamSize(project.teamSize || 1);
    setFormDuration(project.duration || '1 month');
    setFormTags((project.tags || []).join(', '));
    // scroll to form
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Delete this project? This action cannot be undone.')) return;
    try {
      await contentService.deleteProject(id);
      await fetchProjects();
    } catch (err) {
      setProjectsError(err.response?.data?.detail || err.message || 'Delete failed');
    }
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    setSavingProject(true);
    try {
      const payload = {
        title: formTitle,
        client: formClient,
        category: formCategory,
        industry: formIndustry,
        description: formDescription,
        fullDescription: formFullDescription,
        technologies: formTechnologies.split(',').map(s => s.trim()).filter(Boolean),
        image: formImage,
        completionDate: formCompletionDate,
        featured: formFeatured,
        rating: Number(formRating),
        testimonial: formTestimonial,
        outcomes: formOutcomes.split(',').map(s => s.trim()).filter(Boolean),
        teamSize: Number(formTeamSize),
        duration: formDuration,
        tags: formTags.split(',').map(s => s.trim()).filter(Boolean),
      };

      if (editingId) {
        await contentService.updateProject(editingId, payload);
      } else {
        await contentService.createProject(payload);
      }

      resetProjectForm();
      await fetchProjects();
    } catch (err) {
      setProjectsError(err.response?.data?.detail || err.message || 'Save failed');
    } finally {
      setSavingProject(false);
    }
  };

  const ProjectCard = ({ project, featured = false }) => (
    <div 
      className={`group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer ${
        featured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
      onClick={() => setSelectedProject(project)}
    >
      {/* Image Container with Overlay */}
      <div className={`relative overflow-hidden ${featured ? 'h-80' : 'h-56'}`}>
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
        
        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            <Sparkles className="w-4 h-4" />
            Featured
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800">
          {project.category}
        </div>

        {/* Hover Action */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform shadow-xl">
            View Details <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className={`font-bold mb-1 ${featured ? 'text-2xl' : 'text-xl'}`}>
            {project.title}
          </h3>
          <div className="flex items-center gap-2 text-sm opacity-90">
            <Users className="w-3 h-3" />
            <span>{project.client}</span>
            <span className="mx-2">•</span>
            <Calendar className="w-3 h-3" />
            <span>{new Date(project.completionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}</span>
          </div>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-6">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${i < project.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
            />
          ))}
          <span className="ml-2 text-sm font-semibold text-gray-600">{project.rating}.0</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="px-2 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-lg text-xs font-medium border border-blue-100">
              {tag}
            </span>
          ))}
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, featured ? 6 : 4).map((tech, idx) => (
            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium">
              {tech}
            </span>
          ))}
          {project.technologies.length > (featured ? 6 : 4) && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">
              +{project.technologies.length - (featured ? 6 : 4)}
            </span>
          )}
        </div>
        
        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">{project.teamSize}</div>
            <div className="text-xs text-gray-500">Team Size</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">{project.duration}</div>
            <div className="text-xs text-gray-500">Duration</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-purple-600">{project.industry}</div>
            <div className="text-xs text-gray-500">Industry</div>
          </div>
        </div>
        {isAdmin && (
          <div className="mt-4 flex justify-end gap-3">
            <button
              onClick={(e) => { e.stopPropagation(); handleEditProject(project); }}
              className="px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
              title="Edit Project"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              Edit
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleDeleteProject(project.id); }}
              className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-2 border border-red-100"
              title="Delete Project"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const ProjectModal = ({ project, onClose }) => (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-500">
        {/* Hero Image */}
        <div className="relative h-80">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 bg-white/90 hover:bg-white p-3 rounded-full shadow-xl transition-all hover:scale-110"
          >
            <X className="w-6 h-6 text-gray-800" />
          </button>

          {project.featured && (
            <div className="absolute top-6 left-6 flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
              <Award className="w-4 h-4" />
              Featured Project
            </div>
          )}

          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                {project.category}
              </span>
              <span className="px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                {project.industry}
              </span>
            </div>
            <h2 className="text-4xl font-bold mb-2">{project.title}</h2>
            <div className="flex items-center gap-4 text-white/90">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>{project.client}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(project.completionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < project.rating ? 'fill-yellow-400 text-yellow-400' : 'text-white/40'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-8">
          {/* Project Stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center gap-2 text-blue-600 mb-1">
                <Users className="w-5 h-5" />
                <span className="text-sm font-medium">Team</span>
              </div>
              <div className="text-2xl font-bold text-blue-900">{project.teamSize}</div>
              <div className="text-xs text-blue-600">Members</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
              <div className="flex items-center gap-2 text-green-600 mb-1">
                <Calendar className="w-5 h-5" />
                <span className="text-sm font-medium">Duration</span>
              </div>
              <div className="text-2xl font-bold text-green-900">{project.duration}</div>
              <div className="text-xs text-green-600">Timeline</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200">
              <div className="flex items-center gap-2 text-purple-600 mb-1">
                <Star className="w-5 h-5" />
                <span className="text-sm font-medium">Rating</span>
              </div>
              <div className="text-2xl font-bold text-purple-900">{project.rating}.0</div>
              <div className="text-xs text-purple-600">Perfect Score</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200">
              <div className="flex items-center gap-2 text-orange-600 mb-1">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-medium">Status</span>
              </div>
              <div className="text-2xl font-bold text-orange-900">100%</div>
              <div className="text-xs text-orange-600">Completed</div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full" />
              Project Overview
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              {project.fullDescription}
            </p>
          </div>

          {/* Technologies */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full" />
              <Code className="w-6 h-6 text-blue-600" />
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="group px-5 py-3 bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 rounded-xl text-sm font-semibold border-2 border-blue-200 hover:border-blue-400 hover:shadow-md transition-all cursor-default">
                  <Code className="w-4 h-4 inline mr-2" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Outcomes */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full" />
              <TrendingUp className="w-6 h-6 text-green-600" />
              Key Outcomes & Impact
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.outcomes.map((outcome, idx) => (
                <div key={idx} className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6 rounded-xl border-2 border-green-200 hover:border-green-400 hover:shadow-lg transition-all group">
                  <div className="absolute top-3 right-3 text-green-200 group-hover:text-green-300 transition-colors">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="text-green-700 font-semibold text-base leading-relaxed">
                    {outcome}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="mb-8 bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200">
            <div className="flex items-start gap-4">
              <div className="bg-purple-600 text-white p-3 rounded-full">
                <Star className="w-6 h-6 fill-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-700 italic text-lg mb-2">"{project.testimonial}"</p>
                <p className="text-purple-700 font-semibold">— {project.client}</p>
              </div>
            </div>
          </div>

          {/* Project Tags */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Tags</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 rounded-lg text-sm font-medium border border-indigo-200">
                  <Tag className="w-3 h-3 inline mr-1" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t-2 border-gray-100">
            <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group">
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              View Live Demo
            </button>
            <button className="flex-1 bg-white border-2 border-blue-600 text-blue-600 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
              <Zap className="w-5 h-5" />
              Start Similar Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-700">Our Success Stories</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Portfolio of Excellence
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Discover how we've helped businesses transform their vision into reality with innovative technology solutions.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 max-w-4xl mx-auto">
            <div className="bg-white/70 backdrop-blur-md px-6 py-4 rounded-2xl border border-gray-200">
              <div className="text-3xl font-bold text-gray-900 mb-1">{projects.length}+</div>
              <div className="text-sm text-gray-600 font-medium">Projects Delivered</div>
            </div>
            <div className="bg-white/70 backdrop-blur-md px-6 py-4 rounded-2xl border border-gray-200">
              <div className="text-3xl font-bold text-gray-900 mb-1">50+</div>
              <div className="text-sm text-gray-600 font-medium">Happy Clients</div>
            </div>
            <div className="bg-white/70 backdrop-blur-md px-6 py-4 rounded-2xl border border-gray-200">
              <div className="text-3xl font-bold text-gray-900 mb-1">98%</div>
              <div className="text-sm text-gray-600 font-medium">Success Rate</div>
            </div>
            <div className="bg-white/70 backdrop-blur-md px-6 py-4 rounded-2xl border border-gray-200">
              <div className="text-3xl font-bold text-gray-900 mb-1">4.9</div>
              <div className="text-sm text-gray-600 font-medium">Average Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <input
                type="text"
                placeholder="Search projects by name, client, technology, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-6 py-5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-200 focus:border-blue-500 text-lg transition-all"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Category */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-6 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full" />
                <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Category</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Technology */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-6 bg-gradient-to-b from-orange-600 to-pink-600 rounded-full" />
                <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">Technology</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {allTechnologies.map((tech) => (
                  <button
                    key={tech}
                    onClick={() => setSelectedTech(tech)}
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      selectedTech === tech
                        ? 'bg-gradient-to-r from-orange-600 to-pink-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(searchTerm || selectedCategory !== 'All' || selectedTech !== 'All') && (
            <div className="mt-6 pt-6 border-t-2 border-gray-100">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-bold text-gray-700 flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Active Filters:
                </span>
                {searchTerm && (
                  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-xl font-medium flex items-center gap-2">
                    <Search className="w-3 h-3" />
                    "{searchTerm}"
                  </span>
                )}
                {selectedCategory !== 'All' && (
                  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-xl font-medium">
                    {selectedCategory}
                  </span>
                )}
                {selectedTech !== 'All' && (
                  <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-xl font-medium">
                    {selectedTech}
                  </span>
                )}
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                    setSelectedTech('All');
                  }}
                  className="ml-auto px-5 py-2 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition-all flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Clear All
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Featured Projects Section */}
      {/* Admin Project Form (only for admins) */}
      {isAdmin && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold mb-4">{editingId ? 'Edit Project' : 'Create New Project'}</h3>
            <form onSubmit={handleProjectSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input value={formTitle} onChange={(e)=>setFormTitle(e.target.value)} placeholder="Project title" className="col-span-2 px-4 py-3 border rounded-lg" required />
              <input value={formClient} onChange={(e)=>setFormClient(e.target.value)} placeholder="Client name" className="px-4 py-3 border rounded-lg" />
              <input value={formCategory} onChange={(e)=>setFormCategory(e.target.value)} placeholder="Category" className="px-4 py-3 border rounded-lg" />
              <input value={formIndustry} onChange={(e)=>setFormIndustry(e.target.value)} placeholder="Industry" className="px-4 py-3 border rounded-lg" />
              <input type="date" value={formCompletionDate} onChange={(e)=>setFormCompletionDate(e.target.value)} className="px-4 py-3 border rounded-lg" />
              <input value={formTechnologies} onChange={(e)=>setFormTechnologies(e.target.value)} placeholder="Technologies (comma separated)" className="px-4 py-3 border rounded-lg col-span-2" />
              <textarea value={formDescription} onChange={(e)=>setFormDescription(e.target.value)} placeholder="Short description" rows={3} className="col-span-2 px-4 py-3 border rounded-lg" />
              <textarea value={formFullDescription} onChange={(e)=>setFormFullDescription(e.target.value)} placeholder="Full description" rows={4} className="col-span-2 px-4 py-3 border rounded-lg" />
              <input value={formImage} onChange={(e)=>setFormImage(e.target.value)} placeholder="Image URL" className="px-4 py-3 border rounded-lg" />
              <input value={formTags} onChange={(e)=>setFormTags(e.target.value)} placeholder="Tags (comma separated)" className="px-4 py-3 border rounded-lg" />
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2"><input type="checkbox" checked={formFeatured} onChange={(e)=>setFormFeatured(e.target.checked)} /> Featured</label>
              </div>
              <div className="flex items-center gap-3 justify-end">
                {editingId && <button type="button" onClick={resetProjectForm} className="px-4 py-2 border rounded-lg">Cancel</button>}
                <button type="submit" disabled={savingProject} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">{savingProject ? 'Saving...' : (editingId ? 'Update Project' : 'Create Project')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {selectedCategory === 'All' && selectedTech === 'All' && !searchTerm && (
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-8 h-8 text-yellow-500" />
            <h2 className="text-4xl font-black text-gray-900">Featured Projects</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured={project.id === 1} />
            ))}
          </div>
        </div>
      )}

      {/* All Projects Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-2">
              {selectedCategory === 'All' && selectedTech === 'All' && !searchTerm ? 'All Projects' : 'Search Results'}
            </h2>
            <p className="text-gray-600">
              Showing <span className="font-bold text-blue-600">{filteredProjects.length}</span> of {projects.length} projects
            </p>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-lg">
            <div className="text-gray-300 mb-6">
              <Search className="w-24 h-24 mx-auto" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">No projects found</h3>
            <p className="text-gray-500 mb-6 text-lg">Try adjusting your filters or search terms</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedTech('All');
              }}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white py-24 px-4 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-semibold">Let's Build Something Amazing</span>
          </div>
          
          <h2 className="text-5xl font-black mb-6 leading-tight">
            Ready to Transform Your Vision <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Into Reality?
            </span>
          </h2>
          
          <p className="text-2xl text-blue-100 mb-10 leading-relaxed max-w-3xl mx-auto">
            Join the ranks of successful businesses that have partnered with us. Let's create your success story together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group bg-white text-blue-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-2xl hover:shadow-3xl hover:scale-105 flex items-center justify-center gap-3">
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center gap-3">
              <Calendar className="w-5 h-5" />
              Schedule Consultation
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl font-black mb-2">100%</div>
              <div className="text-blue-200 text-sm">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black mb-2">24/7</div>
              <div className="text-blue-200 text-sm">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black mb-2">5+</div>
              <div className="text-blue-200 text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black mb-2">∞</div>
              <div className="text-blue-200 text-sm">Innovation Mindset</div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
};

export default ProjectsPage;