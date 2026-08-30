import React, { useState } from 'react';
import { useProfile } from '../context/ProfileContext';
import { 
  Mail, 
  MapPin, 
  Phone, 
  Send, 
  CheckCircle2, 
  Copy, 
  Linkedin, 
  Github, 
  GraduationCap,
  MessageSquare,
  Sparkles
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { profile, addContactMessage } = useProfile();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addContactMessage({
        ...formData,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 600);
  };

  return (
    <section id="contact" className="py-20 bg-white border-t border-gray-100 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-2">
          <div className="text-[10px] uppercase tracking-widest text-blue-600 font-bold">
            Connect & Collaborate
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A1A] tracking-tight">
            Get In Touch
          </h2>
          <p className="text-base text-gray-600">
            Interested in discussing AI research, deep learning projects, internships, or technical collaborations? Feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Information Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1A1A1A] text-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
              
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">
                  Direct Inquiries
                </span>
                <h3 className="text-2xl font-bold">
                  Let's Build Something Intelligent
                </h3>
                <p className="text-xs sm:text-sm text-gray-400">
                  Open to full-time AI/ML opportunities, summer research fellowships, and collaborative technical projects.
                </p>
              </div>

              {/* Info Items */}
              <div className="space-y-3.5 pt-2">
                
                {/* Email Item */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-lg bg-blue-600/20 text-blue-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 flex-1 min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      Email Address
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-xs sm:text-sm font-semibold text-white hover:text-blue-300 truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    id="copy-email-btn"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
                    title="Copy Email"
                  >
                    {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* University Location */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="p-2.5 rounded-lg bg-blue-600/20 text-blue-400">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                      University & Campus
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white">
                      {profile.university}
                    </div>
                    <div className="text-xs text-gray-400">
                      Jalandhar - Delhi G.T. Road, Phagwara, Punjab 144411
                    </div>
                  </div>
                </div>

                {/* Phone */}
                {profile.phone && (
                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <div className="p-2.5 rounded-lg bg-blue-600/20 text-blue-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                        Phone / WhatsApp
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-white">
                        {profile.phone}
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Social Channels in dark card */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-blue-600 text-gray-300 hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors border border-white/10"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>

            </div>
          </div>

          {/* Right Column: Working Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] relative">
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mb-6">
                Fill in the form below and I will respond to your email as soon as possible.
              </p>

              {submitted && (
                <div
                  id="contact-form-success-banner"
                  className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-3 animate-in fade-in"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <div>
                    <p className="font-bold">Thank you! Your message has been sent.</p>
                    <p className="text-xs text-emerald-700">I will reply to your inquiry shortly.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-gray-700"
                    >
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Dr. Jane Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600 transition-all"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold uppercase tracking-wider text-gray-700"
                    >
                      Your Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-bold uppercase tracking-wider text-gray-700"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g. AI Internship / Project Discussion"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600 transition-all"
                  />
                </div>

                {/* Message Textarea */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-bold uppercase tracking-wider text-gray-700"
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Write your message or inquiry here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#F9F9FB] border border-gray-200 text-sm text-[#1A1A1A] focus:outline-none focus:bg-white focus:border-blue-600 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#1A1A1A] hover:bg-gray-800 transition-all duration-150 shadow-xs disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
