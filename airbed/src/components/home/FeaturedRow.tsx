import React from 'react';

export default function FeaturedRow() {
  // Placeholder for featured listings
  return (
    <section className="mt-8 border-t-4 border-mondrian-black pt-6">
      <h2 className="font-heading text-2xl mb-4">Popular Listings</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* ListingCard components will go here */}
        <div className="border-2 border-mondrian-black bg-mondrian-white p-4">Card 1</div>
        <div className="border-2 border-mondrian-black bg-mondrian-white p-4">Card 2</div>
        <div className="border-2 border-mondrian-black bg-mondrian-white p-4">Card 3</div>
        <div className="border-2 border-mondrian-black bg-mondrian-white p-4">Card 4</div>
      </div>
    </section>
  );
}
