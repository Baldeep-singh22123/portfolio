import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  X, 
  Save, 
  RotateCcw, 
  Download, 
  Upload, 
  CheckCircle2, 
  User, 
  GraduationCap, 
  FolderGit2, 
  Code2, 
  Sparkles,
  Mail
} from 'lucide-react';

export const EditProfileDrawer: React.FC = () => {
  const { 
    isEditDrawerOpen, 
    setIsEditDrawerOpen, 
    profile, 
    setProfile, 
    resetToDefault, 
    exportJSON, 
    importJSON 
  } = useProfile();

  const [activeTab, setActiveTab] = useState<'basic' | 'about' | 'social' | 'json'>('basic');
  const [formData, setFormData] = useState({ ...profile });
  const [jsonInput, setJsonInput] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isEditDrawerOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(formData);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2500);
  };

  const handleImport = () => {
    if (!jsonInput.trim()) return;
    const success = importJSON(jsonInput);
    if (success) {
      setImportStatus('Data imported successfully!');
      setFormData(profile);
      setTimeout(() => setImportStatus(null), 3000);
    } else {
      setImportStatus('Error: Invalid JSON format.');
    }
  };

  return (
    <div
      id="edit-profile-drawer-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end animate-in fade-in duration-200"
      onClick={() => setIsEditDrawerOpen(false)}
    >
      <div
        id="edit-profile-drawer-panel"
        className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 bg-[#1A1A1A] text-white flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base">Edit Portfolio Information</h3>
              <p className="text-xs text-gray-400">Update personal info, university, or AI/ML data</p>
            </div>
          </div>

          <button
            id="close-edit-drawer-btn"
            onClick={() => setIsEditDrawerOpen(false)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="px-5 pt-3 border-b border-gray-200 flex gap-2 bg-[#F9F9FB] overflow-x-auto">
          <button
            onClick={() => setActiveTab('basic')}
            className={`pb-2.5 px-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'basic'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-[#1A1A1A]'
            }`}
          >
            Basic Info
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`pb-2.5 px-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'about'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-[#1A1A1A]'
            }`}
          >
            Bio & Details
          </button>
          <button
            onClick={() => setActiveTab('social')}
            className={`pb-2.5 px-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'social'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-[#1A1A1A]'
            }`}
          >
            Contact & Links
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`pb-2.5 px-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'json'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-[#1A1A1A]'
            }`}
          >
            Export / Import
          </button>
        </div>

        {/* Drawer Body Form */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          
          {saveSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Information saved successfully & updated live on website!</span>
            </div>
          )}

          {activeTab === 'basic' && (
            <form id="edit-basic-form" onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Professional Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">University</label>
                <input
                  type="text"
                  value={formData.university}
                  onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Specialisation</label>
                <input
                  type="text"
                  value={formData.specialisation}
                  onChange={(e) => setFormData({ ...formData, specialisation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Degree</label>
                <input
                  type="text"
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-2 p-3.5 bg-gray-50 rounded-xl border border-gray-200">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700 block">
                  Profile Photo
                </label>
                
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-200 border border-gray-300 shrink-0">
                    <img
                      src={formData.avatarUrl}
                      alt="Avatar Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 space-y-1.5">
                    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-white border border-gray-200 text-[#1A1A1A] hover:bg-gray-50 cursor-pointer shadow-2xs">
                      <Upload className="w-3.5 h-3.5 text-blue-600" />
                      <span>Upload from Device</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = () => {
                              if (reader.result) {
                                setFormData({ ...formData, avatarUrl: reader.result as string });
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                    <p className="text-[10px] text-gray-500">Supports JPG, JPEG, PNG</p>
                  </div>
                </div>

                <div className="pt-1">
                  <input
                    type="text"
                    placeholder="Or enter Image URL"
                    value={formData.avatarUrl}
                    onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-gray-200 text-xs text-[#1A1A1A] focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider bg-[#1A1A1A] hover:bg-gray-800 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Basic Information</span>
              </button>
            </form>
          )}

          {activeTab === 'about' && (
            <form id="edit-about-form" onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Main Bio / Narrative</label>
                <textarea
                  rows={5}
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600 resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Tagline</label>
                <input
                  type="text"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider bg-[#1A1A1A] hover:bg-gray-800 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Bio</span>
              </button>
            </form>
          )}

          {activeTab === 'social' && (
            <form id="edit-social-form" onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Phone Number</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">LinkedIn Profile URL</label>
                <input
                  type="url"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">GitHub Profile URL</label>
                <input
                  type="url"
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Kaggle URL</label>
                <input
                  type="url"
                  value={formData.kaggle}
                  onChange={(e) => setFormData({ ...formData, kaggle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider bg-[#1A1A1A] hover:bg-gray-800 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Contact Details</span>
              </button>
            </form>
          )}

          {activeTab === 'json' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#F9F9FB] border border-gray-200 space-y-2">
                <h4 className="text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest">
                  Backup & Portability
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Export all your portfolio data as a JSON file or paste your customized JSON to instantly populate the site with your new info.
                </p>
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={exportJSON}
                    className="flex-1 py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download JSON</span>
                  </button>
                  <button
                    onClick={resetToDefault}
                    className="py-2 px-3 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Paste JSON Configuration to Import</label>
                <textarea
                  rows={8}
                  placeholder='{"profile": {...}, "education": [...], ...}'
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  className="w-full font-mono text-xs p-3 rounded-xl bg-[#F9F9FB] border border-gray-200 text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600"
                />
                {importStatus && (
                  <p className="text-xs font-bold text-blue-600">{importStatus}</p>
                )}
                <button
                  onClick={handleImport}
                  className="w-full py-2.5 rounded-xl bg-[#1A1A1A] hover:bg-gray-800 text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Apply Imported JSON</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer info note */}
        <div className="p-4 bg-[#F9F9FB] border-t border-gray-200 text-center">
          <p className="text-[11px] text-gray-500">
            Changes are saved locally in your browser so your updates persist automatically.
          </p>
        </div>
      </div>
    </div>
  );
};
