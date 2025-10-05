import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PitchDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'CVCraft - Investor Pitch',
      component: (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl flex items-center justify-center mb-8">
            <span className="text-white text-5xl">📄</span>
          </div>
          <h1 className="text-7xl font-bold mb-6 text-purple-600">CVCraft</h1>
          <p className="text-3xl text-gray-700 mb-4">The CV Builder That Works Everywhere</p>
          <p className="text-xl text-gray-500 mb-12">AI-Powered Resume Creation with Browser Extension</p>
          <div className="flex gap-8 text-lg text-gray-600">
            <div>👥 10,000+ Users</div>
            <div>📈 87% Success Rate</div>
            <div>⭐ 4.9/5 Rating</div>
          </div>
        </div>
      )
    },
    {
      title: 'The Problem',
      component: (
        <div className="flex flex-col justify-center h-full px-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-12">The Resume Problem</h2>
          <div className="space-y-6">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
              <h3 className="text-2xl font-bold text-red-900 mb-3">75% of resumes never reach human eyes</h3>
              <p className="text-red-700 text-lg">Automated ATS systems reject most applications before anyone reads them</p>
            </div>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-xl">
              <h3 className="text-2xl font-bold text-orange-900 mb-3">Job seekers spend 6+ hours per resume</h3>
              <p className="text-orange-700 text-lg">Formatting and optimizing takes forever with traditional tools</p>
            </div>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl">
              <h3 className="text-2xl font-bold text-yellow-900 mb-3">Updates are painful and forgotten</h3>
              <p className="text-yellow-700 text-lg">No way to capture achievements instantly while browsing</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Our Solution',
      component: (
        <div className="flex flex-col justify-center h-full px-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-12">CVCraft: Your AI Career Assistant</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-2xl">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-3">Browser Extension</h3>
              <p className="text-purple-100 text-lg">Update your CV anywhere on the web instantly</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-2xl">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-2xl font-bold mb-3">AI Optimization</h3>
              <p className="text-blue-100 text-lg">Smart suggestions and ATS scoring</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-2xl">
              <div className="text-5xl mb-4">⏱️</div>
              <h3 className="text-2xl font-bold mb-3">2-Minute Creation</h3>
              <p className="text-green-100 text-lg">From blank to polished in under 2 minutes</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-8 rounded-2xl">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-2xl font-bold mb-3">Affordable Pricing</h3>
              <p className="text-orange-100 text-lg">70% cheaper than competitors at $6.99/mo</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Market Opportunity',
      component: (
        <div className="flex flex-col justify-center h-full px-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-12">Massive Market</h2>
          <div className="grid grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-6xl font-bold text-purple-600 mb-4">$2.3B</div>
              <p className="text-xl text-gray-700">Global Resume Market (2024)</p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-blue-600 mb-4">15%</div>
              <p className="text-xl text-gray-700">Annual Growth Rate</p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-green-600 mb-4">165M</div>
              <p className="text-xl text-gray-700">Active Job Seekers (US)</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-purple-50 rounded-xl p-6">
              <h4 className="font-bold text-purple-700 text-xl mb-2">Active Job Seekers</h4>
              <p className="text-gray-700">45M people searching annually</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h4 className="font-bold text-blue-700 text-xl mb-2">Career Changers</h4>
              <p className="text-gray-700">30M considering transitions</p>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h4 className="font-bold text-green-700 text-xl mb-2">Recent Graduates</h4>
              <p className="text-gray-700">4M need first resume</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-6">
              <h4 className="font-bold text-orange-700 text-xl mb-2">Universities</h4>
              <p className="text-gray-700">4,000+ institutions</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Business Model',
      component: (
        <div className="flex flex-col justify-center h-full px-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-10">Revenue Streams</h2>
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-gray-200">
              <h3 className="text-2xl font-bold text-gray-700 mb-3">Free</h3>
              <div className="text-4xl font-bold text-gray-400 mb-4">$0</div>
              <ul className="space-y-2 text-gray-600">
                <li>✓ 3 CVs total</li>
                <li>✓ Basic templates</li>
                <li>✓ PDF export</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-6 text-white transform scale-105 shadow-2xl">
              <div className="text-center mb-2">
                <span className="bg-yellow-400 text-purple-900 px-3 py-1 rounded-full text-xs font-bold">POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">Premium</h3>
              <div className="text-4xl font-bold mb-4">$6.99<span className="text-lg">/mo</span></div>
              <ul className="space-y-2">
                <li>✓ Unlimited CVs</li>
                <li>✓ AI suggestions</li>
                <li>✓ Browser extension</li>
                <li>✓ ATS optimization</li>
              </ul>
              <div className="mt-6 pt-4 border-t border-purple-400">
                <p className="font-bold">80% of Revenue</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-purple-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pro</h3>
              <div className="text-4xl font-bold text-purple-600 mb-4">$12.99<span className="text-lg">/mo</span></div>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Everything Plus</li>
                <li>✓ Unlimited AI</li>
                <li>✓ Job tracking</li>
                <li>✓ Priority support</li>
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-5">
              <h4 className="font-bold text-blue-900 mb-3">Unit Economics</h4>
              <div className="space-y-2 text-blue-800">
                <div className="flex justify-between">
                  <span>CAC:</span>
                  <span className="font-bold">$50-80</span>
                </div>
                <div className="flex justify-between">
                  <span>LTV:</span>
                  <span className="font-bold">$500+</span>
                </div>
                <div className="flex justify-between">
                  <span>Gross Margin:</span>
                  <span className="font-bold">85%</span>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-xl p-5">
              <h4 className="font-bold text-green-900 mb-3">Additional Revenue</h4>
              <ul className="space-y-1 text-green-800">
                <li>• University licenses</li>
                <li>• API access for job boards</li>
                <li>• Career consultations</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Financial Projections',
      component: (
        <div className="flex flex-col justify-center h-full px-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-10">5-Year Projections</h2>
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left p-4 font-bold">Metric</th>
                  <th className="text-right p-4 font-bold">Y1</th>
                  <th className="text-right p-4 font-bold">Y2</th>
                  <th className="text-right p-4 font-bold">Y3</th>
                  <th className="text-right p-4 font-bold">Y5</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4">Total Users</td>
                  <td className="text-right p-4">10K</td>
                  <td className="text-right p-4">50K</td>
                  <td className="text-right p-4">150K</td>
                  <td className="text-right p-4">1M</td>
                </tr>
                <tr className="border-b bg-purple-50">
                  <td className="p-4 font-semibold">Premium Subs</td>
                  <td className="text-right p-4">500</td>
                  <td className="text-right p-4">3K</td>
                  <td className="text-right p-4">12K</td>
                  <td className="text-right p-4">100K</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-4 font-bold text-lg">Revenue</td>
                  <td className="text-right p-4 font-bold text-green-700">$42K</td>
                  <td className="text-right p-4 font-bold text-green-700">$270K</td>
                  <td className="text-right p-4 font-bold text-green-700">$1.2M</td>
                  <td className="text-right p-4 font-bold text-green-700">$10.8M</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-red-50 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">$150K</div>
              <p className="text-red-900 font-semibold">Year 1 Investment</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-yellow-600 mb-2">18-24 Mo</div>
              <p className="text-yellow-900 font-semibold">Break-even</p>
            </div>
            <div className="bg-green-50 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">$50M+</div>
              <p className="text-green-900 font-semibold">Year 5 Valuation</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Competitive Advantage',
      component: (
        <div className="flex flex-col justify-center h-full px-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-10">Why We Win</h2>
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 text-left font-bold border">Feature</th>
                  <th className="p-3 text-center font-bold border bg-purple-50 text-purple-600">CVCraft</th>
                  <th className="p-3 text-center font-bold border">Resume.io</th>
                  <th className="p-3 text-center font-bold border">Zety</th>
                  <th className="p-3 text-center font-bold border">Canva</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 font-semibold border">Browser Extension</td>
                  <td className="p-3 text-center border bg-green-50 text-green-700 font-bold text-xl">✓</td>
                  <td className="p-3 text-center border text-red-500 text-xl">✗</td>
                  <td className="p-3 text-center border text-red-500 text-xl">✗</td>
                  <td className="p-3 text-center border text-red-500 text-xl">✗</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 font-semibold border">AI Content</td>
                  <td className="p-3 text-center border bg-green-50 text-green-700 font-bold text-xl">✓</td>
                  <td className="p-3 text-center border text-yellow-600">Limited</td>
                  <td className="p-3 text-center border text-green-700 text-xl">✓</td>
                  <td className="p-3 text-center border text-red-500 text-xl">✗</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold border">Job Tracking</td>
                  <td className="p-3 text-center border bg-green-50 text-green-700 font-bold text-xl">✓</td>
                  <td className="p-3 text-center border text-red-500 text-xl">✗</td>
                  <td className="p-3 text-center border text-red-500 text-xl">✗</td>
                  <td className="p-3 text-center border text-red-500 text-xl">✗</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="p-3 font-semibold border">Monthly Price</td>
                  <td className="p-3 text-center border bg-green-50 text-green-700 font-bold">$6.99</td>
                  <td className="p-3 text-center border text-red-600">$24.95</td>
                  <td className="p-3 text-center border text-red-600">$17.99</td>
                  <td className="p-3 text-center border">$12.99</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-purple-100 rounded-xl p-6 text-center">
              <div className="text-5xl font-bold text-purple-600 mb-2">70%</div>
              <p className="text-gray-700 font-semibold">Cheaper</p>
            </div>
            <div className="bg-blue-100 rounded-xl p-6 text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">Only</div>
              <p className="text-gray-700 font-semibold">Browser Extension</p>
            </div>
            <div className="bg-green-100 rounded-xl p-6 text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">All-in-1</div>
              <p className="text-gray-700 font-semibold">Complete Solution</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'The Ask',
      component: (
        <div className="flex flex-col items-center justify-center h-full text-center px-16">
          <h2 className="text-6xl font-bold text-gray-900 mb-8">The Ask</h2>
          <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-3xl p-12 mb-8 max-w-3xl">
            <div className="text-7xl font-bold mb-4">$500K</div>
            <p className="text-3xl mb-8">Seed Round</p>
            <div className="grid grid-cols-2 gap-6 text-left">
              <div className="bg-white bg-opacity-20 rounded-xl p-4">
                <p className="font-bold text-2xl mb-1">40%</p>
                <p className="text-sm">Product Development</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-xl p-4">
                <p className="font-bold text-2xl mb-1">35%</p>
                <p className="text-sm">Marketing & Growth</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-xl p-4">
                <p className="font-bold text-2xl mb-1">15%</p>
                <p className="text-sm">Team Expansion</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-xl p-4">
                <p className="font-bold text-2xl mb-1">10%</p>
                <p className="text-sm">Operations</p>
              </div>
            </div>
          </div>
          <div className="bg-green-50 rounded-2xl p-8 max-w-2xl">
            <h3 className="text-2xl font-bold text-green-900 mb-4">12-Month Milestones</h3>
            <ul className="text-left space-y-2 text-green-800 text-lg">
              <li>✓ Reach 50,000 total users</li>
              <li>✓ 3,000 premium subscribers</li>
              <li>✓ Launch mobile apps (iOS & Android)</li>
              <li>✓ Establish 10+ university partnerships</li>
              <li>✓ $250K ARR</li>
            </ul>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden" style={{height: '700px'}}>
          <div className="h-full p-12">
            {slides[currentSlide].component}
          </div>
        </div>
      </div>
      
      <div className="bg-white border-t py-6">
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 transition"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>
          
          <div className="flex items-center gap-4">
            <span className="text-gray-600 font-semibold">
              Slide {currentSlide + 1} of {slides.length}
            </span>
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-3 h-3 rounded-full transition ${
                    idx === currentSlide ? 'bg-purple-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 transition"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PitchDeck;