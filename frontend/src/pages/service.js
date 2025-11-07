import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Brain, Code2, Cloud, TrendingUp, ArrowRight, MessageCircle, X, Send, CheckCircle2, Award, Users, Target, Zap } from 'lucide-react';
import { contentService } from '../services/api';

export default function MastersolisServices() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Hello! How can I assist you today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', service: '', message: ''
  });

  // Local static fallback services (kept for design/demo)
  const services = [
    {
      icon: <Brain className="w-16 h-16" />,
      title: 'AI & Machine Learning',
      description: 'Transform your business with intelligent automation and predictive analytics. Our AI solutions deliver measurable ROI through advanced algorithms and deep learning technologies.',
      features: [
        'Custom ML model development and deployment',
        'Natural language processing and intelligent chatbots',
        'Computer vision and image recognition systems',
        'Predictive analytics and business intelligence'
      ],
      color: 'from-blue-600 to-indigo-700'
    },
    {
      icon: <Code2 className="w-16 h-16" />,
      title: 'Enterprise Web Development',
      description: 'Build scalable, high-performance web applications engineered for enterprise demands. Our solutions combine cutting-edge technology with robust architecture.',
      features: [
        'Enterprise application development and integration',
        'Progressive web applications (PWA)',
        'E-commerce and marketplace platforms',
        'Microservices architecture and API development'
      ],
      color: 'from-indigo-600 to-purple-700'
    },
    {
      icon: <Cloud className="w-16 h-16" />,
      title: 'Cloud Infrastructure',
      description: 'Modernize your IT infrastructure with enterprise-grade cloud solutions. We deliver secure, scalable, and cost-effective cloud transformations.',
      features: [
        'Cloud migration strategy and execution',
        'Multi-cloud and hybrid cloud architecture',
        'DevOps automation and CI/CD pipelines',
        'Cloud security and compliance management'
      ],
      color: 'from-blue-700 to-cyan-600'
    },
    {
      icon: <TrendingUp className="w-16 h-16" />,
      title: 'Digital Transformation',
      description: 'Reimagine your business for the digital age. Our strategic consulting and implementation services drive innovation and competitive advantage.',
      features: [
        'Business process optimization and automation',
        'Legacy system modernization and migration',
        'Digital strategy and roadmap development',
        'Change management and organizational training'
      ],
      color: 'from-purple-600 to-pink-700'
    }
  ];

  const [remoteServices, setRemoteServices] = useState(null);
  // Services loaded from backend (preferred) and admin state
  const [servicesData, setServicesData] = useState([]);
  const [loadingServices, setLoadingServices] = useState(false);
  const [servicesError, setServicesError] = useState('');

  // Admin form state
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const [editingId, setEditingId] = useState(null);
  const [svcTitle, setSvcTitle] = useState('');
  const [svcDescription, setSvcDescription] = useState('');
  const [svcFeatures, setSvcFeatures] = useState(''); // comma separated
  const [svcColor, setSvcColor] = useState('from-blue-600 to-indigo-700');
  const [svcImage, setSvcImage] = useState('');
  const [savingService, setSavingService] = useState(false);

  const fetchServices = async () => {
    setLoadingServices(true);
    setServicesError('');
    try {
      const data = await contentService.getServices();
      const normalized = (data || []).map(s => ({
        ...s,
        id: s.id || (s._id ? String(s._id) : undefined),
        title: s.title || s.name || 'Service',
        description: s.description || '',
        features: Array.isArray(s.features) ? s.features : (s.features ? s.features.split(',').map(x=>x.trim()) : []),
        color: s.color || 'from-blue-600 to-indigo-700',
        image: s.image || ''
      }));
      setServicesData(normalized);
    } catch (err) {
      console.error('Failed to load services from API', err);
      setServicesError(err.response?.data?.detail || err.message || 'Failed to load services');
    } finally {
      setLoadingServices(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    fetchServices();
    return () => { mounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Admin handlers
  const resetServiceForm = () => {
    setEditingId(null);
    setSvcTitle('');
    setSvcDescription('');
    setSvcFeatures('');
    setSvcColor('from-blue-600 to-indigo-700');
    setSvcImage('');
  };

  const handleEditService = (svc) => {
    setEditingId(svc.id);
    setSvcTitle(svc.title || '');
    setSvcDescription(svc.description || '');
    setSvcFeatures((svc.features || []).join(', '));
    setSvcColor(svc.color || 'from-blue-600 to-indigo-700');
    setSvcImage(svc.image || '');
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Delete this service? This action cannot be undone.')) return;
    try {
      await contentService.deleteService(id);
      await fetchServices();
    } catch (err) {
      setServicesError(err.response?.data?.detail || err.message || 'Delete failed');
    }
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    setSavingService(true);
    try {
      const payload = {
        title: svcTitle,
        description: svcDescription,
        features: svcFeatures.split(',').map(s=>s.trim()).filter(Boolean),
        color: svcColor,
        image: svcImage,
      };
      if (editingId) {
        await contentService.updateService(editingId, payload);
      } else {
        await contentService.createService(payload);
      }
      resetServiceForm();
      await fetchServices();
    } catch (err) {
      setServicesError(err.response?.data?.detail || err.message || 'Save failed');
    } finally {
      setSavingService(false);
    }
  };

  const displayServices = (servicesData && servicesData.length) ? servicesData : services;

  const processSteps = [
    { 
      number: '01', 
      title: 'Discovery & Analysis', 
      description: 'Comprehensive assessment of your business objectives, technical requirements, and success metrics',
      icon: <Target className="w-8 h-8" />
    },
    { 
      number: '02', 
      title: 'Strategic Design', 
      description: 'Architecture planning and solution design aligned with industry best practices',
      icon: <Award className="w-8 h-8" />
    },
    { 
      number: '03', 
      title: 'Agile Development', 
      description: 'Iterative development with continuous feedback and quality assurance',
      icon: <Zap className="w-8 h-8" />
    },
    { 
      number: '04', 
      title: 'Deployment', 
      description: 'Seamless integration and rollout with minimal disruption to operations',
      icon: <Cloud className="w-8 h-8" />
    },
    { 
      number: '05', 
      title: 'Support & Optimization', 
      description: 'Ongoing monitoring, maintenance, and continuous improvement',
      icon: <Users className="w-8 h-8" />
    }
  ];

  const technologies = [
    { name: 'Python', category: 'Backend' },
    { name: 'React', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Azure', category: 'Cloud' },
    { name: 'TensorFlow', category: 'AI/ML' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'TypeScript', category: 'Frontend' },
    { name: 'GraphQL', category: 'API' }
  ];

  const stats = [
    { value: '500+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '50+', label: 'Enterprise Clients' },
    { value: '15+', label: 'Years Experience' }
  ];

  const handleChatSend = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, 
        { type: 'user', text: chatInput },
        { type: 'bot', text: 'Thank you for your inquiry. Our team will provide you with detailed information shortly.' }
      ]);
      setChatInput('');
    }
  };

  const handleFormSubmit = () => {
    if (formData.name && formData.email && formData.service && formData.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: '', email: '', company: '', service: '', message: '' });
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen bg-white">


      {/* Hero Section */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-8 justify-center">
            <Brain className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Services</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-blue-700 bg-clip-text text-transparent">
            Transform Your Business with Intelligent Solutions
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
            Partner with industry leaders in AI, cloud computing, and digital transformation. We deliver enterprise-grade solutions that drive measurable business outcomes.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/contact" className="bg-blue-600 text-white px-5 py-3 rounded-md font-semibold">Get in touch</Link>
            <a href="#services" className="text-blue-600 underline">Explore services</a>
          </div>
        </div>
      </section>

      {/* AI Enhancement Badge */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-y border-blue-100 py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <p className="text-sm font-semibold text-gray-700">
              AI-Enhanced Content: Service descriptions optimized using advanced machine learning
            </p>
          </div>
        </div>
      </div>

          {/* Admin Service Form (only for admins) */}
          {isAdmin && (
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold mb-4">{editingId ? 'Edit Service' : 'Create New Service'}</h3>
                <form onSubmit={handleServiceSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input value={svcTitle} onChange={(e)=>setSvcTitle(e.target.value)} placeholder="Service title" className="col-span-2 px-4 py-3 border rounded-lg" required />
                  <textarea value={svcDescription} onChange={(e)=>setSvcDescription(e.target.value)} placeholder="Short description" rows={3} className="col-span-2 px-4 py-3 border rounded-lg" />
                  <input value={svcFeatures} onChange={(e)=>setSvcFeatures(e.target.value)} placeholder="Features (comma separated)" className="col-span-2 px-4 py-3 border rounded-lg" />
                  <input value={svcColor} onChange={(e)=>setSvcColor(e.target.value)} placeholder="Gradient classes (e.g. from-blue-600 to-indigo-700)" className="px-4 py-3 border rounded-lg" />
                  <input value={svcImage} onChange={(e)=>setSvcImage(e.target.value)} placeholder="Image URL (optional)" className="px-4 py-3 border rounded-lg" />
                  <div className="flex items-center gap-3 justify-end">
                    {editingId && <button type="button" onClick={resetServiceForm} className="px-4 py-2 border rounded-lg">Cancel</button>}
                    <button type="submit" disabled={savingService} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">{savingService ? 'Saving...' : (editingId ? 'Update Service' : 'Create Service')}</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Main Services Section */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Technology Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              End-to-end solutions designed to accelerate innovation and deliver competitive advantage 
              across your entire technology ecosystem
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {displayServices.map((service, idx) => (
              <div key={service.id || idx} className="group relative bg-white border-2 border-gray-200 hover:border-blue-600 transition-all duration-300 overflow-hidden">
                <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${service.color}`}></div>
                <div className="p-10">
                  <div className={`text-blue-600 mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                    {/* If backend provided image, show it; otherwise fallback to placeholder icon */}
                    {service.image ? (
                      <img src={service.image} alt={service.title} className="w-16 h-16 object-cover rounded-md" />
                    ) : (
                      service.icon
                    )}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-4 mb-8">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5 mr-3 flex-shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                        </div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className="text-blue-600 font-bold text-lg hover:text-blue-800 inline-flex items-center group">
                    Learn More
                    <ArrowRight className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" />
                  </button>
                  {isAdmin && (
                    <div className="mt-6 flex justify-end gap-3">
                      <button onClick={(e)=>{ e.stopPropagation(); handleEditService(service); }} className="px-3 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2">Edit</button>
                      <button onClick={(e)=>{ e.stopPropagation(); handleDeleteService(service.id); }} className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors border border-red-100">Delete</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Proven Methodology</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic, results-driven approach refined through hundreds of successful enterprise deployments
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="text-blue-600 mb-4">
                  {step.icon}
                </div>
                <div className="text-5xl font-bold text-blue-600 mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Enterprise Technology Stack</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leveraging the most advanced and reliable technologies trusted by Fortune 500 companies
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {technologies.map((tech, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 hover:border-blue-600 p-6 text-center hover:shadow-lg transition-all duration-300">
                <div className="text-2xl font-bold text-gray-900 mb-2">{tech.name}</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wide">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-700 to-purple-800 text-white py-20 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start space-x-6">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
              <Brain className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-6">AI-Generated Strategic Recommendations</h3>
              <div className="space-y-5">
                <div className="flex items-start bg-white/10 backdrop-blur-sm border border-white/20 p-5">
                  <CheckCircle2 className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-lg mb-1">AI Integration Priority</p>
                    <p className="text-gray-100">Organizations implementing AI solutions are seeing 35-40% improvement in operational efficiency. Prioritize AI adoption to maintain competitive positioning.</p>
                  </div>
                </div>
                <div className="flex items-start bg-white/10 backdrop-blur-sm border border-white/20 p-5">
                  <CheckCircle2 className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-lg mb-1">Cloud-Native Architecture</p>
                    <p className="text-gray-100">Migrate to cloud-native infrastructure to achieve 60% cost reduction and 10x scalability improvements with enterprise-grade security.</p>
                  </div>
                </div>
                <div className="flex items-start bg-white/10 backdrop-blur-sm border border-white/20 p-5">
                  <CheckCircle2 className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-lg mb-1">Digital Process Automation</p>
                    <p className="text-gray-100">Implement intelligent automation to eliminate manual workflows, reducing operational costs by up to 45% while improving accuracy.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Schedule Your Consultation
            </h2>
            <p className="text-xl text-gray-600">
              Connect with our technology experts to discuss your business objectives and explore tailored solutions
            </p>
          </div>
          
          {formSubmitted ? (
            <div className="bg-white border-4 border-green-600 shadow-xl p-16 text-center">
              <CheckCircle2 className="w-20 h-20 text-green-600 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Request Submitted Successfully</h3>
              <p className="text-xl text-gray-600 mb-6">
                Thank you for your interest in Mastersolis Infotech. Our enterprise solutions team will contact you within 24 hours.
              </p>
              <p className="text-gray-500">Reference ID: MS-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
            </div>
          ) : (
            <div className="bg-white border-2 border-gray-200 shadow-xl p-10 lg:p-12">
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Full Name *</label>
                    <input 
                      type="text"
                      className="w-full px-5 py-4 border-2 border-gray-300 focus:border-blue-600 focus:outline-none text-lg"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Business Email *</label>
                    <input 
                      type="email"
                      className="w-full px-5 py-4 border-2 border-gray-300 focus:border-blue-600 focus:outline-none text-lg"
                      placeholder="john.doe@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Company Name</label>
                  <input 
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-300 focus:border-blue-600 focus:outline-none text-lg"
                    placeholder="Your Organization"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Service Interest *</label>
                  <select 
                    className="w-full px-5 py-4 border-2 border-gray-300 focus:border-blue-600 focus:outline-none text-lg"
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="">Select a service</option>
                    <option value="ai-ml">AI & Machine Learning</option>
                    <option value="web">Enterprise Web Development</option>
                    <option value="cloud">Cloud Infrastructure</option>
                    <option value="digital">Digital Transformation</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">Project Details *</label>
                  <textarea 
                    rows="6"
                    className="w-full px-5 py-4 border-2 border-gray-300 focus:border-blue-600 focus:outline-none resize-none text-lg"
                    placeholder="Please describe your project requirements, business objectives, and timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                
                <button 
                  onClick={handleFormSubmit}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8 py-5 text-xl font-bold hover:shadow-2xl transition-all"
                >
                  Request Consultation
                </button>
                
                <p className="text-sm text-gray-500 text-center leading-relaxed">
                  * Required fields. Your information is secured with enterprise-grade encryption. 
                  We respect your privacy and comply with GDPR and industry standards.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Chatbot Widget */}
      <div className="fixed bottom-8 right-8 z-50">
        {chatOpen ? (
          <div className="bg-white border-2 border-gray-300 shadow-2xl w-96 h-[550px] flex flex-col">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">AI Assistant</h4>
                  <p className="text-xs opacity-90">Available 24/7</p>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="hover:bg-white/20 p-2 transition">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-gray-50">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-5 py-3 ${
                    msg.type === 'user' 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white' 
                      : 'bg-white border-2 border-gray-200 text-gray-800'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-5 border-t-2 border-gray-200 bg-white">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border-2 border-gray-300 focus:border-blue-600 focus:outline-none"
                />
                <button 
                  onClick={handleChatSend}
                  className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-5 py-3 hover:shadow-lg transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setChatOpen(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-5 shadow-2xl hover:shadow-3xl transition-all"
          >
            <MessageCircle className="w-7 h-7" />
          </button>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <div>
                  <span className="text-xl font-bold">Mastersolis Infotech</span>
                  <p className="text-xs text-gray-400">Technology Excellence</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Empowering enterprises through innovative technology solutions and strategic digital transformation.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">AI & Machine Learning</a></li>
                <li><a href="#" className="hover:text-white transition">Web Development</a></li>
                <li><a href="#" className="hover:text-white transition">Cloud Infrastructure</a></li>
                <li><a href="#" className="hover:text-white transition">Digital Transformation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 Mastersolis Infotech. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}