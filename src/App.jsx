import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  MessageCircle, 
  Video, 
  Globe, 
  ShieldCheck, 
  Zap, 
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Mic,
  Layout,
  Smartphone,
  TrendingUp,
  Award,
  CheckCircle2,
  XCircle,
  BarChart3,
  Rocket,
  Shield,
  Target,
  Code,
  Briefcase,
  Layers,
  Heart,
  Search,
  Share2,
  Cpu,
  Monitor,
  Music,
  Film,
  Calendar,
  Clock,
  Play,
  Languages,
  Map,
  Gamepad2,
  Tv,
  PenTool,
  Newspaper,
  BookOpen,
  HelpCircle,
  StickyNote,
  Dices,
  Calculator,
  Phone,
  Mail,
  ExternalLink,
  Headphones,
  Activity
} from 'lucide-react';

// --- Components ---

const SlideWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 1.02 }}
    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    className="w-full h-full flex flex-col items-center justify-center p-8 md:p-20 overflow-hidden relative"
  >
    {children}
  </motion.div>
);

const ContentLayout = ({ tag, title, children, image, imageSide = 'right', isDark = false }) => (
  <div className={`w-full max-w-7xl mx-auto flex flex-col ${image ? 'lg:flex-row' : ''} gap-16 items-center text-left relative z-10`}>
    <div className={`flex-1 ${image && imageSide === 'left' ? 'lg:order-2' : ''}`}>
      {tag && (
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black text-[10px] tracking-[0.2em] uppercase mb-6">
          {tag}
        </span>
      )}
      <h2 className={`text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tighter ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      <div className={`text-lg md:text-xl font-medium leading-relaxed ${isDark ? 'text-white/70' : 'text-slate-500'}`}>
        {children}
      </div>
    </div>
    
    {image && (
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 w-full"
      >
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity" />
          <div className="relative overflow-hidden rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 border-white/5 aspect-video bg-slate-100">
             <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        </div>
      </motion.div>
    )}
  </div>
);

const PricingCard = ({ tier, price, desc, features, isFeatured, ctaText = "Select Plan" }) => (
  <div className={`p-8 rounded-[2.5rem] border-2 transition-all flex flex-col min-w-[280px] shrink-0 ${isFeatured ? 'bg-slate-900 text-white border-primary scale-105 shadow-2xl z-10' : 'bg-white text-slate-900 border-slate-50 shadow-xl'}`}>
    <div className="mb-6">
      <h4 className={`text-sm font-black uppercase tracking-widest mb-1 ${isFeatured ? 'text-primary' : 'text-slate-400'}`}>{tier}</h4>
      <div className="text-4xl font-black mb-2">{price}</div>
      <p className={`text-xs font-medium ${isFeatured ? 'opacity-60' : 'text-slate-500'}`}>{desc}</p>
    </div>
    <ul className="space-y-4 mb-8 flex-1">
      {features.map((f, i) => (
        <li key={i} className="flex items-start gap-3 text-xs font-bold">
          <CheckCircle2 className={`w-4 h-4 shrink-0 ${isFeatured ? 'text-primary' : 'text-primary'}`} />
          <span className={isFeatured ? 'opacity-90' : 'text-slate-600'}>{f}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-transform active:scale-95 ${isFeatured ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-slate-100 text-slate-900'}`}>
      {ctaText}
    </button>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // 1: Cover Slide
    {
      content: (
        <div className="text-center w-full max-w-6xl relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-left">
             <h1 className="text-8xl md:text-[8rem] font-black text-slate-900 mb-6 tracking-tighter leading-none">
               HappyTalk
             </h1>
             <p className="text-2xl text-slate-500 font-bold italic tracking-widest mb-8">
               "Connect Beyond the World"
             </p>
             <p className="text-xl text-slate-600 font-medium mb-12">
               AI-powered social networking for language learning.
             </p>
             <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <a href="https://happytalk.in" className="hover:text-primary transition-colors">happytalk.in</a>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                <a href="https://happyytalk.in" className="hover:text-primary transition-colors">happyytalk.in</a>
             </div>
          </div>
          <div className="flex-1 w-full relative">
             <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full opacity-30" />
             <img src="/ht desktop images/home.png" alt="HappyTalk UI" className="relative z-10 rounded-[3rem] shadow-2xl border-4 border-white/50" />
          </div>
        </div>
      )
    },
    // 2: The Problem
    {
      content: (
        <div className="w-full max-w-7xl">
           <SectionHeader tag="The Problem" title="Why We Struggle to Speak." />
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { i: Mic, t: "Communication Skills", d: "People know the grammar but struggle to communicate in real life." },
                { i: BookOpen, t: "Boring & Isolated", d: "Current language apps are repetitive, lonely, and feel like homework." },
                { i: Users, t: "No Real Practice", d: "Zero opportunities to practice speaking with real humans daily." },
                { i: Globe, t: "Lack of Interaction", d: "No easy way to interact with global communities and cultures." }
              ].map((p, i) => (
                <div key={i} className="p-8 rounded-[2.5rem] bg-red-50/50 border border-red-100 flex flex-col items-center text-center">
                   <p.i className="w-12 h-12 text-red-500 mb-6" />
                   <h4 className="text-lg font-black text-slate-900 mb-2">{p.t}</h4>
                   <p className="text-xs font-bold text-slate-500">{p.d}</p>
                </div>
              ))}
           </div>
        </div>
      )
    },
    // 3: Problem Impact
    {
      content: (
        <ContentLayout 
          tag="Impact" 
          title="The Confidence Gap."
          imageSide="left"
          image="/ht desktop images/feed.png"
        >
          <div className="space-y-8">
             <h3 className="text-3xl font-black text-slate-900">Poor communication = Lost opportunities.</h3>
             <p className="text-lg text-slate-500">Students and professionals suffer globally because they cannot confidently express themselves in international environments.</p>
             <div className="flex gap-4">
                <div className="px-6 py-3 bg-slate-900 text-white rounded-full text-xs font-black uppercase tracking-widest">Missed Jobs</div>
                <div className="px-6 py-3 bg-slate-900 text-white rounded-full text-xs font-black uppercase tracking-widest">Social Anxiety</div>
             </div>
          </div>
        </ContentLayout>
      )
    },
    // 4: The Solution
    {
      content: (
        <div className="w-full max-w-7xl text-center">
           <SectionHeader tag="The Solution" title="Social + Learning." />
           <div className="grid md:grid-cols-3 gap-8">
              <div className="p-12 rounded-[3rem] bg-slate-50 border border-slate-100">
                 <MessageCircle className="w-12 h-12 text-primary mx-auto mb-6" />
                 <h4 className="text-xl font-black mb-4">Real-Time Platform</h4>
                 <p className="text-sm text-slate-500">A seamless environment for instant voice and video interactions.</p>
              </div>
              <div className="p-12 rounded-[3rem] bg-primary text-white shadow-2xl scale-105">
                 <Globe className="w-12 h-12 mx-auto mb-6" />
                 <h4 className="text-xl font-black mb-4">HappyTalk Hub</h4>
                 <p className="text-sm opacity-90">The ultimate intersection of social networking and active language mastery.</p>
              </div>
              <div className="p-12 rounded-[3rem] bg-slate-50 border border-slate-100">
                 <Headphones className="w-12 h-12 text-primary mx-auto mb-6" />
                 <h4 className="text-xl font-black mb-4">Learn by Talking</h4>
                 <p className="text-sm text-slate-500">Replace passive swiping with active, engaging human conversations.</p>
              </div>
           </div>
        </div>
      )
    },
    // 5: Product Overview
    {
      content: (
        <ContentLayout 
          tag="Product" 
          title="Designed for Connection."
          image="/ht desktop images/apps.png"
        >
          <p className="mb-6">HappyTalk is a comprehensive ecosystem designed to keep users engaged and learning.</p>
          <ul className="space-y-4 font-black text-slate-700">
             <li className="flex items-center gap-4"><CheckCircle2 className="text-primary w-5 h-5" /> Join diverse public rooms</li>
             <li className="flex items-center gap-4"><CheckCircle2 className="text-primary w-5 h-5" /> Create private study groups</li>
             <li className="flex items-center gap-4"><CheckCircle2 className="text-primary w-5 h-5" /> Talk, chat, and learn seamlessly</li>
             <li className="flex items-center gap-4"><CheckCircle2 className="text-primary w-5 h-5" /> Form global connections instantly</li>
          </ul>
        </ContentLayout>
      )
    },
    // 6: How It Works
    {
      content: (
        <div className="w-full max-w-7xl text-center relative z-10">
           <SectionHeader tag="User Journey" title="How It Works." />
           <div className="flex flex-col md:flex-row justify-center items-center gap-4 relative mt-16">
              <div className="absolute top-1/2 left-10 right-10 h-1 bg-slate-100 -z-10 hidden md:block" />
              {[
                { n: "1", t: "Join", d: "Create profile" },
                { n: "2", t: "Enter Room", d: "Find a topic" },
                { n: "3", t: "Talk", d: "Voice/Video" },
                { n: "4", t: "Learn", d: "AI & Peers" },
                { n: "5", t: "Improve", d: "Gain fluency" }
              ].map((s, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                   <div className="w-16 h-16 rounded-full bg-white border-[6px] border-slate-50 text-primary font-black text-xl flex items-center justify-center shadow-xl mb-6">
                      {s.n}
                   </div>
                   <h4 className="font-black text-slate-900 text-lg">{s.t}</h4>
                   <p className="text-xs font-bold text-slate-400 uppercase mt-2">{s.d}</p>
                </div>
              ))}
           </div>
        </div>
      )
    },
    // 7: Core Features
    {
      content: (
        <div className="w-full max-w-7xl">
           <SectionHeader tag="Core Features" title="Everything You Need." />
           <div className="grid md:grid-cols-5 gap-6">
              {[
                { i: Video, t: "Voice & Video Rooms" },
                { i: MessageCircle, t: "Chat + Translation" },
                { i: Cpu, t: "AI Learning Tools" },
                { i: Newspaper, t: "Feed & News" },
                { i: Calendar, t: "Global Events" }
              ].map((f, i) => (
                <div key={i} className="p-8 rounded-[2.5rem] bg-slate-50 hover:bg-slate-900 hover:text-white transition-all text-center flex flex-col items-center group">
                   <f.i className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                   <h4 className="font-black text-sm uppercase tracking-widest">{f.t}</h4>
                </div>
              ))}
           </div>
        </div>
      )
    },
    // 8: Social Learning Experience
    {
      content: (
        <ContentLayout 
          tag="Experience" 
          title="Learn Together."
          imageSide="left"
          image="/ht desktop images/meet.png"
        >
          <div className="space-y-8">
             <p className="text-xl font-medium">Stop studying alone. Learn by interacting with people in virtual rooms designed for active engagement.</p>
             <div className="flex flex-col gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-4">
                   <Users className="text-primary w-6 h-6" /> <span className="font-black text-sm uppercase">Learn with people</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-4">
                   <Activity className="text-primary w-6 h-6" /> <span className="font-black text-sm uppercase">Practice in real-time</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-4">
                   <ShieldCheck className="text-primary w-6 h-6" /> <span className="font-black text-sm uppercase">Build confidence</span>
                </div>
             </div>
          </div>
        </ContentLayout>
      )
    },
    // 9: AI-Powered Learning
    {
      content: (
        <div className="w-full max-w-7xl text-center">
           <SectionHeader tag="AI Tech" title="Smart Learning Tools." />
           <div className="grid md:grid-cols-3 gap-8">
              <div className="p-12 rounded-[3rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-3xl" />
                 <PenTool className="w-12 h-12 text-primary mx-auto mb-6 relative z-10" />
                 <h4 className="text-2xl font-black mb-4 relative z-10">Grammar Correction</h4>
                 <p className="text-sm opacity-70 relative z-10">Instant, non-intrusive feedback.</p>
              </div>
              <div className="p-12 rounded-[3rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-3xl" />
                 <Languages className="w-12 h-12 text-primary mx-auto mb-6 relative z-10" />
                 <h4 className="text-2xl font-black mb-4 relative z-10">Live Translation</h4>
                 <p className="text-sm opacity-70 relative z-10">Break down barriers instantly.</p>
              </div>
              <div className="p-12 rounded-[3rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-3xl" />
                 <Mic className="w-12 h-12 text-primary mx-auto mb-6 relative z-10" />
                 <h4 className="text-2xl font-black mb-4 relative z-10">Voice-to-Text</h4>
                 <p className="text-sm opacity-70 relative z-10">Visual learning reinforcement.</p>
              </div>
           </div>
        </div>
      )
    },
    // 10: Product Ecosystem
    {
      content: (
        <div className="w-full max-w-6xl text-center relative z-10">
           <SectionHeader tag="Ecosystem" title="The HappyTalk Web." />
           <div className="relative p-16 rounded-[4rem] border-4 border-slate-50 bg-white shadow-2xl">
              <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center mx-auto relative z-20 shadow-[0_0_50px_rgba(var(--primary),0.5)]">
                 <MessageCircle className="w-12 h-12 text-white" />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center pointer-events-none">
                 <div className="w-[80%] h-[80%] border-2 border-dashed border-slate-200 rounded-full animate-spin-slow" />
              </div>
              <div className="grid grid-cols-3 gap-8 mt-12 relative z-20">
                 {["Rooms", "Chat", "Feed", "Learning", "Events", "Watch Party"].map((v, i) => (
                   <div key={i} className="p-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest">{v}</div>
                 ))}
              </div>
           </div>
        </div>
      )
    },
    // 11: Unique Advantage
    {
      content: (
        <div className="w-full max-w-6xl text-center relative z-10">
           <SectionHeader tag="Advantage" title="Why We Win." />
           <div className="grid md:grid-cols-2 gap-8">
              <div className="p-12 rounded-[3rem] border border-slate-200 opacity-50">
                 <h3 className="text-2xl font-black mb-8">Traditional Apps</h3>
                 <ul className="space-y-4 text-left font-bold text-slate-500">
                    <li className="flex items-center gap-3"><XCircle className="w-5 h-5 text-red-400" /> Lonely experience</li>
                    <li className="flex items-center gap-3"><XCircle className="w-5 h-5 text-red-400" /> Rote memorization</li>
                    <li className="flex items-center gap-3"><XCircle className="w-5 h-5 text-red-400" /> Static content</li>
                 </ul>
              </div>
              <div className="p-12 rounded-[3rem] bg-slate-900 text-white shadow-2xl scale-105">
                 <h3 className="text-2xl font-black mb-8 text-primary">HappyTalk</h3>
                 <ul className="space-y-4 text-left font-bold">
                    <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> Social + Learning Combined</li>
                    <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> Real-time interaction</li>
                    <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-primary" /> Community-driven growth</li>
                 </ul>
              </div>
           </div>
        </div>
      )
    },
    // 12: Market Opportunity
    {
      content: (
        <div className="w-full max-w-7xl text-center">
           <SectionHeader tag="Market" title="Massive Global Demand." />
           <div className="grid md:grid-cols-3 gap-8">
              <div className="p-12 rounded-[4rem] bg-slate-50 border border-slate-100 flex flex-col justify-center">
                 <div className="text-6xl font-black text-slate-900 mb-4">#1</div>
                 <div className="text-xs font-black text-slate-500 uppercase tracking-widest">Language Learning Need</div>
              </div>
              <div className="p-12 rounded-[4rem] bg-primary text-white shadow-2xl scale-110 z-10 flex flex-col justify-center">
                 <div className="text-7xl font-black mb-4">$120B+</div>
                 <div className="text-xs font-black opacity-80 uppercase tracking-widest">Global Market Size</div>
              </div>
              <div className="p-12 rounded-[4rem] bg-slate-50 border border-slate-100 flex flex-col justify-center">
                 <div className="text-6xl font-black text-slate-900 mb-4">40%</div>
                 <div className="text-xs font-black text-slate-500 uppercase tracking-widest">Social Network Growth</div>
              </div>
           </div>
        </div>
      )
    },
    // 13: Target Users
    {
      content: (
        <div className="w-full max-w-7xl">
           <SectionHeader tag="Audience" title="Who is HappyTalk for?" />
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { i: BookOpen, t: "Students", d: "Looking to practice speaking outside the classroom." },
                { i: Briefcase, t: "Job Seekers", d: "Preparing for international interviews." },
                { i: Award, t: "Professionals", d: "Needing fluency for global networking." },
                { i: Globe, t: "Global Learners", d: "Anyone wanting to connect across borders." }
              ].map((u, i) => (
                <div key={i} className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 text-center flex flex-col items-center hover:bg-white hover:shadow-xl transition-all">
                   <u.i className="w-12 h-12 text-primary mb-6" />
                   <h4 className="text-lg font-black text-slate-900 mb-2">{u.t}</h4>
                   <p className="text-xs font-bold text-slate-500">{u.d}</p>
                </div>
              ))}
           </div>
        </div>
      )
    },
    // 14: Business Model
    {
      content: (
        <div className="w-full max-w-6xl text-center relative z-10">
           <SectionHeader tag="Monetization" title="Business Model." />
           <div className="grid md:grid-cols-3 gap-8">
              <div className="p-10 rounded-[3rem] bg-white border-2 border-slate-50 shadow-lg">
                 <Layout className="w-10 h-10 text-primary mx-auto mb-6" />
                 <h4 className="text-2xl font-black text-slate-900 mb-4">Freemium</h4>
                 <p className="text-sm text-slate-500 font-bold">Ad-supported basic access for global reach.</p>
              </div>
              <div className="p-10 rounded-[3rem] bg-slate-900 text-white shadow-2xl scale-105">
                 <Zap className="w-10 h-10 text-primary mx-auto mb-6" />
                 <h4 className="text-2xl font-black mb-4">Subscriptions</h4>
                 <p className="text-sm opacity-80 font-bold">Premium tiers for unlimited tools and access.</p>
              </div>
              <div className="p-10 rounded-[3rem] bg-white border-2 border-slate-50 shadow-lg">
                 <Heart className="w-10 h-10 text-primary mx-auto mb-6" />
                 <h4 className="text-2xl font-black text-slate-900 mb-4">Donations</h4>
                 <p className="text-sm text-slate-500 font-bold">Community support to keep the platform accessible.</p>
              </div>
           </div>
        </div>
      )
    },
    // 15: Pricing Plans
    {
      content: (
        <div className="w-full max-w-7xl">
           <SectionHeader tag="Pricing" title="Tiered For Growth." />
           <div className="flex overflow-x-auto gap-4 pb-12 pt-4 px-4 snap-x">
             <PricingCard tier="Free" price="$0" desc="Basic access" features={["Ad-supported", "Limited time"]} ctaText="Current" />
             <PricingCard tier="Basic" price="$5" desc="Regular practice" features={["Ad-free", "Unlimited translations"]} />
             <PricingCard tier="Plus" price="$15" desc="Enhanced tools" features={["Advanced filters", "Voice-to-text"]} />
             <PricingCard tier="Pro" price="$25" desc="Full mastery" features={["Unlimited Time", "Private Rooms"]} isFeatured={true} />
             <PricingCard tier="Elite" price="$50" desc="Global access" features={["Premium badge", "Discovery boost"]} />
             <PricingCard tier="Diamond" price="$75" desc="Power user" features={["Diamond ID", "1:1 Coaching"]} />
             <PricingCard tier="Titanium" price="$100" desc="Legendary" features={["Founder's Circle", "Lifetime Badge"]} />
           </div>
        </div>
      )
    },
    // 16: Traction / Potential
    {
      content: (
        <ContentLayout 
          tag="Traction" 
          title="Built to Scale."
        >
          <div className="space-y-8">
             <p className="text-xl font-medium">HappyTalk is designed for explosive, organic growth with a highly scalable infrastructure.</p>
             <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                   <TrendingUp className="w-8 h-8 text-primary" />
                   <div>
                      <div className="font-black text-slate-900 text-lg">Early-stage growth</div>
                      <div className="text-sm text-slate-500 font-bold">Viral loops integrated from day one.</div>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <Globe className="w-8 h-8 text-primary" />
                   <div>
                      <div className="font-black text-slate-900 text-lg">Scalable Globally</div>
                      <div className="text-sm text-slate-500 font-bold">Language-agnostic architecture.</div>
                   </div>
                </div>
             </div>
          </div>
        </ContentLayout>
      )
    },
    // 17: Growth Strategy
    {
      content: (
        <div className="w-full max-w-6xl text-center">
           <SectionHeader tag="Strategy" title="Go-to-Market." />
           <div className="grid md:grid-cols-3 gap-8">
              <div className="p-12 rounded-[3rem] bg-slate-50 border border-slate-100">
                 <div className="text-4xl font-black text-slate-900 mb-6">01</div>
                 <h4 className="text-xl font-black mb-4">Social Media</h4>
                 <p className="text-sm text-slate-500 font-bold">Content-led acquisition on TikTok and Instagram.</p>
              </div>
              <div className="p-12 rounded-[3rem] bg-slate-900 text-white shadow-xl scale-105">
                 <div className="text-4xl font-black text-primary mb-6">02</div>
                 <h4 className="text-xl font-black mb-4">Community</h4>
                 <p className="text-sm opacity-80 font-bold">University ambassador programs and partner events.</p>
              </div>
              <div className="p-12 rounded-[3rem] bg-slate-50 border border-slate-100">
                 <div className="text-4xl font-black text-slate-900 mb-6">03</div>
                 <h4 className="text-xl font-black mb-4">Referral Growth</h4>
                 <p className="text-sm text-slate-500 font-bold">In-app incentives for inviting study partners.</p>
              </div>
           </div>
        </div>
      )
    },
    // 18: Vision
    {
      content: (
        <div className="text-center w-full max-w-5xl relative z-10">
           <Globe className="w-32 h-32 text-primary mx-auto mb-12 animate-spin-slow drop-shadow-2xl" />
           <h2 className="text-7xl md:text-8xl font-black text-slate-900 tracking-tighter leading-none mb-8">
              Become the #1 Communication Platform.
           </h2>
           <p className="text-2xl text-slate-400 font-black tracking-widest uppercase">
              The Global Networking Hub.
           </p>
        </div>
      )
    },
    // 19: Funding Ask
    {
      content: (
        <div className="w-full max-w-6xl text-center relative z-10">
           <SectionHeader tag="Funding" title="Join the Journey." />
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {[
                { t: "Investment", i: TrendingUp },
                { t: "Mentorship", i: Users },
                { t: "Partnerships", i: Briefcase },
                { t: "Crowdfunding", i: Users }
              ].map((a, i) => (
                <div key={i} className="p-8 rounded-[2rem] bg-slate-50 hover:bg-slate-900 hover:text-white transition-colors border border-slate-100 flex flex-col items-center group">
                   <a.i className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                   <span className="font-black text-sm uppercase tracking-widest">{a.t}</span>
                </div>
              ))}
           </div>
           <p className="text-xl text-slate-500 font-bold max-w-2xl mx-auto">We are looking for strategic partners to accelerate global expansion and scale our server infrastructure.</p>
        </div>
      )
    },
    // 20: Call to Action
    {
      content: (
        <div className="text-center relative z-10 w-full max-w-5xl">
           <h2 className="text-[8rem] md:text-[12rem] font-black text-slate-900 tracking-tighter leading-none mb-12 mix-blend-multiply">Let's Talk.</h2>
           
           <div className="flex flex-col gap-6 items-center justify-center mb-16">
              <div className="flex gap-4">
                 <button className="px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-sm tracking-[0.2em] uppercase shadow-2xl hover:scale-105 transition-transform">
                   Join
                 </button>
                 <button className="px-10 py-5 bg-primary text-white rounded-[2rem] font-black text-sm tracking-[0.2em] uppercase shadow-2xl hover:scale-105 transition-transform">
                   Invest
                 </button>
                 <button className="px-10 py-5 bg-white border-4 border-slate-900 text-slate-900 rounded-[2rem] font-black text-sm tracking-[0.2em] uppercase shadow-2xl hover:scale-105 transition-transform">
                   Partner
                 </button>
              </div>
              <a href="mailto:happyytalk@gmail.com" className="font-black text-2xl text-slate-500 hover:text-primary transition-colors mt-8">happyytalk@gmail.com</a>
              <a href="https://happytalk.in" target="_blank" className="font-black text-2xl text-slate-500 hover:text-primary transition-colors">happytalk.in</a>
           </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="h-screen w-full bg-[#fdfdfd] overflow-hidden flex flex-col font-sans selection:bg-primary/20 selection:text-primary relative">
      {/* Navbar */}
      <div className="fixed top-0 w-full p-8 flex justify-between items-center z-50 pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto cursor-pointer" onClick={() => setCurrentSlide(0)}>
          <img src="/happytalk.png" className="w-10 h-10 object-contain" alt="Logo" />
          <span className="text-2xl font-black tracking-tighter text-slate-900">HappyTalk</span>
        </div>
        <div className="flex items-center gap-8">
           <div className="text-[10px] font-black text-slate-300 tracking-[0.5em] uppercase hidden md:block">
             Investor Pitch 2026 • Slide {currentSlide + 1}
           </div>
           <div className="h-1 w-32 bg-slate-100 rounded-full overflow-hidden">
             <motion.div 
               initial={false}
               animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
               className="h-full bg-primary"
             />
           </div>
        </div>
      </div>

      {/* Slide Content */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          <SlideWrapper key={currentSlide}>
            {slides[currentSlide].content}
          </SlideWrapper>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="fixed bottom-12 left-0 w-full flex justify-center gap-12 px-6 z-50">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
            currentSlide === 0 
            ? 'opacity-0 scale-50 pointer-events-none' 
            : 'bg-white text-slate-900 shadow-2xl border border-slate-100 hover:scale-110 active:scale-95'
          }`}
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
            currentSlide === slides.length - 1 
            ? 'opacity-0 scale-50 pointer-events-none' 
            : 'bg-slate-900 text-white shadow-2xl hover:scale-110 active:scale-95'
          }`}
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>

      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[1200px] h-[1200px] bg-primary/[0.04] rounded-full blur-[200px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[1200px] h-[1200px] bg-accent-purple/[0.04] rounded-full blur-[200px] translate-y-1/2 -translate-x-1/4" />
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.4] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>
    </div>
  );
}

const SectionHeader = ({ tag, title, subtext }) => (
  <div className="mb-16 text-center max-w-4xl mx-auto">
    {tag && (
      <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black text-[10px] tracking-[0.2em] uppercase mb-6">
        {tag}
      </span>
    )}
    <h2 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 tracking-tighter leading-none">
      {title}
    </h2>
    {subtext && <p className="text-slate-500 text-xl font-medium tracking-tight">{subtext}</p>}
  </div>
);
