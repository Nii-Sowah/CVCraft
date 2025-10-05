import React, { useState } from 'react';
import { FileText, Download, Eye, Save, Sparkles, Upload, Plus, Trash2, GripVertical, CheckCircle, AlertCircle } from 'lucide-react';

const CVBuilderApp = () => {
  const [activeSection, setActiveSection] = useState('personal');
  const [showPreview, setShowPreview] = useState(false);
  const [atsScore, setAtsScore] = useState(78);
  const [aiSuggestion, setAiSuggestion] = useState(true);

  const [cvData, setCvData] = useState({
    personal: {
      name: 'John Anderson',
      title: 'Senior Product Manager',
      email: 'john.anderson@email.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/johnanderson'
    },
    summary: 'Results-driven Product Manager with 8+ years of experience leading cross-functional teams to deliver innovative products.',
    experience: [
      {
        title: 'Senior Product Manager',
        company: 'TechCorp Inc.',
        location: 'San Francisco, CA',
        startDate: 'Jan 2020',
        endDate: 'Present',
        description: '• Led product strategy for SaaS platform serving 50,000+ users\n• Increased user engagement by 40% through data-driven feature prioritization\n• Managed team of 5 product designers and engineers'
      }
    ],
    education: [
      {
        degree: 'MBA',
        school: 'Stanford University',
        location: 'Stanford, CA',
        year: '2019'
      }
    ],
    skills: ['Product Strategy', 'Agile/Scrum', 'User Research', 'Data Analysis', 'SQL', 'Roadmap Planning']
  });

  const sections = [
    { id: 'personal', label: 'Personal Info', icon: '👤' },
    { id: 'summary', label: 'Summary', icon: '📝' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'skills', label: 'Skills', icon: '⚡' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">My Resume</h1>
                  <p className="text-sm text-gray-500">Last saved: 2 minutes ago</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* ATS Score */}
              <div className="flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-xs text-gray-600">ATS Score</p>
                  <p className="text-lg font-bold text-green-600">{atsScore}/100</p>
                </div>
              </div>
              
              <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
                <Eye className="w-5 h-5" />
                <span className="hidden md:inline">Preview</span>
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                <Download className="w-5 h-5" />
                <span className="hidden md:inline">Download PDF</span>
              </button>
              
              <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:opacity-90 transition">
                <Sparkles className="w-5 h-5" />
                <span className="hidden md:inline">AI Optimize</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r overflow-y-auto">
          <div className="p-4 space-y-2">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  activeSection === section.id
                    ? 'bg-purple-50 text-purple-700 font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl">{section.icon}</span>
                <span>{section.label}</span>
              </button>
            ))}
          </div>

          <div className="p-4 border-t">
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-purple-900 text-sm mb-1">AI Tips</h3>
                  <p className="text-xs text-purple-700">Use action verbs and quantify your achievements for better ATS scores.</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Editor */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-4xl mx-auto p-8">
            {/* Personal Info Section */}
            {activeSection === 'personal' && (
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h2>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={cvData.personal.name}
                      onChange={(e) => setCvData({...cvData, personal: {...cvData.personal, name: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Professional Title</label>
                    <input
                      type="text"
                      value={cvData.personal.title}
                      onChange={(e) => setCvData({...cvData, personal: {...cvData.personal, title: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Product Manager"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={cvData.personal.email}
                      onChange={(e) => setCvData({...cvData, personal: {...cvData.personal, email: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="john@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={cvData.personal.phone}
                      onChange={(e) => setCvData({...cvData, personal: {...cvData.personal, phone: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                    <input
                      type="text"
                      value={cvData.personal.location}
                      onChange={(e) => setCvData({...cvData, personal: {...cvData.personal, location: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="San Francisco, CA"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">LinkedIn</label>
                    <input
                      type="text"
                      value={cvData.personal.linkedin}
                      onChange={(e) => setCvData({...cvData, personal: {...cvData.personal, linkedin: e.target.value}})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="linkedin.com/in/yourname"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Summary Section */}
            {activeSection === 'summary' && (
              <div className="bg-white rounded-xl shadow-sm p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Professional Summary</h2>
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition text-sm font-semibold">
                    <Sparkles className="w-4 h-4" />
                    AI Improve
                  </button>
                </div>
                
                <textarea
                  value={cvData.summary}
                  onChange={(e) => setCvData({...cvData, summary: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  rows="6"
                  placeholder="Write a compelling summary that highlights your key achievements and skills..."
                />
                
                {aiSuggestion && (
                  <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-blue-900 text-sm mb-2">AI Suggestion</h4>
                        <p className="text-sm text-blue-800 mb-3">
                          "Results-driven Product Manager with 8+ years of experience leading cross-functional teams to deliver innovative SaaS products. Proven track record of increasing user engagement by 40% through data-driven decision making and agile methodologies."
                        </p>
                        <div className="flex gap-2">
                          <button className="text-xs px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                            Apply Suggestion
                          </button>
                          <button className="text-xs px-3 py-1.5 bg-white text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition">
                            Generate Another
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Experience Section */}
            {activeSection === 'experience' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Work Experience</h2>
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                    <Plus className="w-5 h-5" />
                    Add Experience
                  </button>
                </div>

                {cvData.experience.map((exp, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-sm p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-start gap-3">
                        <GripVertical className="w-5 h-5 text-gray-400 mt-1 cursor-move" />
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">Experience #{idx + 1}</h3>
                        </div>
                      </div>
                      <button className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="col-span-2">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Job Title</label>
                        <input
                          type="text"
                          value={exp.title}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Senior Product Manager"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
                        <input
                          type="text"
                          value={exp.company}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="TechCorp Inc."
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                        <input
                          type="text"
                          value={exp.location}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="San Francisco, CA"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Jan 2020"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">End Date</label>
                        <input
                          type="text"
                          value={exp.endDate}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Present"
                        />
                      </div>

                      <div className="col-span-2">
                        <div className="flex items-center justify-between mb-2">
                          <label className="block text-sm font-semibold text-gray-700">Description & Achievements</label>
                          <button className="flex items-center gap-1 text-xs px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition font-semibold">
                            <Sparkles className="w-3 h-3" />
                            AI Enhance
                          </button>
                        </div>
                        <textarea
                          value={exp.description}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none font-mono text-sm"
                          rows="6"
                          placeholder="• Led product strategy for..."
                        />
                        <p className="text-xs text-gray-500 mt-2">💡 Tip: Start with action verbs and include metrics (e.g., "Increased sales by 40%")</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Education Section */}
            {activeSection === 'education' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Education</h2>
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                    <Plus className="w-5 h-5" />
                    Add Education
                  </button>
                </div>

                {cvData.education.map((edu, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-sm p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-start gap-3">
                        <GripVertical className="w-5 h-5 text-gray-400 mt-1 cursor-move" />
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">Education #{idx + 1}</h3>
                        </div>
                      </div>
                      <button className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Degree</label>
                        <input
                          type="text"
                          value={edu.degree}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="MBA"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">School</label>
                        <input
                          type="text"
                          value={edu.school}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Stanford University"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                        <input
                          type="text"
                          value={edu.location}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Stanford, CA"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Graduation Year</label>
                        <input
                          type="text"
                          value={edu.year}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="2019"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills Section */}
            {activeSection === 'skills' && (
              <div className="bg-white rounded-xl shadow-sm p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Skills</h2>
                  <button className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition text-sm font-semibold">
                    <Upload className="w-4 h-4" />
                    Import from LinkedIn
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  {cvData.skills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-lg">
                      <span className="font-medium">{skill}</span>
                      <button className="hover:bg-purple-200 rounded-full p-0.5 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Add a skill (e.g., Project Management)"
                  />
                  <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-semibold">
                    Add
                  </button>
                </div>

                <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-yellow-900 text-sm mb-1">ATS Recommendation</h4>
                      <p className="text-sm text-yellow-800 mb-2">Consider adding these trending skills for Product Managers:</p>
                      <div className="flex flex-wrap gap-2">
                        {['API Integration', 'A/B Testing', 'Product Analytics'].map(skill => (
                          <button key={skill} className="text-xs px-3 py-1.5 bg-white text-yellow-700 border border-yellow-300 rounded-lg hover:bg-yellow-50 transition">
                            + {skill}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* Live Preview Sidebar */}
        <aside className="w-96 bg-white border-l overflow-y-auto hidden xl:block">
          <div className="sticky top-0 bg-white border-b p-4 z-10">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Live Preview
            </h3>
          </div>
          <div className="p-6 bg-gray-50">
            <div className="bg-white rounded-lg shadow-lg p-8 text-sm" style={{fontFamily: 'Georgia, serif'}}>
              <div className="text-center mb-6 pb-6 border-b-2 border-gray-300">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{cvData.personal.name}</h1>
                <p className="text-lg text-gray-600 mb-3">{cvData.personal.title}</p>
                <div className="text-xs text-gray-500 space-y-1">
                  <p>{cvData.personal.email} • {cvData.personal.phone}</p>
                  <p>{cvData.personal.location} • {cvData.personal.linkedin}</p>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 pb-2 border-b border-gray-300">Professional Summary</h2>
                <p className="text-gray-700 leading-relaxed">{cvData.summary}</p>
              </div>

              <div className="mb-6">
                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 pb-2 border-b border-gray-300">Experience</h2>
                {cvData.experience.map((exp, idx) => (
                  <div key={idx} className="mb-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-900">{exp.title}</h3>
                      <span className="text-xs text-gray-600 whitespace-nowrap ml-2">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <p className="text-gray-600 text-xs mb-2">{exp.company} • {exp.location}</p>
                    <div className="text-gray-700 whitespace-pre-line text-xs leading-relaxed">{exp.description}</div>
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 pb-2 border-b border-gray-300">Education</h2>
                {cvData.education.map((edu, idx) => (
                  <div key={idx} className="mb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                        <p className="text-gray-600 text-xs">{edu.school} • {edu.location}</p>
                      </div>
                      <span className="text-xs text-gray-600">{edu.year}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-3 pb-2 border-b border-gray-300">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {cvData.skills.map((skill, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CVBuilderApp;