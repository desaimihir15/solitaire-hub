"use client";
import { useState, useEffect } from "react";

type Card = { id: string; rank: number; suit: "S"|"H"|"D"|"C"; faceUp: boolean };
const SUIT_SYMBOL: Record<string, string> = { S: "♠", H: "♥", D: "♦", C: "♣" };
const RANK_LABEL: Record<number, string> = { 1:"A", 2:"2", 3:"3", 4:"4", 5:"5", 6:"6", 7:"7", 8:"8", 9:"9", 10:"10", 11:"J", 12:"Q", 13:"K" };

// Helper: Card Component
function SolitaireCard({ card, isSelected, onClick }: { card: Card, isSelected?: boolean, onClick?: () => void }) {
  if (!card.faceUp) return <div className="playing-card playing-card-back" onClick={onClick}></div>;
  const colorClass = card.suit === "H" || card.suit === "D" ? "card-red" : "card-black";
  return (
    <div className={`playing-card ${colorClass} ${isSelected ? "selected-card" : ""}`} onClick={onClick}>
      <div className="card-corner">
        <span>{RANK_LABEL[card.rank]}</span>
        <small>{SUIT_SYMBOL[card.suit]}</small>
      </div>
      <div className="card-center-suit">{SUIT_SYMBOL[card.suit]}</div>
      <div className="card-corner card-corner-bottom">
        <span>{RANK_LABEL[card.rank]}</span>
        <small>{SUIT_SYMBOL[card.suit]}</small>
      </div>
    </div>
  );
}

export default function SolitaireGame({ engine }: { engine: string }) {
  // Demo State for Klondike
  const [tableau, setTableau] = useState<Card[][]>(Array(7).fill([]));
  const [foundations, setFoundations] = useState<Card[][]>(Array(4).fill([]));
  const [stock, setStock] = useState<Card[]>([]);
  const [waste, setWaste] = useState<Card[]>([]);

  // Simple Deal Function to render the massive board instantly
  useEffect(() => {
    // Basic mock deal to show the visual scale
    const mockDeck: Card[] = [];
    const suits: ("S"|"H"|"D"|"C")[] = ["S","H","D","C"];
    for(let i=0; i<52; i++) {
      mockDeck.push({ id: `c-${i}`, rank: (i%13)+1, suit: suits[i%4], faceUp: true });
    }
    
    const initialTableau = Array(7).fill([]);
    initialTableau[0] = [{...mockDeck[0], faceUp: true}];
    initialTableau[1] = [{...mockDeck[1], faceUp: false}, {...mockDeck[2], faceUp: true}];
    initialTableau[2] = [{...mockDeck[3], faceUp: false}, {...mockDeck[4], faceUp: false}, {...mockDeck[5], faceUp: true}];
    initialTableau[3] = [{...mockDeck[6], faceUp: false}, {...mockDeck[7], faceUp: false}, {...mockDeck[8], faceUp: true}];
    
    setTableau(initialTableau);
    setWaste([{...mockDeck[50], faceUp: true}]);
    setStock(mockDeck.slice(15, 30));
  }, [engine]);

  return (
    <div className="felt-board">
      {/* TOP ROW: STOCK, WASTE & FOUNDATIONS */}
      <div className="flex gap-4 mb-8">
        <div className="pile-slot cursor-pointer">
          {stock.length > 0 ? <div className="playing-card playing-card-back"></div> : <div className="text-white/30 text-center mt-12 font-bold">RECYCLE</div>}
        </div>
        <div className="pile-slot">
          {waste.length > 0 && <SolitaireCard card={waste[0]} />}
        </div>
        <div className="flex-1"></div>
        {foundations.map((f, i) => (
          <div key={`f-${i}`} className="pile-slot flex items-center justify-center">
            {f.length > 0 ? <SolitaireCard card={f[f.length-1]} /> : <span className="text-4xl text-white/20">A</span>}
          </div>
        ))}
      </div>

      {/* TABLEAU COLUMNS (MASSIVE SPACING) */}
      <div className="flex gap-4">
        {tableau.map((col, colIdx) => (
          <div key={`col-${colIdx}`} className="tableau-pile">
            {col.length === 0 ? (
               <div className="pile-slot flex items-center justify-center"><span className="text-4xl text-white/20">K</span></div>
            ) : (
               col.map((card, cardIdx) => {
                 let topOffset = 0;
                 for (let i = 0; i < cardIdx; i++) topOffset += col[i].faceUp ? 36 : 20; // 36px/20px Spacious Overlap
                 return (
                   <div key={card.id} className="absolute-card" style={{ top: `${topOffset}px`, zIndex: cardIdx }}>
                     <SolitaireCard card={card} />
                   </div>
                 );
               })
            )}
          </div>
        ))}
      </div>
    </div>
  );
}