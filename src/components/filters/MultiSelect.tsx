import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, Check } from 'lucide-react';

interface MultiSelectProps {
    options: string[];
    value: string[];
    onChange: (val: string[]) => void;
    placeholder: string;
}

export function MultiSelect({ options, value, onChange, placeholder }: MultiSelectProps) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const toggleAll = () => {
        if (value.length === options.length) {
            onChange([]);
        } else {
            onChange([...options]);
        }
    };

    const toggleOne = (opt: string) => {
        if (value.includes(opt)) {
            onChange(value.filter(v => v !== opt));
        } else {
            onChange([...value, opt]);
        }
    };

    const label = value.length === options.length || value.length === 0
        ? placeholder
        : `נבחרו ${value.length} פריטים`;

    return (
        <div className="relative w-full" ref={ref}>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex w-full items-center justify-between rounded-md border border-[var(--color-primary-border)] bg-[var(--color-card-bg)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] shadow-sm cursor-pointer"
            >
                <span className="truncate">{label}</span>
                <ChevronDown className="h-4 w-4 opacity-50 mr-2" />
            </button>

            {open && (
                <div className="absolute z-10 top-full mt-1 w-full rounded-md border border-[var(--color-primary-border)] bg-[var(--color-card-bg)] shadow-md max-h-60 overflow-auto">
                    <div className="p-1">
                        <button
                            type="button"
                            onClick={toggleAll}
                            className="w-full text-start px-2 py-1.5 text-sm font-semibold hover:bg-black/5 rounded-sm cursor-pointer"
                        >
                            {value.length === options.length ? 'נקה הכל' : 'בחר הכל'}
                        </button>
                        <div className="h-px bg-black/5 my-1" />
                        {options.map(opt => {
                            const selected = value.includes(opt);
                            return (
                                <button
                                    type="button"
                                    key={opt}
                                    onClick={() => toggleOne(opt)}
                                    className="w-full flex items-center px-2 py-1.5 text-sm hover:bg-black/5 rounded-sm cursor-pointer text-start"
                                >
                                    <div className={cn("ml-2 h-4 w-4 rounded-sm border flex items-center justify-center shrink-0", selected ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white" : "border-gray-300")}>
                                        {selected && <Check className="h-3 w-3" />}
                                    </div>
                                    <span className="truncate">{opt}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
