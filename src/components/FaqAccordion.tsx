import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  readonly q: string;
  readonly a: string;
}

interface FaqAccordionProps {
  items: readonly FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps): React.JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? 'border-wird-gold/45 bg-wird-emerald/45'
                : 'border-wird-gold/20 bg-wird-deep/75 hover:border-wird-gold/35'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
            >
              <span className="text-sm font-bold text-wird-ivory sm:text-base">{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-wird-goldSoft transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen ? (
              <div className="border-t border-wird-gold/15 px-5 py-4 text-sm leading-relaxed text-wird-muted">
                {item.a}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
