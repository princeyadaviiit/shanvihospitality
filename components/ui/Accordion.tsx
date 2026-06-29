'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
  className?: string;
}

interface AccordionProps {
  children: React.ReactNode;
  className?: string;
  allowMultiple?: boolean;
}

export function AccordionItem({
  title,
  children,
  isOpen: controlledIsOpen,
  onToggle,
  className = '',
}: AccordionItemProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  // Support controlled and uncontrolled modes
  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    }
    if (!isControlled) {
      setInternalIsOpen((prev) => !prev);
    }
  };

  return (
    <div className={`border border-gray-200 rounded-md overflow-hidden ${className}`}>
      <button
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-cream-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-deep-saffron focus:ring-inset min-h-[44px]"
        onClick={handleToggle}
        aria-expanded={isOpen}
      >
        <span className="font-inter font-semibold text-royal-navy pr-4">{title}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={20} className="text-deep-saffron" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 py-4 bg-white border-t border-gray-100 text-gray-700 font-inter text-sm leading-relaxed">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Accordion({ children, className = '', allowMultiple = false }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set());

  const childArray = React.Children.toArray(children);

  return (
    <div className={`space-y-2 ${className}`}>
      {childArray.map((child, index) => {
        if (!React.isValidElement(child)) return child;

        // If the child already has isOpen/onToggle props, render as-is (uncontrolled)
        if (child.props.isOpen !== undefined || child.props.onToggle !== undefined) {
          return child;
        }

        // Controlled mode via Accordion parent
        const isOpen = allowMultiple ? openIndices.has(index) : openIndex === index;

        const handleToggle = () => {
          if (allowMultiple) {
            setOpenIndices((prev) => {
              const next = new Set(prev);
              if (next.has(index)) {
                next.delete(index);
              } else {
                next.add(index);
              }
              return next;
            });
          } else {
            setOpenIndex((prev) => (prev === index ? null : index));
          }
        };

        return React.cloneElement(child as React.ReactElement<AccordionItemProps>, {
          isOpen,
          onToggle: handleToggle,
        });
      })}
    </div>
  );
}
