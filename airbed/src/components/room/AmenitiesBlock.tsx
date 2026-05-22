import React from 'react';

interface AmenitiesBlockProps {
  amenities: string[];
}

export default function AmenitiesBlock({ amenities }: AmenitiesBlockProps) {
  return (
    <section className="mt-6">
      <h3 className="font-heading uppercase text-lg mb-2 border-b-2 border-mondrian-black pb-1">Amenities</h3>
      <ul>
        {amenities.map((amenity) => (
          <li key={amenity} className="flex items-center gap-2 border-b-2 border-mondrian-black py-2 font-body">
            {/* Icon placeholder */}
            <span className="w-5 h-5 bg-mondrian-yellow inline-block rounded-none" />
            {amenity}
          </li>
        ))}
      </ul>
    </section>
  );
}
