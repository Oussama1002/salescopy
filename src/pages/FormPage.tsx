import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function FormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    nom: '', 
    telephone: '', 
    email: '',
    statut: '',
    pourquoi: '',
    groupe: '',
    termsAgreed: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    navigate('/thank-you');
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#050505] p-4 py-12">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-[0.05]"
          poster="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2560&auto=format&fit=crop"
        >
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-[#050505]/90 to-[#050505]" />
      </div>

      <div className="relative z-10 w-full max-w-2xl fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-neutral-400 hover:text-[#0ea5e9] transition-colors mb-8 text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Retour à la présentation
        </button>

        <div className="glass-panel p-8 md:p-12 rounded-3xl border border-[#0ea5e9]/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
          
          <div className="flex justify-center mb-8 relative z-10">
             <img src="/SalesCopy-Logo.png" alt="SalesCopy Logo" className="w-24 opacity-80" />
          </div>

          <div className="mb-10 relative z-10 text-center">
            <h1 className="font-serif text-3xl font-bold text-white mb-3 tracking-tight">Inscription au Programme</h1>
            <p className="text-neutral-400 font-normal leading-relaxed text-sm">
              Veuillez remplir vos informations ci-dessous pour réserver votre place.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label htmlFor="nom" className="block text-xs font-semibold text-neutral-300">
                  Nom et Prénom <span className="text-[#0ea5e9]">*</span>
                </label>
                <input
                  type="text"
                  id="nom"
                  required
                  className="w-full blue-input px-5 py-4 rounded-xl placeholder-neutral-600 focus:bg-[#0a0f1d]"
                  placeholder="Nom et Prénom"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="telephone" className="block text-xs font-semibold text-neutral-300">
                  Téléphone <span className="text-[#0ea5e9]">*</span>
                </label>
                <input
                  type="tel"
                  id="telephone"
                  required
                  className="w-full blue-input px-5 py-4 rounded-xl placeholder-neutral-600 focus:bg-[#0a0f1d]"
                  placeholder="Téléphone"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-semibold text-neutral-300">
                Email <span className="text-[#0ea5e9]">*</span>
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full blue-input px-5 py-4 rounded-xl placeholder-neutral-600 focus:bg-[#0a0f1d]"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-neutral-300 mb-3">
                Statut actuel : <span className="text-[#0ea5e9]">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {['Porteur de projet', 'Freelance', 'E-commerçant', 'Employé', 'Étudiant'].map((statut) => (
                  <label key={statut} className="flex items-center space-x-3 p-3 rounded-lg border border-white/10 hover:border-[#0ea5e9]/50 cursor-pointer bg-white/5 transition-colors">
                    <input 
                      type="radio" 
                      name="statut" 
                      value={statut}
                      required
                      checked={formData.statut === statut}
                      onChange={(e) => setFormData({ ...formData, statut: e.target.value })}
                      className="text-[#0ea5e9] focus:ring-[#0ea5e9] bg-black border-white/20"
                    />
                    <span className="text-sm text-neutral-200">{statut}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pourquoi" className="block text-xs font-semibold text-neutral-300">
                Pourquoi souhaitez-vous apprendre le marketing digital ? <span className="text-[#0ea5e9]">*</span>
              </label>
              <textarea
                id="pourquoi"
                required
                rows={3}
                className="w-full blue-input px-5 py-4 rounded-xl placeholder-neutral-600 focus:bg-[#0a0f1d] resize-none"
                placeholder="Pourquoi souhaitez-vous apprendre le marketing digital ?"
                value={formData.pourquoi}
                onChange={(e) => setFormData({ ...formData, pourquoi: e.target.value })}
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-neutral-300 mb-3">
                Veuillez choisir le groupe qui vous convient : <span className="text-[#0ea5e9]">*</span>
              </label>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 p-4 rounded-xl border border-white/10 hover:border-[#0ea5e9]/50 cursor-pointer bg-white/5 transition-colors">
                  <input 
                    type="radio" 
                    name="groupe" 
                    value="groupe_800"
                    required
                    checked={formData.groupe === 'groupe_800'}
                    onChange={(e) => setFormData({ ...formData, groupe: e.target.value })}
                    className="text-[#0ea5e9] focus:ring-[#0ea5e9] bg-black border-white/20 mt-1"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-white">Groupe à 800 DH</span>
                    <span className="block text-xs text-neutral-400 mt-1">Jusqu’à 20 personnes</span>
                  </div>
                </label>
                <label className="flex items-start space-x-3 p-4 rounded-xl border border-[#0ea5e9]/30 bg-[#0ea5e9]/5 hover:bg-[#0ea5e9]/10 cursor-pointer transition-colors">
                  <input 
                    type="radio" 
                    name="groupe" 
                    value="groupe_1500"
                    required
                    checked={formData.groupe === 'groupe_1500'}
                    onChange={(e) => setFormData({ ...formData, groupe: e.target.value })}
                    className="text-[#0ea5e9] focus:ring-[#0ea5e9] bg-black border-white/20 mt-1"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-[#0ea5e9]">Groupe à 1500 DH</span>
                    <span className="block text-xs text-neutral-300 mt-1">Limité à 10 personnes seulement (VIP)</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  required
                  checked={formData.termsAgreed}
                  onChange={(e) => setFormData({ ...formData, termsAgreed: e.target.checked })}
                  className="mt-1 text-[#0ea5e9] rounded focus:ring-[#0ea5e9] bg-black border-white/20"
                />
                <span className="text-xs text-neutral-400 leading-relaxed">
                  I agree to terms & conditions provided by the company. By providing my phone number, I agree to receive text messages from the business. (J'accepte les conditions générales. En fournissant mon numéro, j'accepte de recevoir des SMS de l'entreprise.)
                </span>
              </label>

              <button
                type="submit"
                className="w-full blue-button font-serif font-bold tracking-widest text-lg py-5 rounded-xl shadow-lg uppercase"
              >
                Envoyer
              </button>
            </div>
          </form>
          
        </div>
      </div>
    </div>
  );
}
