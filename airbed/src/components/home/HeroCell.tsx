import React from 'react';

export default function HeroCell() {
  return (
    <section className="flex flex-col justify-center bg-mondrian-white border-l-4 border-mondrian-red p-12">
      <h1 className="font-heading text-6xl text-mondrian-black mb-2">YOUR STAY. YOUR CANVAS.</h1>
      <p className="font-body text-lg text-mondrian-black mb-6">Find rooms that feel like art.</p>
    </section>
  );
}
