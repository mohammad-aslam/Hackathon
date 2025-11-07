import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Menu, X, ChevronRight, Star, ArrowRight, Code, Brain, Cloud, Zap, Sparkles, Shield, Database, Smartphone, TrendingUp, CheckCircle, LogOut } from 'lucide-react';
import { authService } from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  // Removed handleLogout since we handle it in Navbar now
  const phrases = [
    "Smart Automation",
    "AI Solutions",
    "Next-Gen Web Apps",
    "Cloud Innovation",
    "Digital Transformation"
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechVision Inc.",
      image: "https://i.pravatar.cc/150?img=1",
      text: "Mastersolis transformed our business with their cutting-edge AI solutions. The team's expertise and dedication exceeded our expectations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "CTO, DataFlow Systems",
      image: "https://i.pravatar.cc/150?img=33",
      text: "Outstanding service! Their cloud infrastructure implementation was seamless and has significantly improved our operational efficiency.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "Founder, StartupHub",
      image: "https://i.pravatar.cc/150?img=5",
      text: "Working with Mastersolis was a game-changer. Their innovative approach and technical prowess helped us scale rapidly.",
      rating: 5
    }
  ];

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description: "Custom web applications built with modern frameworks, optimized for performance and scalability.",
      color: "from-blue-400 to-blue-600",
      bgColor: "bg-blue-50",
      tags: ["React", "Next.js", "Node.js"],
      details: {
        overview: "We create stunning, high-performance web applications tailored to your business needs using cutting-edge technologies.",
        features: [
          "Responsive design for all devices",
          "Modern frameworks (React, Next.js, Vue)",
          "SEO optimization & fast loading",
          "Progressive Web Apps (PWA)",
          "E-commerce solutions",
          "Content Management Systems"
        ],
        technologies: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"]
      }
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Integration",
      description: "Intelligent automation and machine learning solutions that drive business growth and efficiency.",
      color: "from-purple-400 to-purple-600",
      bgColor: "bg-purple-50",
      tags: ["TensorFlow", "OpenAI", "Python"],
      details: {
        overview: "Harness the power of artificial intelligence to automate processes, gain insights, and make data-driven decisions.",
        features: [
          "Machine Learning models",
          "Natural Language Processing",
          "Computer Vision solutions",
          "Predictive Analytics",
          "Chatbots & Virtual Assistants",
          "AI-powered automation"
        ],
        technologies: ["TensorFlow", "PyTorch", "OpenAI", "Hugging Face", "Python"]
      }
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for enhanced reliability and performance.",
      color: "from-cyan-400 to-cyan-600",
      bgColor: "bg-cyan-50",
      tags: ["AWS", "Azure", "Docker"],
      details: {
        overview: "Build robust, scalable infrastructure with our comprehensive cloud services. Migrate, optimize, and secure your applications.",
        features: [
          "Cloud architecture design",
          "AWS, Azure, GCP expertise",
          "DevOps & CI/CD pipelines",
          "Serverless computing",
          "Cloud migration services",
          "Infrastructure as Code"
        ],
        technologies: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform"]
      }
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications with seamless user experiences.",
      color: "from-pink-400 to-pink-600",
      bgColor: "bg-pink-50",
      tags: ["React Native", "Flutter", "Swift"],
      details: {
        overview: "Create powerful mobile applications that engage users and drive business results across iOS and Android platforms.",
        features: [
          "iOS & Android development",
          "Cross-platform solutions",
          "UI/UX design excellence",
          "App Store optimization",
          "Push notifications",
          "Offline functionality"
        ],
        technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"]
      }
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect your digital assets and data.",
      color: "from-emerald-400 to-emerald-600",
      bgColor: "bg-emerald-50",
      tags: ["Zero Trust", "Encryption", "SIEM"],
      details: {
        overview: "Safeguard your business with enterprise-grade security solutions, threat detection, and compliance management.",
        features: [
          "Security audits & assessments",
          "Penetration testing",
          "Data encryption",
          "Compliance management",
          "Incident response",
          "Security training"
        ],
        technologies: ["Zero Trust", "SIEM", "WAF", "Encryption", "IAM"]
      }
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Data Analytics",
      description: "Transform raw data into actionable insights with advanced analytics solutions.",
      color: "from-orange-400 to-orange-600",
      bgColor: "bg-orange-50",
      tags: ["Power BI", "SQL", "Spark"],
      details: {
        overview: "Unlock the power of your data with comprehensive analytics, visualization, and business intelligence solutions.",
        features: [
          "Business Intelligence dashboards",
          "Data warehousing",
          "Real-time analytics",
          "Data visualization",
          "Predictive modeling",
          "Big Data processing"
        ],
        technologies: ["Power BI", "Tableau", "SQL", "Apache Spark", "MongoDB"]
      }
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    const phraseInterval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 3000);

    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(phraseInterval);
      clearInterval(testimonialInterval);
    };
  }, []);

  const ServiceModal = ({ service, onClose }) => {
    useEffect(() => {
      const handleEsc = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleEsc);
      return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn" onClick={onClose}>
        <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slideUp" onClick={(e) => e.stopPropagation()}>
          <div className={`bg-gradient-to-r ${service.color} p-8 text-white rounded-t-3xl relative overflow-hidden`}>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '30px 30px'
              }}></div>
            </div>
            
            <div className="relative flex justify-between items-start">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-3xl font-bold">{service.title}</h3>
                </div>
              </div>
              <button onClick={onClose} className="text-white hover:bg-white/20 p-2 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="p-8">
            <div className="mb-6">
              <p className="text-gray-700 text-lg leading-relaxed">{service.details.overview}</p>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 mb-6">
              <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-blue-600" />
                What We Offer
              </h4>
              <div className="space-y-2">
                {service.details.features.slice(0, 4).map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button className={`flex-1 bg-gradient-to-r ${service.color} text-white py-3 rounded-full font-semibold hover:shadow-xl transition-all hover:scale-105`}>
                Get Started
              </button>
              <button onClick={onClose} className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-full font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all">
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
  {/* Navbar moved to `components/Navbar.js` and is rendered centrally (App.js) */}

      {/* Hero Section with Enhanced Banner */}
      <section id="home" className="pt-20 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Enhanced Banner Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/85 to-pink-900/90 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80" 
            alt="Technology Innovation Banner"
            className="w-full h-full object-cover transition-transform duration-100"
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          />
          {/* Animated overlay pattern */}
          <div className="absolute inset-0 z-10 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '50px 50px',
              animation: 'slidePattern 20s linear infinite'
            }}></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto relative z-20">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block mb-6 mt-12">
              <span className="bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm font-medium border border-white/30">
                🚀 Leading Tech Innovation Since 2020
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-2xl">
              Empowering Businesses with
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300">
                AI and Innovation
              </span>
            </h1>

            {/* Dynamic AI Text */}
            <div className="h-20 mb-8 flex items-center justify-center">
              <div className="bg-white/20 backdrop-blur-md shadow-2xl border border-white/30 rounded-2xl px-8 py-4 inline-flex items-center space-x-3">
                <Brain className="w-6 h-6 text-blue-300 animate-pulse" />
                <span className="text-sm text-white/90 font-medium">AI-Powered:</span>
                <span className="text-2xl md:text-3xl font-bold text-white transition-all duration-500">
                  {phrases[currentPhrase]}
                </span>
              </div>
            </div>

            <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
              Transform your business with cutting-edge technology solutions. We deliver intelligent automation, 
              scalable web applications, and innovative cloud infrastructure.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#services" className="group bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all flex items-center space-x-2 hover:scale-105">
                <span>Explore Our Services</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="group bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all flex items-center space-x-2">
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto">
              {[
                { value: "150+", label: "Projects Delivered", icon: <TrendingUp className="w-6 h-6" /> },
                { value: "50+", label: "Happy Clients", icon: <Sparkles className="w-6 h-6" /> },
                { value: "98%", label: "Success Rate", icon: <CheckCircle className="w-6 h-6" /> },
                { value: "24/7", label: "Support", icon: <Shield className="w-6 h-6" /> }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover:bg-white/30 hover:scale-105 transition-all">
                  <div className="text-blue-300 mb-2 flex justify-center">{stat.icon}</div>
                  <div className="text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/80 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Enhanced with 3 Cards Per Row */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="group relative bg-white rounded-3xl p-8 transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 cursor-pointer"
                style={{
                  animation: `float ${3 + idx * 0.5}s ease-in-out infinite`,
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                }}
                onMouseEnter={(e) => {
                  const shadowColor = service.color.includes('blue') ? 'rgba(59, 130, 246, 0.5)' 
                    : service.color.includes('purple') ? 'rgba(139, 92, 246, 0.5)'
                    : service.color.includes('cyan') ? 'rgba(6, 182, 212, 0.5)'
                    : service.color.includes('pink') ? 'rgba(236, 72, 153, 0.5)'
                    : service.color.includes('emerald') ? 'rgba(16, 185, 129, 0.5)'
                    : 'rgba(251, 146, 60, 0.5)';
                  e.currentTarget.style.boxShadow = `0 20px 40px -10px ${shadowColor}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
                }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform shadow-lg`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                
                {/* Technology Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <button 
                  onClick={() => setSelectedService(service)}
                  className="flex items-center text-blue-600 font-semibold hover:text-purple-600 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                </button>
                
                {/* Decorative gradient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity pointer-events-none`}></div>
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-20 rounded-3xl blur-xl transition-opacity pointer-events-none`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Modal */}
      {selectedService && (
        <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
      )}

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              What Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-gray-600 text-lg">Trusted by industry leaders worldwide</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white shadow-xl border border-gray-200 rounded-3xl p-8 md:p-12 transition-all duration-500">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img 
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-24 h-24 rounded-full border-4 border-blue-100 shadow-xl"
                />
                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-3">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-lg text-gray-700 mb-4 italic leading-relaxed">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <div>
                    <div className="font-bold text-xl text-gray-900">{testimonials[currentTestimonial].name}</div>
                    <div className="text-blue-600 font-medium">{testimonials[currentTestimonial].role}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`h-3 rounded-full transition-all ${
                    idx === currentTestimonial 
                      ? 'bg-blue-600 w-8' 
                      : 'bg-gray-300 w-3 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-500 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-50 mb-10 leading-relaxed">
            Let's build something extraordinary together. Get in touch with our team today.
          </p>
          <a href="#contact" className="inline-flex items-center space-x-2 bg-white text-blue-600 px-10 py-5 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all">
            <span>Start Your Project</span>
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Mastersolis</h3>
                  <p className="text-xs text-gray-400">Infotech</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering businesses with cutting-edge technology solutions.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <a href="#about" className="block hover:text-blue-400 transition-colors">About Us</a>
                <a href="#services" className="block hover:text-blue-400 transition-colors">Services</a>
                <a href="#portfolio" className="block hover:text-blue-400 transition-colors">Portfolio</a>
                <a href="#careers" className="block hover:text-blue-400 transition-colors">Careers</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <a href="#" className="block hover:text-blue-400 transition-colors">Web Development</a>
                <a href="#" className="block hover:text-blue-400 transition-colors">AI Integration</a>
                <a href="#" className="block hover:text-blue-400 transition-colors">Cloud Solutions</a>
                <a href="#" className="block hover:text-blue-400 transition-colors">Consulting</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-400 text-sm">
                <p>Email: info@mastersolis.com</p>
                <p>Phone: +1 (555) 123-4567</p>
                <div className="flex space-x-4 mt-4">
                  <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                    <span className="text-xs">𝕏</span>
                  </a>
                  <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                    <span className="text-xs">in</span>
                  </a>
                  <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                    <span className="text-xs">f</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Mastersolis Infotech. All rights reserved. | Powered by AI Innovation</p>
          </div>
        </div>
      </footer>

      {/* Floating AI Chatbot */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50">
        <Brain className="w-8 h-8 animate-pulse" />
      </button>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes slidePattern {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
