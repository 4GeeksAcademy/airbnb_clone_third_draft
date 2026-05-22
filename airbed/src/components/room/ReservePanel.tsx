import React from 'react';

interface ReservePanelProps {
  price: number;
  originalPrice?: number;
  isRareFind?: boolean;
}

export default function ReservePanel({ price, originalPrice, isRareFind }: ReservePanelProps) {
  return (
    <aside className="sticky top-4 bg-mondrian-yellow border-4 border-mondrian-black p-6 flex flex-col gap-4 w-full max-w-xs">
      <div className="flex items-center gap-2">
        {originalPrice && (
          <span className="line-through text-gray-400 font-body">${originalPrice}</span>
        )}
        <span className="font-heading text-2xl text-mondrian-red font-bold">${price}</span>
        <span className="font-body">/ night</span>
      </div>
      <input type="date" className="border-2 border-mondrian-black bg-white font-body px-3 py-2" placeholder="Check-in" />
      <input type="date" className="border-2 border-mondrian-black bg-white font-body px-3 py-2" placeholder="Check-out" />
      <input type="number" min="1" className="border-2 border-mondrian-black bg-white font-body px-3 py-2" placeholder="Guests" />
      <button className="bg-mondrian-red text-white font-heading text-xl uppercase w-full border-2 border-mondrian-black hover:bg-mondrian-blue transition-colors py-3">Reserve</button>
      {isRareFind && <span className="bg-mondrian-red text-white font-body px-2 py-1 text-xs">Rare find!</span>}
    </aside>
  );
}
