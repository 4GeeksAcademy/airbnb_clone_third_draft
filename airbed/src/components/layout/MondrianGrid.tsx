import { ReactNode } from 'react';

interface MondrianGridProps {
  children: ReactNode;
  className?: string;
}

export default function MondrianGrid({ children, className = '' }: MondrianGridProps) {
  return (
    <div className={`grid border-4 border-mondrian-black bg-mondrian-white ${className}`} style={{ borderRadius: 0 }}>
      {children}
    </div>
  );
}
