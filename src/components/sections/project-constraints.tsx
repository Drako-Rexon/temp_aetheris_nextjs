'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign, Gem, AlertCircle } from 'lucide-react';

const options = [
    { id: 'time', label: 'Time', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/50' },
    { id: 'cost', label: 'Price', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/50' },
    { id: 'quality', label: 'Quality', icon: Gem, color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/50' },
];

export default function ProjectConstraints() {
    const [selected, setSelected] = useState<string[]>(['time', 'cost']);

    const handleToggle = (id: string) => {
        if (selected.includes(id)) {
            if (selected.length > 1) {
                setSelected(selected.filter((item) => item !== id));
            }
        } else {
            if (selected.length >= 2) {
                const remaining = selected.slice(1);
                setSelected([...remaining, id]);
            } else {
                setSelected([...selected, id]);
            }
        }
    };

    const getMessage = () => {
        if (selected.includes('time') && selected.includes('cost')) {
            return {
                title: 'Fast & Cheap',
                text: 'But the quality will likely suffer. "You get what you pay for."',
                type: 'warning'
            };
        }
        if (selected.includes('time') && selected.includes('quality')) {
            return {
                title: 'Fast & Great',
                text: 'But it will be expensive. High-quality work on a tight deadline costs a premium.',
                type: 'alert'
            };
        }
        if (selected.includes('cost') && selected.includes('quality')) {
            return {
                title: 'Good & Cheap',
                text: 'But it will take time. Quality on a budget requires patience.',
                type: 'info'
            };
        }
        return { title: 'Select Two', text: 'Pick any two constraints to see the outcome.', type: 'default' };
    };

    const message = getMessage();

    return (
        <section className="py-20 bg-background relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-4"
                    >
                        Project Constraints
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-muted-foreground max-w-2xl mx-auto"
                    >
                        The Iron Triangle of project management. You can't have it all—choose what matters most to you.
                    </motion.p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        {options.map((option, index) => {
                            const checkIcon = options[index].icon;
                            const isActive = selected.includes(option.id);

                            return (
                                <motion.div
                                    key={option.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    onClick={() => handleToggle(option.id)}
                                    className={`
                    cursor-pointer relative overflow-hidden p-6 rounded-2xl border-2 transition-all duration-300
                    ${isActive
                                            ? `${option.border} ${option.bg} shadow-lg shadow-primary/10 scale-105`
                                            : 'border-border bg-card/50 hover:bg-card hover:border-primary/30 opacity-70 scale-95'
                                        }
                  `}
                                >
                                    <div className="flex flex-col items-center gap-4 text-center z-10 relative">
                                        <option.icon className={`w-12 h-12 ${isActive ? option.color : 'text-muted-foreground'}`} />
                                        <h3 className={`text-xl font-bold ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                                            {option.label}
                                        </h3>
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isActive ? 'border-primary bg-primary' : 'border-muted-foreground'}`}>
                                            {isActive && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    <motion.div
                        key={message.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-card/50 border border-primary/20 rounded-2xl p-8 text-center backdrop-blur-sm relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 animate-pulse" />
                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                {message.title}
                            </h3>
                            <p className="text-lg text-muted-foreground">
                                {message.text}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
