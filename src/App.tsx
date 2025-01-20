import React, { useState } from 'react';
import { 
  Briefcase, 
  Users, 
  Dumbbell, 
  ClipboardList, 
  Heart,
  Share2,
  Copy,
  Mail,
  Sparkles,
  HelpCircle,
  GraduationCap,
  Globe2,
  Github,
  Twitter,
  Linkedin,
  MessageCircle,
  MousePointer,
  Settings,
  Zap,
  Menu,
  X
} from 'lucide-react';
import { ExcuseCategory, ExcuseIntensity, Language } from './types';
import { generateExcuse } from './excuses';
import { Blog } from './components/Blog';
import { categoryTranslations } from './translations/categories';
import { intensityTranslations } from './translations/intensities';
import { uiTranslations } from './translations/ui';

function App() {
  const [category, setCategory] = useState<ExcuseCategory>('work');
  const [intensity, setIntensity] = useState<ExcuseIntensity>('plausible');
  const [currentExcuse, setCurrentExcuse] = useState<any | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories: { value: ExcuseCategory; icon: React.ReactNode }[] = [
    { value: 'work', icon: <Briefcase className="w-6 h-6" /> },
    { value: 'social', icon: <Users className="w-6 h-6" /> },
    { value: 'fitness', icon: <Dumbbell className="w-6 h-6" /> },
    { value: 'chores', icon: <ClipboardList className="w-6 h-6" /> },
    { value: 'relationships', icon: <Heart className="w-6 h-6" /> },
    { value: 'school', icon: <GraduationCap className="w-6 h-6" /> },
  ];

  const intensities: { value: ExcuseIntensity }[] = [
    { value: 'mild' },
    { value: 'plausible' },
    { value: 'ridiculous' },
    { value: 'outrageous' },
  ];

  const languages: { value: Language; label: string }[] = [
    { value: 'en', label: 'English' },
    { value: 'fr', label: 'Français' },
    { value: 'es', label: 'Español' },
    { value: 'ar', label: 'العربية' },
  ];

  const handleGenerate = () => {
    setCurrentExcuse(generateExcuse(category, intensity));
  };

  const handleCopy = () => {
    if (currentExcuse) {
      navigator.clipboard.writeText(currentExcuse.text[language]);
    }
  };

  const handleEmail = () => {
    if (currentExcuse) {
      window.location.href = `mailto:?subject=${encodeURIComponent(uiTranslations.yourExcuse[language])}&body=${encodeURIComponent(currentExcuse.text[language])}`;
    }
  };

  const isRTL = language === 'ar';
  const containerDir = isRTL ? 'rtl' : 'ltr';

  return (
    <div className={`min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 ${containerDir}`}>
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <span className="ml-2 text-xl font-bold text-purple-800">Excuse-o-Matic</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#generator" className="text-gray-600 hover:text-purple-600 transition-colors">Generator</a>
              <a href="#how-to" className="text-gray-600 hover:text-purple-600 transition-colors">How to Use</a>
              <a href="#blog" className="text-gray-600 hover:text-purple-600 transition-colors">Blog</a>
              <div className="flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-gray-500" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="border-gray-300 rounded-md shadow-sm focus:border-purple-300 focus:ring focus:ring-purple-200 focus:ring-opacity-50"
                >
                  {languages.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-purple-600 focus:outline-none"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-4">
              <a href="#generator" className="block text-gray-600 hover:text-purple-600 transition-colors">Generator</a>
              <a href="#how-to" className="block text-gray-600 hover:text-purple-600 transition-colors">How to Use</a>
              <a href="#blog" className="block text-gray-600 hover:text-purple-600 transition-colors">Blog</a>
              <div className="flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-gray-500" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="border-gray-300 rounded-md shadow-sm focus:border-purple-300 focus:ring focus:ring-purple-200 focus:ring-opacity-50"
                >
                  {languages.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero Image Section */}
          <div className="relative h-64 md:h-96 mb-12 rounded-xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=2000&q=80" 
              alt="Creative thinking" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 to-transparent">
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center">
                  {uiTranslations.appTitle[language]}
                  <Sparkles className="inline-block ml-2 w-8 h-8" />
                </h1>
                <p className="text-lg md:text-xl text-white/90">
                  {uiTranslations.appDescription[language]}
                </p>
              </div>
            </div>
          </div>

          {/* Generator Section */}
          <div id="generator" className="bg-white rounded-xl shadow-xl p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h2 className="text-lg font-semibold mb-4">{uiTranslations.category[language]}</h2>
                <div className="grid grid-cols-2 gap-3">
                  {categories.map(({ value, icon }) => (
                    <button
                      key={value}
                      onClick={() => setCategory(value)}
                      className={`flex items-center justify-center p-4 rounded-lg border-2 transition-all ${
                        category === value
                          ? 'border-purple-500 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-purple-200'
                      }`}
                    >
                      {icon}
                      <span className="ml-2">{categoryTranslations[value][language]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold mb-4">{uiTranslations.intensity[language]}</h2>
                <div className="grid grid-cols-2 gap-3">
                  {intensities.map(({ value }) => (
                    <button
                      key={value}
                      onClick={() => setIntensity(value)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        intensity === value
                          ? 'border-purple-500 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-purple-200'
                      }`}
                    >
                      {intensityTranslations[value][language]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-6 rounded-lg transition-colors"
            >
              {uiTranslations.generateExcuse[language]}
            </button>
          </div>

          {/* Generated Excuse */}
          {currentExcuse && (
            <div className="bg-white rounded-xl shadow-xl p-8 mb-8 animate-fade-in">
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{uiTranslations.yourExcuse[language]}</h3>
                <p className="text-lg text-gray-800">{currentExcuse.text[language]}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{uiTranslations.backstory[language]}</h3>
                <p className="text-gray-600">{currentExcuse.backstory[language]}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{uiTranslations.suggestedAlibi[language]}</h3>
                <p className="text-gray-600">{currentExcuse.alibi[language]}</p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors"
                >
                  <Copy className="w-5 h-5" />
                  {uiTranslations.copy[language]}
                </button>
                <button
                  onClick={handleEmail}
                  className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  {uiTranslations.email[language]}
                </button>
                <button
                  onClick={() => {}}
                  className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  {uiTranslations.share[language]}
                </button>
              </div>
            </div>
          )}

          {/* How to Use Section */}
          <div id="how-to" className="bg-white rounded-xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-purple-800 mb-6">How to Use Excuse-o-Matic</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <MousePointer className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">1. Choose a Category</h3>
                  <p className="text-gray-600">Select the type of excuse you need from our carefully curated categories.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Settings className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">2. Set the Intensity</h3>
                  <p className="text-gray-600">Choose how believable or outrageous you want your excuse to be.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">3. Generate & Use</h3>
                  <p className="text-gray-600">Click generate and get a perfectly crafted excuse complete with backstory and alibi.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Section */}
          <div id="blog">
            <Blog />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center mb-4">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                  <span className="ml-2 text-xl font-bold text-purple-800">Excuse-o-Matic</span>
                </div>
                <p className="text-gray-600">Your trusted companion for creative explanations.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li><a href="#generator" className="text-gray-600 hover:text-purple-600">Generator</a></li>
                  <li><a href="#how-to" className="text-gray-600 hover:text-purple-600">How to Use</a></li>
                  <li><a href="#blog" className="text-gray-600 hover:text-purple-600">Blog</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Connect</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-600 hover:text-purple-600">
                    <Twitter className="w-6 h-6" />
                  </a>
                  <a href="#" className="text-gray-600 hover:text-purple-600">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="#" className="text-gray-600 hover:text-purple-600">
                    <Linkedin className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600">
              <p>&copy; {new Date().getFullYear()} Excuse-o-Matic. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;