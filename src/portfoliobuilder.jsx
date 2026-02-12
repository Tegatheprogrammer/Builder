// PortfolioBuilder.jsx - Complete React Component
// Install dependencies: npm install lucide-react

import React, { useState } from 'react';
import { Palette, Code, Rocket, Download, Eye, Settings, User, Briefcase, Mail, Github } from 'lucide-react';

export default function PortfolioBuilder() {
  const [step, setStep] = useState(1);
  const [preview, setPreview] = useState('dark');
  const [formData, setFormData] = useState({
    name: 'John Doe',
    title: 'Full Stack Developer',
    bio: 'Passionate developer building amazing web experiences',
    email: 'john@example.com',
    github: 'johndoe',
    linkedin: 'johndoe'
  });

  const themes = [
    { id: 'dark', name: 'Dark Mode', bg: 'bg-black', text: 'text-white' },
    { id: 'light', name: 'Light Mode', bg: 'bg-white', text: 'text-black' },
    { id: 'minimal', name: 'Minimal', bg: 'bg-gray-50', text: 'text-gray-900' },
    { id: 'gradient', name: 'Gradient', bg: 'bg-gradient-to-br from-gray-900 to-gray-800', text: 'text-white' }
  ];

  const templates = [
    { id: 1, name: 'Modern', style: 'Clean and contemporary' },
    { id: 2, name: 'Creative', style: 'Bold and artistic' },
    { id: 3, name: 'Professional', style: 'Classic and elegant' },
    { id: 4, name: 'Minimal', style: 'Simple and focused' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generatePortfolio = () => {
    alert('Portfolio generated! In production, this would download your custom portfolio files.');
  };

  return (
    <div className="min-h-screen bg-stone-950 text-white font-mono">
      <header className="border-b border-stone-800 bg-stone-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-stone-800 rounded-lg flex items-center justify-center border border-stone-700">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Portfolio Builder</h1>
                <p className="text-xs text-gray-500">Create Your Portfolio in Minutes</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button className="text-sm text-gray-400 hover:text-white transition">Templates</button>
              <button className="text-sm text-gray-400 hover:text-white transition">Examples</button>
              <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition">Get Started</button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Build Your Portfolio</h2>
          <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">No coding required. Choose a template, customize, and deploy instantly.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-2"><Palette className="w-4 h-4" />Beautiful Themes</span>
            <span className="flex items-center gap-2"><Rocket className="w-4 h-4" />One-Click Deploy</span>
            <span className="flex items-center gap-2"><Code className="w-4 h-4" />Fully Customizable</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-12 overflow-x-auto pb-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <button onClick={() => setStep(s)} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition flex-shrink-0 ${step === s ? 'bg-white text-black' : 'bg-stone-800 text-gray-400'}`}>{s}</button>
              {s < 3 && <div className="w-8 sm:w-12 h-0.5 bg-stone-800"></div>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 sm:p-8">
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2"><User className="w-6 h-6" />Personal Information</h3>
                  <p className="text-gray-400 text-sm mb-6">Tell us about yourself</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name</label>
                  <input type="text" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-3 focus:outline-none focus:border-stone-700" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Professional Title</label>
                  <input type="text" value={formData.title} onChange={(e) => handleInputChange('title', e.target.value)} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-3 focus:outline-none focus:border-stone-700" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Bio</label>
                  <textarea value={formData.bio} onChange={(e) => handleInputChange('bio', e.target.value)} rows="3" className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-3 focus:outline-none focus:border-stone-700 resize-none" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-3 focus:outline-none focus:border-stone-700" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">GitHub</label>
                    <input type="text" value={formData.github} onChange={(e) => handleInputChange('github', e.target.value)} className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-3 focus:outline-none focus:border-stone-700" />
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition">Next: Choose Template</button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2"><Palette className="w-6 h-6" />Choose Your Style</h3>
                  <p className="text-gray-400 text-sm mb-6">Pick a template and theme</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Templates</label>
                  <div className="grid grid-cols-2 gap-3">
                    {templates.map((template) => (
                      <button key={template.id} className="bg-stone-950 border border-stone-800 rounded-lg p-4 hover:border-stone-700 transition text-left">
                        <div className="font-semibold mb-1 text-sm sm:text-base">{template.name}</div>
                        <div className="text-xs text-gray-500">{template.style}</div>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3">Color Theme</label>
                  <div className="space-y-2">
                    {themes.map((theme) => (
                      <button key={theme.id} onClick={() => setPreview(theme.id)} className={`w-full flex items-center justify-between p-3 rounded-lg border transition ${preview === theme.id ? 'border-white bg-white/5' : 'border-stone-800 bg-stone-950 hover:border-stone-700'}`}>
                        <span className="text-sm sm:text-base">{theme.name}</span>
                        <div className={`w-8 h-8 rounded ${theme.bg} border border-stone-700`}></div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 bg-stone-800 py-3 rounded-lg font-semibold hover:bg-stone-700 transition">Back</button>
                  <button onClick={() => setStep(3)} className="flex-1 bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition">Next: Deploy</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2"><Rocket className="w-6 h-6" />Deploy Your Portfolio</h3>
                  <p className="text-gray-400 text-sm mb-6">Choose how to publish</p>
                </div>
                <div className="space-y-3">
                  <button className="w-full bg-stone-950 border border-stone-800 rounded-lg p-4 hover:border-stone-700 transition text-left">
                    <div className="font-semibold mb-1 text-sm sm:text-base">Vercel Deploy</div>
                    <div className="text-xs text-gray-500">One-click deployment with Vercel</div>
                  </button>
                  <button className="w-full bg-stone-950 border border-stone-800 rounded-lg p-4 hover:border-stone-700 transition text-left">
                    <div className="font-semibold mb-1 text-sm sm:text-base">Netlify Deploy</div>
                    <div className="text-xs text-gray-500">Deploy instantly to Netlify</div>
                  </button>
                  <button className="w-full bg-stone-950 border border-stone-800 rounded-lg p-4 hover:border-stone-700 transition text-left">
                    <div className="font-semibold mb-1 text-sm sm:text-base">GitHub Pages</div>
                    <div className="text-xs text-gray-500">Host on GitHub Pages for free</div>
                  </button>
                  <button onClick={generatePortfolio} className="w-full bg-stone-950 border border-stone-800 rounded-lg p-4 hover:border-stone-700 transition text-left">
                    <div className="font-semibold mb-1 flex items-center gap-2 text-sm sm:text-base"><Download className="w-4 h-4" />Download Files</div>
                    <div className="text-xs text-gray-500">Get the source code and deploy yourself</div>
                  </button>
                </div>
                <div className="bg-stone-950 border border-stone-800 rounded-lg p-4">
                  <h4 className="font-semibold mb-2 text-sm">What's Included:</h4>
                  <ul className="space-y-1 text-xs text-gray-400">
                    <li>✓ Responsive HTML/CSS/JS files</li>
                    <li>✓ Optimized for SEO</li>
                    <li>✓ Fast loading performance</li>
                    <li>✓ Mobile-friendly design</li>
                    <li>✓ Easy to customize</li>
                  </ul>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="flex-1 bg-stone-800 py-3 rounded-lg font-semibold hover:bg-stone-700 transition">Back</button>
                  <button onClick={generatePortfolio} className="flex-1 bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-2"><Download className="w-5 h-5" /><span className="hidden sm:inline">Generate Portfolio</span><span className="sm:hidden">Generate</span></button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2"><Eye className="w-5 h-5" />Live Preview</h3>
              <button className="text-sm text-gray-400 hover:text-white transition"><Settings className="w-5 h-5" /></button>
            </div>
            <div className="bg-stone-950 border border-stone-800 rounded-lg overflow-hidden">
              <div className="bg-stone-800 px-4 py-2 flex items-center gap-2 border-b border-stone-700">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
                </div>
                <div className="flex-1 bg-stone-900 rounded px-3 py-1 text-xs text-gray-500">yourname.vercel.app</div>
              </div>
              <div className={`p-6 sm:p-8 ${themes.find(t => t.id === preview)?.bg} ${themes.find(t => t.id === preview)?.text}`}>
                <div className="text-center">
                  <div className="w-16 sm:w-20 h-16 sm:h-20 bg-stone-700 rounded-full mx-auto mb-4"></div>
                  <h1 className="text-2xl sm:text-3xl font-bold mb-2">{formData.name}</h1>
                  <p className="text-base sm:text-lg opacity-70 mb-4">{formData.title}</p>
                  <p className="text-xs sm:text-sm opacity-60 mb-6">{formData.bio}</p>
                  <div className="flex items-center justify-center gap-4 text-xs sm:text-sm flex-wrap">
                    <a href="#" className="opacity-70 hover:opacity-100 transition flex items-center gap-1"><Mail className="w-4 h-4" /><span className="hidden sm:inline">Email</span></a>
                    <a href="#" className="opacity-70 hover:opacity-100 transition flex items-center gap-1"><Github className="w-4 h-4" /><span className="hidden sm:inline">GitHub</span></a>
                  </div>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="bg-stone-900/20 rounded-lg p-4">
                    <Briefcase className="w-6 h-6 mb-2 opacity-70" />
                    <div className="text-sm font-semibold">Projects</div>
                    <div className="text-xs opacity-60">View my work</div>
                  </div>
                  <div className="bg-stone-900/20 rounded-lg p-4">
                    <Code className="w-6 h-6 mb-2 opacity-70" />
                    <div className="text-sm font-semibold">Skills</div>
                    <div className="text-xs opacity-60">Tech stack</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 text-xs text-gray-500 text-center">This is a live preview. Changes update in real-time.</div>
          </div>
        </div>

        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 sm:p-8 text-center hover:border-stone-700 transition">
            <Rocket className="w-12 h-12 mx-auto mb-4 text-white" />
            <h3 className="font-bold text-lg mb-2">Deploy in Seconds</h3>
            <p className="text-sm text-gray-400">One-click deployment to popular platforms</p>
          </div>
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 sm:p-8 text-center hover:border-stone-700 transition">
            <Code className="w-12 h-12 mx-auto mb-4 text-white" />
            <h3 className="font-bold text-lg mb-2">Clean Code</h3>
            <p className="text-sm text-gray-400">Optimized, maintainable, and well-documented</p>
          </div>
          <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 sm:p-8 text-center hover:border-stone-700 transition">
            <Palette className="w-12 h-12 mx-auto mb-4 text-white" />
            <h3 className="font-bold text-lg mb-2">Beautiful Themes</h3>
            <p className="text-sm text-gray-400">Multiple themes and customization options</p>
          </div>
        </div>
      </main>

      <footer className="border-t border-stone-800 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-gray-400 text-sm">
          <p>© 2024 Portfolio Builder. Open source portfolio generator.</p>
        </div>
      </footer>
    </div>
  );
}