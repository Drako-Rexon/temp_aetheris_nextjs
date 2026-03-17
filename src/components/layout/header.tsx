'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Zap, ChevronDown } from 'lucide-react';
import { ThemeSwitcher } from '@/components/theme-switcher';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Home' },
  { 
    label: 'Services',
    isDropdown: true,
    items: [
      { href: '/#services', label: 'Overview' },
      { href: '/#services', label: 'Web Systems' },
      { href: '/#services', label: 'AI Core' },
    ]
  },
  { href: '/#product', label: 'Nexus AI' },
  { href: '/policies', label: 'Policies' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/60 backdrop-blur-xl border-b border-white/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary rounded-lg group-hover:rotate-12 transition-transform duration-300">
            <Zap className="h-5 w-5 text-white" fill="white" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">Aetheris</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) =>
            link.isDropdown ? (
              <DropdownMenu key={link.label}>
                <DropdownMenuTrigger className="flex items-center text-sm font-medium text-muted-foreground transition-all hover:text-primary outline-none">
                  {link.label}
                  <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="glass-card">
                  {link.items?.map((item) => (
                    <DropdownMenuItem key={item.label} asChild>
                      <Link href={item.href} className="cursor-pointer">{item.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.label}
                href={link.href!}
                className="text-sm font-medium text-muted-foreground transition-all hover:text-primary hover:tracking-wide"
              >
                {link.label}
              </Link>
            )
          )}
          <div className="h-4 w-[1px] bg-border mx-2" />
          <ThemeSwitcher />
          <Button size="sm" className="hidden lg:flex shadow-lg shadow-primary/20">
            Get Started
          </Button>
        </nav>

        <div className="flex items-center gap-4 md:hidden">
          <ThemeSwitcher />
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="glass-card">
              <div className="flex flex-col gap-8 mt-12">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.isDropdown ? link.items![0].href : link.href!}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-2xl font-bold hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button className="w-full mt-4">Start Project</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;