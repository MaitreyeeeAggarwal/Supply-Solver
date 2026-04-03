import React from 'react';

export default function StatStrip({ active, atRisk, delayed }) {
  return (
    <section className="bg-surface-container-low px-6 py-3 flex gap-8 items-center border-b border-outline-variant/5">
      <div className="flex flex-col">
        <span className="text-[10px] font-mono text-on-surface-variant uppercase">Fleet Active</span>
        <span className="font-headline font-bold text-xl text-primary leading-none">{active.toLocaleString()}</span>
      </div>
      <div className="h-8 w-px bg-outline-variant/20"></div>
      <div className="flex flex-col">
        <span className="text-[10px] font-mono text-on-surface-variant uppercase text-secondary">At Risk</span>
        <span className="font-headline font-bold text-xl text-secondary leading-none">{atRisk.toString().padStart(2, '0')}</span>
      </div>
      <div className="h-8 w-px bg-outline-variant/20"></div>
      <div className="flex flex-col">
        <span className="text-[10px] font-mono text-on-surface-variant uppercase text-error">Delayed</span>
        <span className="font-headline font-bold text-xl text-error leading-none">{delayed.toString().padStart(2, '0')}</span>
      </div>
    </section>
  );
}
