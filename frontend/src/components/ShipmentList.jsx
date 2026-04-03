import React from 'react';

export default function ShipmentList({ vehicles }) {
  const getThemeVars = (type) => {
    switch (type) {
      case 'highRisk':
        return {
          borderColor: 'border-error',
          textColor: 'text-error',
          badgeBg: 'bg-error-container',
          badgeText: 'text-on-error-container',
        };
      case 'moderate':
        return {
          borderColor: 'border-secondary',
          textColor: 'text-secondary',
          badgeBg: 'bg-secondary-container',
          badgeText: 'text-on-secondary-container',
        };
      case 'safe':
      default:
        return {
          borderColor: 'border-primary',
          textColor: 'text-primary',
          badgeBg: 'bg-primary-container',
          badgeText: 'text-on-primary-container',
        };
    }
  };

  return (
    <section className="flex-1 overflow-y-auto bg-surface p-6 space-y-4 pb-24">
      <h2 className="font-headline font-bold text-sm uppercase tracking-widest text-on-surface-variant mb-4">Priority Logs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {vehicles.map((v) => {
          const theme = getThemeVars(v.routeType);
          const formattedEta =
            v.baseEtaDelay > 0 ? `+${v.baseEtaDelay}m ETA` :
            v.baseEtaDelay < 0 ? `${v.baseEtaDelay}m ETA` : "On Time";

          return (
            <div key={v.id} className={`bg-surface-container-low rounded-xl overflow-hidden flex items-center border-l-4 ${theme.borderColor} p-4 hover:bg-surface-container transition-colors group cursor-pointer`}>
              <div className="flex-1 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-on-surface">{v.id}</span>
                  <span className="text-[10px] text-on-surface-variant">•</span>
                  <span className="text-[10px] uppercase font-mono text-on-surface-variant">{v.route}</span>
                </div>
                <p className="text-sm font-headline text-on-surface">{v.event}</p>
              </div>
              <div className="text-right flex flex-col items-end gap-2">
                <span className={`font-mono text-xs ${theme.textColor} font-bold`}>{formattedEta}</span>
                <div className={`${theme.badgeBg} ${theme.badgeText} text-[10px] px-2 py-0.5 rounded-full font-bold uppercase`}>
                  {v.status}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
