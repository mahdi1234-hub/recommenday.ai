import Link from "next/link";
import { ArrowRight, Cpu, Radar, ShieldAlert, Sparkles, Brain, BarChart3, Search, Layers, Zap, GitBranch, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ParticleCanvas } from "@/components/landing/particle-canvas";
import { Counter } from "@/components/landing/counter";

export default function LandingPage() {
  return (
    <div className="bg-[#050505] min-h-screen text-neutral-200 antialiased relative" style={{ fontFamily: "'Inter', sans-serif" }}>
      <ParticleCanvas />

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 lg:px-12 py-6 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-teal-400" />
          <span className="text-lg font-medium tracking-tight">Recommenday.ai</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-neutral-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#models" className="hover:text-white transition-colors">Models</a>
          <a href="#analytics" className="hover:text-white transition-colors">Analytics</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth/signin">
            <Button variant="ghost" size="sm" className="text-neutral-300 hover:text-white">Sign In</Button>
          </Link>
          <Link href="/auth/signin">
            <Button size="sm" className="bg-teal-500 hover:bg-teal-400 text-black font-medium">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section - Inspired by reference design */}
      <section className="relative z-10 w-full max-w-[1400px] mx-auto px-4 lg:px-12 mt-8 lg:mt-12">
        <div className="rounded-xl p-[1px] shadow-2xl shadow-black/80 gradient-border">
          <div className="bg-[#0f1115] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[85vh] relative" style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.02)" }}>

            {/* Corner Markers */}
            <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/20 z-20 pointer-events-none" />
            <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/20 z-20 pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/20 z-20 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/20 z-20 pointer-events-none" />

            {/* Left Panel */}
            <div className="lg:col-span-7 bg-[#E5E7EB] text-neutral-900 p-8 lg:p-16 flex flex-col justify-between relative overflow-hidden">
              {/* Architectural Grid Lines */}
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-black/10 -translate-x-1/2 z-0" />
              <div className="absolute left-0 right-0 top-[60%] h-[1px] bg-black/10 -translate-y-1/2 z-0" />
              <div className="absolute top-[60%] left-1/2 w-[110%] aspect-square rounded-full border border-black/10 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none" />
              <div className="absolute top-[60%] left-1/2 w-[200%] h-[1px] bg-black/10 -translate-x-1/2 -translate-y-1/2 rotate-[35deg] z-0 origin-center pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full justify-between">
                {/* Top Logo */}
                <div className="flex items-center gap-3 text-xs font-medium tracking-widest uppercase text-neutral-800 opacity-0 animate-fade-in-up">
                  <Cpu className="w-5 h-5" />
                  RECOMMENDAY V1.0
                </div>

                {/* Hero Typography */}
                <div className="my-auto py-16">
                  <h1 className="text-7xl lg:text-9xl tracking-tighter leading-none font-light text-black flex flex-col">
                    <span className="opacity-0 animate-fade-in-up animation-delay-100">Intelligent</span>
                    <span className="opacity-0 animate-fade-in-up animation-delay-200">Recommendation</span>
                    <span className="opacity-0 animate-fade-in-up animation-delay-300">Engine</span>
                  </h1>
                </div>

                {/* Bottom Footer */}
                <div className="flex flex-col gap-8 opacity-0 animate-fade-in-up animation-delay-400">
                  <h2 className="text-xl lg:text-2xl font-light tracking-tight text-neutral-700">AI-Powered Personalization at Scale</h2>
                  <div className="flex items-center gap-4 border-t border-black/10 pt-6 w-full max-w-md">
                    <div className="w-8 h-[2px] bg-black" />
                    <span className="text-xs font-medium tracking-widest uppercase text-neutral-500">Powered by Cerebras LLM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 flex flex-col border-t border-white/5 lg:border-t-0 lg:border-l border-black/20 bg-[#0A0A0C]">

              {/* Top Right - Teal Accent */}
              <div className="flex-1 bg-teal-500 text-black p-8 lg:p-12 relative flex flex-col justify-between group overflow-hidden cursor-pointer transition-colors duration-500 hover:bg-teal-400 opacity-0 animate-fade-in-up animation-delay-500">
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                <div className="relative z-10 flex justify-end">
                  <Radar className="w-7 h-7 opacity-80" />
                </div>
                <div className="relative z-10 mt-auto mb-12 lg:mb-20">
                  <Counter target={30000} />
                  <div className="text-lg lg:text-xl font-normal tracking-tight opacity-90">Recommendations / Second</div>
                </div>
                <div className="relative z-10 border-t border-black/20 pt-6 flex justify-between items-center mt-auto">
                  <span className="text-xs font-medium tracking-widest uppercase opacity-80">Real-Time Engine</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>

              {/* Bottom Right - Dark */}
              <div className="flex-1 bg-[#16181D] text-white p-8 lg:p-12 relative flex flex-col justify-between group overflow-hidden cursor-pointer transition-colors duration-500 hover:bg-[#1C1F26] border-t border-white/5 opacity-0 animate-fade-in-up animation-delay-600">
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-300" />
                <div className="relative z-10 flex justify-end">
                  <ShieldAlert className="w-7 h-7 text-neutral-500 group-hover:text-teal-400 transition-colors duration-300" />
                </div>
                <div className="relative z-10 mt-auto mb-12 lg:mb-20">
                  <Counter target={12} />
                  <div className="text-lg lg:text-xl font-normal tracking-tight text-neutral-400">ML Model Ensemble</div>
                </div>
                <div className="relative z-10 border-t border-white/10 pt-6 flex justify-between items-center mt-auto">
                  <span className="text-xs font-medium tracking-widest uppercase text-neutral-500">CF + CBF + Hybrid</span>
                  <ArrowRight className="w-5 h-5 text-neutral-500 group-hover:translate-x-2 group-hover:text-teal-400 transition-all duration-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-12 py-24 lg:py-32">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-teal-500/30 text-teal-400">Features</Badge>
          <h2 className="text-4xl lg:text-6xl font-light tracking-tighter mb-4">Everything You Need</h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">Complete recommendation engine with collaborative filtering, content-based models, semantic search, and real-time analytics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: Brain, title: "Collaborative Filtering", desc: "Matrix Factorization, KNN, and Association Rules learn from user behavior patterns across your entire userbase.", color: "text-teal-400" },
            { icon: Layers, title: "Content-Based Models", desc: "Analyze item properties, descriptions, and embeddings for cold-start scenarios when interaction data is sparse.", color: "text-blue-400" },
            { icon: Sparkles, title: "beeFormer Transformer", desc: "Proprietary transformer combining CF and CBF strengths through sentence embedding trained on interaction data.", color: "text-purple-400" },
            { icon: Search, title: "Semantic Search", desc: "LLM-powered search understands intent and context beyond keyword matching for accurate, context-aware results.", color: "text-emerald-400" },
            { icon: GitBranch, title: "A/B Testing", desc: "Run experiments comparing recommendation strategies with statistical significance tracking and automatic winner selection.", color: "text-orange-400" },
            { icon: BarChart3, title: "Real-Time Analytics", desc: "Monitor CTR, conversion rates, and recommendation quality with sub-second dashboards and alerting.", color: "text-pink-400" },
            { icon: Zap, title: "ReQL Engine", desc: "Elegant query language for business rules with an AI assistant that converts natural language to ReQL expressions.", color: "text-yellow-400" },
            { icon: Users, title: "Semantic Segments", desc: "AI discovers niche clusters of items and users, then automatically names them with meaningful labels.", color: "text-cyan-400" },
            { icon: Cpu, title: "30K+ Req/Second", desc: "High-performance engine capable of serving over 30,000 personalized recommendations per second.", color: "text-red-400" },
          ].map((feature, i) => (
            <div key={i} className="group bg-[#0f1115] border border-white/5 rounded-xl p-6 hover:border-white/10 transition-all duration-300 hover:bg-[#12141a]">
              <feature.icon className={`w-8 h-8 ${feature.color} mb-4`} />
              <h3 className="text-lg font-medium tracking-tight mb-2">{feature.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Models Section */}
      <section id="models" className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-12 py-24 lg:py-32 border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge variant="outline" className="mb-4 border-teal-500/30 text-teal-400">ML Models</Badge>
            <h2 className="text-4xl lg:text-5xl font-light tracking-tighter mb-6">Ensemble Intelligence</h2>
            <p className="text-neutral-400 text-lg mb-8">Our model ensemble combines the best of collaborative filtering, content-based, and hybrid approaches for optimal recommendation quality.</p>

            <div className="space-y-4">
              {[
                { name: "Matrix Factorization (ALS)", accuracy: "94.2%" },
                { name: "Neural CF (BPR)", accuracy: "92.8%" },
                { name: "Content-Based (SBERT)", accuracy: "89.5%" },
                { name: "Hybrid beeFormer", accuracy: "96.1%" },
                { name: "Association Rules (FP-Growth)", accuracy: "87.3%" },
              ].map((model, i) => (
                <div key={i} className="flex items-center justify-between bg-[#0f1115] border border-white/5 rounded-lg px-5 py-3">
                  <span className="text-sm font-medium">{model.name}</span>
                  <span className="text-sm text-teal-400 font-mono">{model.accuracy}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0f1115] border border-white/5 rounded-xl p-8">
            <div className="text-xs font-medium tracking-widest uppercase text-neutral-500 mb-6">Model Pipeline</div>
            <div className="space-y-3">
              {["Data Ingestion", "Feature Engineering", "Model Training", "Ensemble Blending", "A/B Evaluation", "Production Serving"].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono ${i < 4 ? "bg-teal-500/20 text-teal-400" : "bg-white/5 text-neutral-500"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="flex-1 h-[1px] bg-white/10" />
                  <span className="text-sm text-neutral-300">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-[1400px] mx-auto px-4 lg:px-12 py-24 lg:py-32 border-t border-white/5">
        <div className="text-center">
          <h2 className="text-4xl lg:text-6xl font-light tracking-tighter mb-6">Start Building Today</h2>
          <p className="text-neutral-400 text-lg max-w-xl mx-auto mb-8">Deploy intelligent recommendations in minutes. No ML expertise required.</p>
          <Link href="/auth/signin">
            <Button size="lg" className="bg-teal-500 hover:bg-teal-400 text-black font-medium text-lg px-8 py-6">
              Launch Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-4 lg:px-12 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span>Recommenday.ai</span>
          </div>
          <div className="text-xs text-neutral-600">Powered by Cerebras LLM &bull; Built with Next.js &bull; 2024</div>
        </div>
      </footer>
    </div>
  );
}
