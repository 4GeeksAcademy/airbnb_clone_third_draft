import React from 'react';

interface PhotoGridProps {
  images: string[];
}

export default function PhotoGrid({ images }: PhotoGridProps) {
  return (
    <div className="grid grid-cols-3 grid-rows-2 gap-1 border-2 border-mondrian-black">
      <img src={images[0]} alt="Main" className="col-span-2 row-span-2 object-cover w-full h-full border-mondrian-black" />
      <img src={images[1]} alt="2" className="object-cover w-full h-full border-mondrian-black" />
      <img src={images[2]} alt="3" className="object-cover w-full h-full border-mondrian-black" />
      <img src={images[3]} alt="4" className="object-cover w-full h-full border-mondrian-black" />
    </div>
  );
}
