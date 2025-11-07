import React, { useState } from 'react';
import { Target, Eye, Heart, Users, Award, TrendingUp, Zap, Code, Globe, Shield, Sparkles, ArrowRight, CheckCircle2, Star, Briefcase, GraduationCap, Linkedin, Twitter, Mail, Calendar, MapPin, Phone } from 'lucide-react';

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const stats = [
    { icon: Briefcase, value: '150+', label: 'Projects Completed', color: 'from-blue-500 to-cyan-500' },
    { icon: Users, value: '50+', label: 'Team Members', color: 'from-purple-500 to-pink-500' },
    { icon: Globe, value: '25+', label: 'Countries Served', color: 'from-orange-500 to-red-500' },
    { icon: Award, value: '15+', label: 'Industry Awards', color: 'from-green-500 to-emerald-500' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering solutions that exceed expectations and set new industry standards.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Embracing cutting-edge technologies and creative thinking to solve complex challenges with innovative solutions.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Building trust through transparency, honesty, and ethical practices in all our business relationships.',
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-50 to-red-50'
    },
    {
      icon: Heart,
      title: 'Collaboration',
      description: 'Fostering teamwork and partnerships to create synergies that drive success for our clients and team.',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50'
    }
  ];

  const timeline = [
    {
      year: '2019',
      title: 'Foundation',
      description: 'Mastersolis Infotech was founded with a vision to transform businesses through technology.',
      icon: Sparkles,
      color: 'blue'
    },
    {
      year: '2020',
      title: 'First Major Client',
      description: 'Secured our first enterprise client and delivered a game-changing AI solution.',
      icon: Award,
      color: 'purple'
    },
    {
      year: '2021',
      title: 'Team Expansion',
      description: 'Grew our team to 20+ talented professionals across multiple disciplines.',
      icon: Users,
      color: 'green'
    },
    {
      year: '2022',
      title: 'Global Reach',
      description: 'Expanded services internationally, serving clients across 15+ countries.',
      icon: Globe,
      color: 'orange'
    },
    {
      year: '2023',
      title: 'Industry Recognition',
      description: 'Received multiple awards for innovation and excellence in tech solutions.',
      icon: Star,
      color: 'pink'
    },
    {
      year: '2024',
      title: 'AI Revolution',
      description: 'Launched advanced AI-powered solutions, leading the next wave of innovation.',
      icon: Zap,
      color: 'cyan'
    }
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      department: 'Leadership',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      bio: 'Visionary leader with 15+ years in tech industry, passionate about AI and innovation.',
      linkedin: '#',
      twitter: '#',
      email: 'rajesh@mastersolis.com'
    },
    {
      name: 'Priya Sharma',
      role: 'CTO',
      department: 'Leadership',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      bio: 'Technology expert specializing in scalable architecture and cloud solutions.',
      linkedin: '#',
      twitter: '#',
      email: 'priya@mastersolis.com'
    },
    {
      name: 'Arjun Patel',
      role: 'Head of AI/ML',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      bio: 'AI researcher with PhD from MIT, leading our machine learning initiatives.',
      linkedin: '#',
      twitter: '#',
      email: 'arjun@mastersolis.com'
    },
    {
      name: 'Sneha Reddy',
      role: 'Lead UX Designer',
      department: 'Design',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      bio: 'Award-winning designer creating intuitive and beautiful user experiences.',
      linkedin: '#',
      twitter: '#',
      email: 'sneha@mastersolis.com'
    },
    {
      name: 'Vikram Singh',
      role: 'Senior Full Stack Developer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
      bio: 'Full-stack expert with passion for clean code and scalable systems.',
      linkedin: '#',
      twitter: '#',
      email: 'vikram@mastersolis.com'
    },
    {
      name: 'Anita Desai',
      role: 'Product Manager',
      department: 'Product',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
      bio: 'Strategic thinker transforming ideas into successful products.',
      linkedin: '#',
      twitter: '#',
      email: 'anita@mastersolis.com'
    },
    {
      name: 'Rahul Mehta',
      role: 'DevOps Engineer',
      department: 'Engineering',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
      bio: 'Infrastructure specialist ensuring reliable and efficient deployments.',
      linkedin: '#',
      twitter: '#',
      email: 'rahul@mastersolis.com'
    },
    {
      name: 'Kavya Iyer',
      role: 'Marketing Director',
      department: 'Marketing',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
      bio: 'Creative marketer building brands and driving growth strategies.',
      linkedin: '#',
      twitter: '#',
      email: 'kavya@mastersolis.com'
    }
  ];

  const certifications = [
    { name: 'ISO 9001:2015', description: 'Quality Management' },
    { name: 'ISO 27001', description: 'Information Security' },
    { name: 'AWS Advanced Partner', description: 'Cloud Services' },
    { name: 'Microsoft Gold Partner', description: 'Technology Solutions' }
  ];

  const departments = ['all', 'Leadership', 'Engineering', 'Design', 'Product', 'Marketing'];

  const filteredTeam = activeTab === 'all' ? team : team.filter(member => member.department === activeTab);

  const colorClasses = {
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    green: 'bg-green-500',
    orange: 'bg-orange-500',
    pink: 'bg-pink-500',
    cyan: 'bg-cyan-500'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 border border-blue-200 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-blue-700">About Us</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Transforming Ideas Into
            <br />
            Digital Excellence
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            We are a team of passionate innovators, dedicated to crafting cutting-edge technology solutions that drive business transformation and create lasting impact.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2">
              <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-4xl font-black text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission, Vision, Values */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Mission */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 border-2 border-blue-200 hover:border-blue-400 transition-all hover:shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gray-900">Our Mission</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              To empower businesses worldwide with innovative technology solutions that drive growth, efficiency, and digital transformation. We are committed to delivering excellence through cutting-edge AI, robust software development, and strategic consulting services.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-black text-gray-900">Our Vision</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              To be the global leader in technology innovation, recognized for our ability to transform complex challenges into elegant solutions. We envision a future where every business, regardless of size, has access to world-class technology that propels them forward.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-4">
              <Heart className="w-5 h-5 text-purple-600" />
              <span className="text-purple-600 font-semibold">Core Values</span>
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-4">What Drives Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our values are the foundation of everything we do, guiding our decisions and shaping our culture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="group rounded-2xl p-6 border-2 border-transparent hover:border-opacity-50 transition-all hover:shadow-xl hover:-translate-y-2" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.4))' }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-700 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="text-blue-600 font-semibold">Our Journey</span>
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-4">Growth Timeline</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to industry leadership - our story of innovation and growth.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-200 via-purple-200 to-pink-200" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Content */}
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
                        index % 2 === 0 ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                      }`}>
                        <item.icon className="w-4 h-4" />
                        <span className="font-bold">{item.year}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  {/* Center Icon */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full items-center justify-center shadow-xl z-10 border-4 border-white">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Spacer */}
                  <div className="hidden lg:block w-5/12" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-4">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">Meet Our Team</span>
          </div>
          <h2 className="text-5xl font-black text-gray-900 mb-4">The Minds Behind Innovation</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Our diverse team of experts brings together creativity, technical excellence, and passion for innovation.
          </p>

          {/* Department Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setActiveTab(dept)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === dept
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md hover:scale-105'
                }`}
              >
                {dept.charAt(0).toUpperCase() + dept.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredTeam.map((member, index) => (
            <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Social Links on Hover */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href={member.linkedin} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href={member.twitter} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href={`mailto:${member.email}`} className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-purple-600 hover:text-white transition-all">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3">
                  <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-xs font-semibold">
                    {member.department}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-purple-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Awards */}
      <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <Award className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-semibold">Recognition & Certification</span>
            </div>
            <h2 className="text-5xl font-black text-white mb-4">Industry Standards</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Our commitment to excellence is validated by industry-leading certifications and partnerships.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all hover:scale-105">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mb-4">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{cert.name}</h3>
                <p className="text-blue-200">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <Sparkles className="w-12 h-12 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-5xl font-black mb-6">Ready to Work Together?</h2>
            <p className="text-2xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Let's collaborate to turn your vision into reality. Join us in creating the future of technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group bg-white text-blue-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-2xl hover:scale-105 flex items-center justify-center gap-3">
                Join Our Team
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center gap-3">
                <Phone className="w-5 h-5" />
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;