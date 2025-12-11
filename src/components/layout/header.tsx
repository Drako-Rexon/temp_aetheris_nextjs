'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import img from '../../app/logo.png';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { ThemeSwitcher } from '@/components/theme-switcher';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Home' },
  {
    label: 'Services',
    isDropdown: true,
    items: [
      { href: '/#web-development', label: 'Web Development' },
      { href: '/#app-development', label: 'App Development' },
      { href: '/#ui-ux-design', label: 'UI/UX Design' },
      { href: '/#brand-strategy', label: 'Brand Strategy' },
      { href: '/#agile-consulting', label: 'Agile Consulting' },
    ]
  },
  { href: '/#product', label: 'Our Product' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-4 left-0 right-0 mx-auto z-50 transition-all duration-300 w-[95%] max-w-7xl rounded-full border ${isScrolled
        ? 'bg-background/70 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.12)] border-border/50'
        : 'bg-background/40 backdrop-blur-sm border-transparent'
        }`}
    >
      <div className="w-full flex h-16 items-center justify-between px-6 md:px-8">
        <Link href="/" className="flex items-center gap-2 group relative">
          <div className="relative w-8 h-8 md:w-10 md:h-10 transition-transform duration-300 group-hover:scale-110">
            <Image src={img} alt='Logo' fill className="object-cover" />
          </div>
          <span className="font-headline font-bold text-xl md:text-2xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">OrbiQ Solutions</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent transition-all group-hover:w-full"></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) =>
            link.isDropdown ? (
              <DropdownMenu key={link.label}>
                <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/80 transition-colors hover:text-primary outline-none group">
                  {link.label}
                  <ChevronDown className="ml-1 h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-background/95 backdrop-blur-xl border-border/50 animate-in fade-in-80 zoom-in-95 data-[side=bottom]:slide-in-from-top-2">
                  {link.items?.map((item) => (
                    <DropdownMenuItem key={item.href} asChild className="focus:bg-primary/10 focus:text-primary cursor-pointer">
                      <Link href={item.href}>{item.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.href}
                href={link.href!}
                className="relative text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            )
          )}
          <div className="pl-4 border-l border-border/50">
            <ThemeSwitcher />
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] border-l-border/50 bg-background/95 backdrop-blur-xl">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-8 mt-2">
                  <div className="relative w-8 h-8">
                    <Image src={img} alt='Logo' fill className="object-cover" />
                  </div>
                  <span className='font-headline font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent'>OrbiQ Solutions</span>
                </div>

                <div className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    link.isDropdown ? (
                      <div key={link.label} className="space-y-3">
                        <p className="font-semibold text-primary">{link.label}</p>
                        <div className="flex flex-col gap-2 pl-4 border-l-2 border-border">
                          {link.items?.map(item => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={closeMobileMenu}
                              className="text-sm text-foreground/70 hover:text-primary transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href!}
                        onClick={closeMobileMenu}
                        className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {link.label}
                      </Link>
                    )
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-border/50 flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Switch Theme</span>
                  <ThemeSwitcher />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
