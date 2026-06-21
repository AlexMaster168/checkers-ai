'use client';

import { motion } from 'framer-motion';
import { VariantConfig } from '@/lib/game/types';

interface RulesDisplayProps {
  config: VariantConfig;
}

export default function RulesDisplay({ config }: RulesDisplayProps) {
  const sections = config.rules.split('\n\n').filter((s) => s.trim());

  return (
    <div className="prose prose-lg max-w-none">
      {sections.map((section, idx) => {
        const lines = section.split('\n').filter((l) => l.trim());
        const isTitle = lines[0]?.startsWith('#');
        const isSubtitle = lines[0]?.startsWith('##');

        if (isTitle) {
          return (
            <motion.h1
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="text-3xl font-bold text-gray-900 mb-4"
            >
              {lines[0].replace(/^#\s*/, '')}
            </motion.h1>
          );
        }

        if (isSubtitle) {
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="mt-6 mb-3"
            >
              <h2 className="text-xl font-bold text-gray-800 border-b-2 border-amber-400 pb-1 inline-block">
                {lines[0].replace(/^##\s*/, '')}
              </h2>
              {lines.slice(1).map((line, lidx) => (
                <p key={lidx} className="text-gray-700 mt-2 leading-relaxed">
                  {formatLine(line)}
                </p>
              ))}
            </motion.div>
          );
        }

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="mt-2"
          >
            {lines.map((line, lidx) => (
              <p key={lidx} className="text-gray-700 leading-relaxed">
                {formatLine(line)}
              </p>
            ))}
          </motion.div>
        );
      })}
    </div>
  );
}

function formatLine(line: string): React.ReactNode {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}
