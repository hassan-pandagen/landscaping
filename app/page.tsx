import Image from "next/image";
import { ArrowUpRight, Leaf, Pickaxe, MapPin, PhoneCall, Plus, Star } from "lucide-react";

export default function ScapegoatLandscaping() {
  return (
    <div className="min-h-screen bg-[#F4F4F0] text-[#0A100D] selection:bg-[#D4F769] selection:text-[#0A100D]">

      {/* --- MINIMALIST FLOATING HEADER --- */}
      <header className="fixed top-0 w-full z-50 mix-blend-difference text-[#F4F4F0] px-6 py-6 flex justify-between items-center pointer-events-none">
        <div className="text-2xl font-black uppercase tracking-tighter pointer-events-auto cursor-pointer">
          SCAPEGOAT.
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-widest pointer-events-auto">
          <a href="#work" className="hover:text-[#D4F769] transition-colors">Work</a>
          <a href="#services" className="hover:text-[#D4F769] transition-colors">Services</a>
          <a href="#about" className="hover:text-[#D4F769] transition-colors">The Team</a>
        </nav>
        <button className="pointer-events-auto bg-[#D4F769] text-[#0A100D] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2">
          Get a Quote <ArrowUpRight size={16} />
        </button>
      </header>

      {/* --- MASSIVE HERO SECTION --- */}
      <section className="relative h-[100dvh] w-full bg-[#0A100D] flex flex-col justify-end overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div className="absolute inset-0 w-full h-full">
          <Image src="/images/scapegoat-hero.png" alt="Luxury Landscape" fill className="object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A100D]/95 via-[#0A100D]/30 to-transparent"></div>
        </div>

        {/* Hero Typography */}
        <div className="relative z-10 px-6 md:px-12 pb-12 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-8">
            <h1 className="text-[5rem] md:text-[10rem] lg:text-[14rem] leading-[0.8] font-black text-[#F4F4F0] tracking-tighter uppercase">
              Shape <br />
              <span className="text-[#D4F769]">The Earth.</span>
            </h1>
            <div className="max-w-sm mb-4 md:mb-12">
              <p className="text-[#F4F4F0]/70 text-lg md:text-2xl font-light leading-relaxed text-balance">
                Don&apos;t blame your yard. Call the Scapegoat. We engineer premium outdoor living spaces in the 706.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- MARQUEE BANNER --- */}
      <div className="w-full overflow-hidden bg-[#D4F769] text-[#0A100D] py-4 border-y border-[#0A100D] animate-marquee">
        <div className="flex whitespace-nowrap font-black uppercase text-2xl tracking-tighter gap-8">
          <span>// LAWN CARE // HARDSCAPING // OUTDOOR LIGHTING // IRRIGATION // YARD CLEANUP // </span>
          <span>// LAWN CARE // HARDSCAPING // OUTDOOR LIGHTING // IRRIGATION // YARD CLEANUP // </span>
          <span>// LAWN CARE // HARDSCAPING // OUTDOOR LIGHTING // IRRIGATION // YARD CLEANUP // </span>
        </div>
      </div>

      {/* --- THE "NOT GENERIC" ASYMMETRICAL SERVICES GRID --- */}
      <section id="services" className="py-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row gap-8 mb-24 items-end justify-between">
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none max-w-3xl">
            Precision <br /> Meets Dirt.
          </h2>
          <p className="text-xl font-medium max-w-md text-balance text-[#0A100D]/70 pb-2">
            We don&apos;t just cut grass. We design, build, and maintain high-end landscapes that command attention.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">

          {/* Card 1: Large Vertical */}
          <div className="md:col-span-5 relative group overflow-hidden rounded-3xl bg-[#0A100D] h-[500px] md:h-full">
            <Image src="/images/service-hardscape.png" alt="Hardscaping" fill className="object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
            <div className="absolute inset-0 p-10 flex flex-col justify-between text-[#F4F4F0]">
              <div className="w-14 h-14 bg-[#D4F769] text-[#0A100D] rounded-full flex items-center justify-center">
                <Pickaxe size={24} />
              </div>
              <div>
                <h3 className="text-4xl font-black uppercase tracking-tight mb-4">Hardscaping & Patios</h3>
                <p className="text-[#F4F4F0]/70 font-light text-lg group-hover:text-[#F4F4F0] transition-colors">Stone, concrete, fire pits, and retaining walls engineered to outlast the house itself.</p>
              </div>
            </div>
            <div className="absolute top-10 right-10 w-12 h-12 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center -translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <ArrowUpRight size={24} className="text-[#D4F769]" />
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="md:col-span-7 grid grid-rows-2 gap-6 h-[800px] md:h-full">

            {/* Card 2: Top Horizontal */}
            <div className="relative group overflow-hidden rounded-3xl bg-[#0A100D]">
              <Image src="/images/service-turf.png" alt="Turf" fill className="object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
              <div className="absolute inset-0 p-10 flex flex-col justify-between text-[#F4F4F0]">
                <div className="flex justify-between items-start">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                    <Leaf size={24} className="text-[#D4F769]" />
                  </div>
                  <div className="w-12 h-12 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center -translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <ArrowUpRight size={24} className="text-[#D4F769]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-4xl font-black uppercase tracking-tight mb-2">Premium Turf Care</h3>
                  <p className="text-[#F4F4F0]/70 font-light">Flawless stripes, aeration, and weed control.</p>
                </div>
              </div>
            </div>

            {/* Card 3: Bottom Horizontal */}
            <div className="relative group overflow-hidden rounded-3xl bg-[#0A100D]">
              <Image src="/images/service-design.png" alt="Design" fill className="object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
              <div className="absolute inset-0 p-10 flex flex-col justify-between text-[#F4F4F0]">
                <div className="flex justify-between items-start">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                    <MapPin size={24} className="text-[#D4F769]" />
                  </div>
                  <div className="w-12 h-12 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center -translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <ArrowUpRight size={24} className="text-[#D4F769]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-4xl font-black uppercase tracking-tight mb-2">Landscape Design</h3>
                  <p className="text-[#F4F4F0]/70 font-light">Custom lighting, planting, and modern rock beds.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- THE ATTITUDE / ABOUT SECTION --- */}
      <section id="about" className="py-32 bg-[#0A100D] text-[#F4F4F0] px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div className="relative h-[600px] rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
            <Image src="/images/action-shot.png" alt="Landscaper" fill className="object-cover" />
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-[#D4F769] font-bold tracking-widest uppercase mb-6 flex items-center gap-4">
              <span className="w-12 h-px bg-[#D4F769]"></span> The Scapegoat Standard
            </span>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-[0.9] mb-8 text-balance">
              We Take The Blame <br /> For Looking <span className="text-transparent" style={{ WebkitTextStroke: "1px #F4F4F0" }}>This Good.</span>
            </h2>
            <p className="text-[#F4F4F0]/60 text-xl font-light leading-relaxed mb-12 max-w-xl">
              Based in the 706, we built this company on a simple premise: show up, work harder than everyone else, and leave the property looking like a million bucks. Fully insured, obsessively detail-oriented, and ready to work.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <button className="bg-[#D4F769] text-[#0A100D] px-10 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-3">
                <PhoneCall size={20} /> (706) 555-0192
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row gap-8 mb-24 items-end justify-between">
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none max-w-3xl">
            The Word <br /> On The Street.
          </h2>
          <p className="text-xl font-medium max-w-md text-balance text-[#0A100D]/70 pb-2">
            Don&apos;t take our word for it. Hear it from the folks whose yards we turned into headlines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote: "These guys transformed our backyard into something that looks like it belongs in a magazine. Worth every penny.",
              name: "Marcus R.",
              role: "Evans, GA",
            },
            {
              quote: "Showed up on time, worked harder than any crew we&apos;ve had, and the stonework is absolutely flawless. Hiring them again.",
              name: "Jennifer H.",
              role: "Martinez, GA",
            },
            {
              quote: "My lawn hasn&apos;t looked this good since we moved in. The stripes alone are worth the subscription.",
              name: "David L.",
              role: "Augusta, GA",
            },
          ].map((t, i) => (
            <div key={i} className="relative bg-[#0A100D] text-[#F4F4F0] rounded-3xl p-10 flex flex-col justify-between min-h-[420px] overflow-hidden group">
              <div className="absolute -top-8 -right-4 text-[16rem] leading-none font-black text-[#D4F769]/10 select-none pointer-events-none">&ldquo;</div>
              <div className="relative">
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={18} className="fill-[#D4F769] text-[#D4F769]" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-light leading-snug text-balance" dangerouslySetInnerHTML={{ __html: t.quote.replace(/&apos;/g, "&rsquo;") }} />
              </div>
              <div className="relative mt-8 pt-6 border-t border-[#F4F4F0]/10">
                <p className="font-black uppercase tracking-tight text-lg">{t.name}</p>
                <p className="text-[#F4F4F0]/50 uppercase tracking-widest text-xs mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- SERVICE AREAS + MAP --- */}
      <section id="areas" className="py-32 bg-[#0A100D] text-[#F4F4F0] px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row gap-8 mb-16 items-end justify-between">
            <div>
              <span className="text-[#D4F769] font-bold tracking-widest uppercase mb-6 flex items-center gap-4 text-sm">
                <span className="w-12 h-px bg-[#D4F769]"></span> 706 Territory
              </span>
              <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none max-w-3xl">
                Where <br /> We Operate.
              </h2>
            </div>
            <p className="text-xl font-light max-w-md text-balance text-[#F4F4F0]/60 pb-2">
              Covering the CSRA — from downtown Augusta across the river and out to the countryside.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Map */}
            <div className="lg:col-span-8 relative h-[500px] lg:h-[600px] rounded-3xl overflow-hidden border border-[#D4F769]/20 bg-[#0A100D]">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=-82.5%2C33.15%2C-81.55%2C33.70&layer=mapnik&marker=33.4734%2C-82.0105"
                className="w-full h-full"
                style={{ filter: "invert(1) hue-rotate(180deg) brightness(0.95) contrast(0.9) saturate(0.7)", border: 0 }}
                title="Scapegoat Service Area Map"
                loading="lazy"
              />
              <div className="absolute top-6 left-6 bg-[#D4F769] text-[#0A100D] px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 pointer-events-none">
                <MapPin size={14} /> Augusta, GA — HQ
              </div>
            </div>

            {/* Area Cards */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 content-start">
              {[
                "Augusta, GA",
                "Martinez, GA",
                "Evans, GA",
                "Grovetown, GA",
                "Hephzibah, GA",
                "Harlem, GA",
                "Waynesboro, GA",
                "North Augusta, SC",
              ].map((city) => (
                <div
                  key={city}
                  className="group bg-[#F4F4F0]/[0.03] hover:bg-[#D4F769] border border-[#F4F4F0]/10 hover:border-[#D4F769] rounded-2xl p-5 transition-all cursor-pointer"
                >
                  <MapPin size={16} className="mb-3 text-[#D4F769] group-hover:text-[#0A100D] transition-colors" />
                  <p className="font-black uppercase tracking-tight text-sm group-hover:text-[#0A100D] transition-colors leading-tight">
                    {city}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section id="faq" className="py-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row gap-8 mb-16 items-end justify-between">
          <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none max-w-3xl">
            Questions? <br /> We&apos;ve Got You.
          </h2>
          <p className="text-xl font-medium max-w-md text-balance text-[#0A100D]/70 pb-2">
            Can&apos;t find the answer? Call us at (706) 555-0192 — a real human picks up.
          </p>
        </div>

        <div className="max-w-4xl border-t border-[#0A100D]/15">
          {[
            {
              q: "Do you offer free estimates?",
              a: "Absolutely. Every project starts with a free on-site walkthrough. We look at the property, listen to what you want, and send a clear quote within 48 hours — no pressure, no pushy upsells.",
            },
            {
              q: "Are you licensed and insured?",
              a: "Fully licensed, fully insured, and bonded. We can send proof of coverage before any work begins. If a contractor can&apos;t hand you that paperwork, walk away.",
            },
            {
              q: "What areas do you service?",
              a: "The entire CSRA — Augusta, Martinez, Evans, Grovetown, Hephzibah, Harlem, Waynesboro, and across the river into North Augusta. If you&apos;re near the 706, we&apos;ll come take a look.",
            },
            {
              q: "How often should I have my lawn maintained?",
              a: "Most residential properties do best on a weekly or bi-weekly schedule during growing season (March through October), then a monthly touch-up through winter. We&apos;ll build a plan around your yard.",
            },
            {
              q: "Do you handle hardscaping and larger builds?",
              a: "Yes. Patios, fire pits, retaining walls, outdoor lighting, irrigation, and full landscape design are core services. We&apos;re not just a mowing crew — we engineer outdoor spaces.",
            },
            {
              q: "How soon can you start?",
              a: "Weekly maintenance can usually start within the week. Larger design and hardscape builds run 2–6 weeks out depending on the season and scope. Lock in your spot early.",
            },
          ].map(({ q, a }, i) => (
            <details key={i} className="group border-b border-[#0A100D]/15 py-6">
              <summary className="flex justify-between items-center cursor-pointer list-none gap-6">
                <span className="text-xl md:text-3xl font-black uppercase tracking-tight leading-tight">{q}</span>
                <span className="w-12 h-12 rounded-full bg-[#0A100D] text-[#D4F769] flex items-center justify-center flex-shrink-0 group-open:rotate-45 transition-transform duration-300">
                  <Plus size={22} />
                </span>
              </summary>
              <p
                className="mt-6 text-lg text-[#0A100D]/70 font-light max-w-2xl leading-relaxed"
                dangerouslySetInnerHTML={{ __html: a.replace(/&apos;/g, "&rsquo;") }}
              />
            </details>
          ))}
        </div>
      </section>

      {/* --- MASSIVE FOOTER --- */}
      <footer className="bg-[#D4F769] text-[#0A100D] pt-32 pb-12 px-6 md:px-12 rounded-t-[3rem] -mt-10 relative z-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-12">
            <div>
              <h2 className="text-6xl md:text-[8rem] lg:text-[10rem] font-black uppercase tracking-tighter leading-[0.8]">
                Let&apos;s Get <br /> To Work.
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-4">
              <p className="font-bold text-2xl">Based in the 706 Area.</p>
              <a href="mailto:info@scapegoatlandscaping.com" className="text-xl border-b-2 border-[#0A100D] pb-1 hover:text-[#0A100D]/60 transition-colors">info@scapegoatlandscaping.com</a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t-2 border-[#0A100D]/20 font-bold uppercase tracking-wider text-sm">
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:translate-x-2 transition-transform">Lawn Care</a>
              <a href="#" className="hover:translate-x-2 transition-transform">Hardscaping</a>
              <a href="#" className="hover:translate-x-2 transition-transform">Cleanup</a>
            </div>
            <div className="flex flex-col gap-4">
              <a href="#" className="hover:translate-x-2 transition-transform">Instagram</a>
              <a href="#" className="hover:translate-x-2 transition-transform">Facebook</a>
              <a href="#" className="hover:translate-x-2 transition-transform">Yelp</a>
            </div>
            <div className="col-span-2 md:text-right text-[#0A100D]/50 text-xs">
              <p>© {new Date().getFullYear()} SCAPEGOAT LANDSCAPING. ALL RIGHTS RESERVED.</p>
              <p className="mt-2">FULLY LICENSED & INSURED.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
