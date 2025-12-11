import { Quote, Linkedin } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ClientStoryCardProps {
    quote: string;
    author: string;
    role: string;
    avatar?: string; // URL or path to image
    linkedinUrl?: string;
    className?: string;
}

export function ClientStoryCard({
    quote,
    author,
    role,
    avatar,
    linkedinUrl,
    className,
}: ClientStoryCardProps) {
    return (
        <Card className={cn("overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300 bg-background/60 backdrop-blur-xl relative group", className)}>
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 rounded-lg p-[1px] bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 -z-10 group-hover:from-primary/40 group-hover:via-accent/40 group-hover:to-primary/40 transition-colors duration-300">
                <div className="absolute inset-0 bg-card rounded-lg" />
            </div>

            <CardContent className="p-8 flex flex-col gap-6 relative z-10">
                <div className="text-primary/40">
                    <Quote size={40} className="transform rotate-180" />
                </div>

                <blockquote className="text-lg md:text-xl font-medium leading-relaxed text-foreground/90">
                    "{quote}"
                </blockquote>

                <div className="flex items-center gap-4 pt-4 border-t border-border/30">
                    {avatar ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
                            <Image src={avatar} alt={author} fill className="object-cover" />
                        </div>
                    ) : (
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                            {author.charAt(0)}
                        </div>
                    )}

                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <cite className="not-italic font-bold text-base text-foreground">
                                {author}
                            </cite>
                            {linkedinUrl && (
                                <Link href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#0077b5] transition-colors">
                                    <Linkedin size={16} />
                                </Link>
                            )}
                        </div>
                        <span className="text-sm text-muted-foreground/80 font-medium">
                            {role}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
