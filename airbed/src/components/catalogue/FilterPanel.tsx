import React from 'react';

const filters = [
  'Price',
  'Rooms',
  'Amenities',
  'Dates',
];

export default function FilterPanel() {
  return (
    <div className="sticky top-0 z-10 bg-mondrian-black text-mondrian-white font-body flex gap-4 px-8 py-3 border-b-4 border-mondrian-black">
      {filters.map((filter) => (
        <button
          key={filter}
          className="border-2 border-mondrian-black bg-mondrian-white text-mondrian-black px-4 py-2 uppercase font-bold hover:bg-mondrian-yellow transition-colors"
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
