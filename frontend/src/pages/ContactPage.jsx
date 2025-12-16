import React, { useState } from 'react';
import { Send, MapPin, Mail, Phone, Check } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - will be replaced with backend
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Nous <span className="text-[#39ff14] neon-text-green">contacter</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Une question ? Une suggestion ? Notre équipe est à votre écoute.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-[#39ff14]/20">
            <h2 className="text-2xl font-bold text-white mb-6">Envoyez-nous un message</h2>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#39ff14]/20 flex items-center justify-center">
                  <Check size={40} className="text-[#39ff14]" />
                </div>
                <h3 className="text-xl font-bold text-[#39ff14] mb-2">Message envoyé !</h3>
                <p className="text-gray-400">Nous vous répondrons dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Nom complet</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Sujet</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors"
                    placeholder="Sujet de votre message"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#39ff14]/30 rounded-lg text-white focus:border-[#39ff14] focus:outline-none transition-colors resize-none"
                    placeholder="Votre message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#39ff14] text-black rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#39ff14]/80 transition-all transform hover:scale-[1.02]"
                >
                  <Send size={20} />
                  Envoyer le message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-[#39ff14]/20">
              <h2 className="text-2xl font-bold text-white mb-6">Nos coordonnées</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#39ff14]/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#39ff14]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Adresse 🇨🇭</h3>
                    <p className="text-gray-400">15 Rue du Rhône<br />1204 Genève, Suisse</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#39ff14]/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#39ff14]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <a href="mailto:contact@forcefit.ch" className="text-[#39ff14] hover:underline">
                      contact@forcefit.ch
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#39ff14]/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#39ff14]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Téléphone</h3>
                    <a href="tel:+41221234567" className="text-[#39ff14] hover:underline">
                      +41 22 123 45 67
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-[#39ff14]/20">
              <h2 className="text-2xl font-bold text-white mb-6">Horaires d'ouverture</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Lundi - Vendredi</span>
                  <span className="text-white font-semibold">9h00 - 18h30</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Samedi</span>
                  <span className="text-white font-semibold">10h00 - 17h00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Dimanche</span>
                  <span className="text-[#ff1493] font-semibold">Fermé</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm mt-4">
                💬 Chatbot SAV disponible 24h/24
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
