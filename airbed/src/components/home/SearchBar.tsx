import React from 'react';

export default function SearchBar() {
  return (
    <form className="flex gap-2 mt-4">
      <input className="flex-1 border-2 border-mondrian-black px-4 py-2 font-body focus:bg-mondrian-yellow focus:outline-none" placeholder="Where" />
      <input className="w-32 border-2 border-mondrian-black px-4 py-2 font-body focus:bg-mondrian-yellow focus:outline-none" placeholder="Check-in" type="date" />
      <input className="w-32 border-2 border-mondrian-black px-4 py-2 font-body focus:bg-mondrian-yellow focus:outline-none" placeholder="Check-out" type="date" />
      <input className="w-24 border-2 border-mondrian-black px-4 py-2 font-body focus:bg-mondrian-yellow focus:outline-none" placeholder="Guests" type="number" min="1" />
      <button type="submit" className="bg-mondrian-red text-white font-heading uppercase px-6 py-2 border-2 border-mondrian-black hover:bg-mondrian-yellow hover:text-mondrian-black transition-colors">Search</button>
    </form>
  );
}
