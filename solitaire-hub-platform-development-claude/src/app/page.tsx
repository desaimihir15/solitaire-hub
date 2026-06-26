"use client";
import { useState, useEffect } from "react";
import SolitaireGame from "@/components/SolitaireGame";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"play" | "games" | "rules" | "strategy">("play");
  const [theme, setTheme] = useState<"royal" | "casino" | "dark">("royal");
  const [activeEngine, setActiveEngine] = useState<"klondike" | "spider" | "freecell" | "pyramid">("klondike");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleGameSelect = (engine: any) => {
    setActiveEngine(engine);
    setActiveTab("play");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* 1. CLEAN TOP HEADER WITH TABS */}
      <header className="top-header">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-black text-white tracking-tight">Solitaire Hub</h1>
          <nav className="hidden md:flex ml-8 h-full">
            <div className={`nav-tab ${activeTab === "play" ? "active" : ""}`} onClick={() => setActiveTab("play")}>Play Game</div>
            <div className={`nav-tab ${activeTab === "games" ? "active" : ""}`} onClick={() => setActiveTab("games")}>All 12 Games</div>
            <div className={`nav-tab ${activeTab === "rules" ? "active" : ""}`} onClick={() => setActiveTab("rules")}>Rules & How to Play</div>
            <div className={`nav-tab ${activeTab === "strategy" ? "active" : ""}`} onClick={() => setActiveTab("strategy")}>Strategies</div>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-white/50 uppercase tracking-widest mr-2">Theme</span>
          <select 
            className="bg-white/10 border border-white/20 text-white rounded-md px-3 py-1.5 font-semibold outline-none cursor-pointer"
            value={theme} 
            onChange={(e) => setTheme(e.target.value as any)}
          >
            <option value="royal" className="bg-slate-900 text-white">Royal Blue</option>
            <option value="casino" className="bg-slate-900 text-white">Casino Green</option>
            <option value="dark" className="bg-slate-900 text-white">Midnight Dark</option>
          </select>
        </div>
      </header>

      <main className="spa-container flex-1 w-full">
        {/* 2. PLAY GAME TAB (NO TEXT, JUST MASSIVE GAME & ADS) */}
        {activeTab === "play" && (
          <div className="animate-in fade-in duration-300">
            <div className="ad-leaderboard">728x90 LEADERBOARD AD</div>
            <div className="flex gap-4 items-start justify-center">
              <aside className="hidden xl:block"><div className="ad-skyscraper">160x600 AD</div></aside>
              <div className="flex-1 w-full">
                <SolitaireGame engine={activeEngine} />
              </div>
              <aside className="hidden xl:block"><div className="ad-skyscraper">160x600 AD</div></aside>
            </div>
          </div>
        )}

        {/* 3. ALL 12 GAMES LIST TAB */}
        {activeTab === "games" && (
          <div className="animate-in fade-in duration-300 max-w-5xl mx-auto mt-8">
            <h2 className="text-4xl font-black mb-8 text-center text-white">Choose Your Challenge</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { id: "klondike", name: "Klondike", desc: "Classic Turn 1 & 3", ready: true },
                { id: "spider", name: "Spider", desc: "1, 2, 4 Suits", ready: true },
                { id: "freecell", name: "FreeCell", desc: "Strategic 4 Cells", ready: true },
                { id: "pyramid", name: "Pyramid", desc: "Pair to 13", ready: true },
                { id: "golf", name: "Golf", desc: "Coming Soon", ready: false },
                { id: "yukon", name: "Yukon", desc: "Coming Soon", ready: false },
                { id: "tripeaks", name: "TriPeaks", desc: "Coming Soon", ready: false },
                { id: "scorpion", name: "Scorpion", desc: "Coming Soon", ready: false },
              ].map(game => (
                <button 
                  key={game.id} 
                  onClick={() => game.ready && handleGameSelect(game.id)}
                  className={`p-6 rounded-2xl border ${game.ready ? 'bg-white/10 border-white/30 hover:bg-white/20 hover:-translate-y-2 cursor-pointer' : 'bg-black/20 border-white/5 opacity-50 cursor-not-allowed'} transition-all text-left flex flex-col items-center justify-center`}
                >
                  <div className="text-xl font-bold text-white mb-2">{game.name}</div>
                  <div className="text-sm text-white/70">{game.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 4. RULES & SEO CONTENT TAB */}
        {(activeTab === "rules" || activeTab === "strategy") && (
          <div className="animate-in fade-in duration-300 max-w-3xl mx-auto mt-8 bg-black/20 p-8 rounded-3xl border border-white/10">
            <h2 className="text-4xl font-black mb-6 text-white">{activeTab === "rules" ? "How to Play Solitaire" : "Winning Strategies"}</h2>
            <div className="prose prose-invert prose-lg text-white/80 space-y-6">
              <p>Welcome to the ultimate guide for playing Free Online Solitaire. Our premium platform supports massive cards and professional rules for Klondike, Spider, FreeCell, and Pyramid.</p>
              <h3 className="text-2xl font-bold text-white mt-8">Classic Klondike Rules</h3>
              <p>The goal is to move all 52 cards to the four foundation piles, building each suit from Ace to King. The tableau columns are built downward in alternating colors. Empty columns can only be filled with a King.</p>
              <h3 className="text-2xl font-bold text-white mt-8">Spider Solitaire Rules</h3>
              <p>Assemble 13 cards of a suit, in descending sequence from King to Ace. Once a full sequence is formed, it is removed from the board. Play with 1, 2, or 4 suits depending on your skill level.</p>
              <h3 className="text-2xl font-bold text-white mt-8">FreeCell & Pyramid</h3>
              <p>FreeCell requires you to use four empty storage cells strategically to unblock cards. Pyramid challenges you to pair exposed cards that add up exactly to 13 (e.g., 8 and 5, or a single King).</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}