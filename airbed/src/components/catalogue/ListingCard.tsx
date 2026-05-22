import React from 'react';
import { Listing } from '../../types/listing';

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <div className="border-2 border-mondrian-black bg-mondrian-white flex flex-col">
      <div className="aspect-square w-full overflow-hidden border-b-2 border-mondrian-black">
        <img src={listing.images[0]} alt={listing.title} className="object-cover w-full h-full" />
      </div>
      <div className="p-4 flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <h3 className="font-heading text-lg text-mondrian-black">{listing.title}</h3>
          <span className="bg-mondrian-red text-white font-body px-2 py-1 rounded-none">${listing.pricePerNight}</span>
        </div>
        <div className="text-xs font-body text-mondrian-black">{listing.city}, {listing.state}</div>
        <div className="flex items-center gap-1 text-mondrian-yellow font-body text-sm">
          <span>★</span>
          <span>{listing.rating}</span>
        </div>
      </div>
    </div>
  );
}
