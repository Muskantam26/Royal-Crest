import React from "react";
import { FaCrown, FaAward, FaHistory, FaGem } from "react-icons/fa";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";

/**
 * Premium luxury AboutPage illustrating heritage stories and brand foundations.
 */
const AboutPage = () => {
  return (
    <MainLayout>
      
      {/* Immersive Sub-Header Background */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80"
            alt="Royal Crest Heritage"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400 font-bold block mb-2">
            THE CHRONICLES OF EXCELLENCE
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-white font-normal tracking-wide leading-tight">
            Our Sovereign Heritage
          </h1>
        </div>
      </section>

      {/* Narrative grid */}
      <section className="max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row gap-16 items-center">
        {/* Left narrative content */}
        <div className="flex-1 flex flex-col gap-6">
          <SectionTitle
            title="A Legend Formed in Heritage"
            subtitle="Dating back to Berkley Square foundations"
            align="left"
            className="mb-0"
          />
          <p className="text-sm text-neutral-400 leading-relaxed font-sans font-light">
            Founded under early Royal charter covenants in the late nineteenth century, the Royal Crest Collection has long served as a stately haven for royal emissaries, global dignitaries, and seekers of peerless hospitality.
          </p>
          <p className="text-sm text-neutral-400 leading-relaxed font-sans font-light">
            Each property represents a meticulous architectural restoration—a marriage of grand stately heritage structural elements alongside custom glassmorphic luxury elements. We operate in Mayfair London, the grand George V Paris avenues, the spectacular heights of The Palm Dubai, and private coral lagoons across the Maldives.
          </p>
          
          <div className="grid grid-cols-2 gap-6 mt-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-gold-400/20 bg-neutral-900 rounded-xs flex items-center justify-center text-gold-400 shrink-0">
                <FaHistory size={16} />
              </div>
              <div>
                <h4 className="font-serif text-sm text-white font-semibold mb-1">A Century of Care</h4>
                <p className="text-[11px] text-neutral-500 leading-relaxed">Protecting historical building blueprints for centuries.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-gold-400/20 bg-neutral-900 rounded-xs flex items-center justify-center text-gold-400 shrink-0">
                <FaGem size={16} />
              </div>
              <div>
                <h4 className="font-serif text-sm text-white font-semibold mb-1">Bespoke Covenants</h4>
                <p className="text-[11px] text-neutral-500 leading-relaxed">Dedicated professional butler teams trained at stately academies.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side portrait image */}
        <div className="w-full lg:w-96 aspect-square shrink-0 rounded-xs border border-white/5 relative overflow-hidden group shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
            alt="Stately Concierge Master Butler"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-40" />
        </div>
      </section>

      {/* Pillars of value */}
      <section className="bg-neutral-950 border-t border-white/5 py-24 relative overflow-hidden">
        <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[70%] h-[30%] rounded-full bg-gold-400/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            title="The Core Sovereignty Covenants"
            subtitle="Uncompromising Hospitality Standards"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center items-center">
            
            {[
              {
                icon: FaCrown,
                title: "Peerless Seclusion",
                desc: "Each suite is engineered as an acoustically sealed capsule of absolute peace, providing complete escrow-level privacy."
              },
              {
                icon: FaAward,
                title: "Michelin Gastronomy",
                desc: "Our kitchens house multi-star Michelin culinary maestros crafting seasonal sovereign menus matched with vintage labels."
              },
              {
                icon: FaGem,
                title: "Bespoke Concierge desk",
                desc: "We curate rare luxury excursions, custom helicopter charters, private superyacht hires, and secure courier escorts."
              }
            ].map((pillar, idx) => (
              <div key={idx} className="glass-card p-8 rounded-xs border border-white/5 flex flex-col items-center gap-6 hover:border-gold-400/20 transition-all duration-300 shadow-xl group">
                <div className="w-14 h-14 rounded-full border border-gold-400/20 flex items-center justify-center text-gold-400 bg-neutral-900 shadow-lg group-hover:bg-gold-400 group-hover:text-black transition-colors duration-500">
                  <pillar.icon size={20} />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-lg text-white font-medium group-hover:text-gold-400 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light font-sans">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

    </MainLayout>
  );
};

export default AboutPage;
