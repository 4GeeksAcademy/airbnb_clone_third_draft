import React from 'react';

export default function NavBar() {
  return (
    <nav className="flex items-center justify-between bg-mondrian-blue border-b-4 border-mondrian-black px-8 py-4">
      <span className="font-display text-3xl text-mondrian-white tracking-widest select-none">AirBed</span>
      <ul className="flex gap-8 font-body text-mondrian-white uppercase text-sm">
        <li className="hover:text-mondrian-yellow transition-colors cursor-pointer">Explore</li>
        <li className="hover:text-mondrian-yellow transition-colors cursor-pointer">Wishlists</li>
        <li className="hover:text-mondrian-yellow transition-colors cursor-pointer">Log In</li>
      </ul>
    </nav>
  );
}
