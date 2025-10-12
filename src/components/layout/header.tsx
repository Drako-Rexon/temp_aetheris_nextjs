'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import img from '../../app/logo.png';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Orbit } from 'lucide-react';
import { ThemeSwitcher } from '@/components/theme-switcher';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';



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
  { href: '/policies', label: 'Policies' },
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-background/80 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
        }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          {/* <Orbit className="h-6 w-6 text-primary" /> */}

          <Image src={img} alt='Logo' width={30} />

          <span className="font-headline">OrbiQ Solutions</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) =>
            link.isDropdown ? (
              <DropdownMenu key={link.label}>
                <DropdownMenuTrigger className="flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary outline-none">
                  {link.label}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {link.items?.map((item) => (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link href={item.href}>{item.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.href}
                href={link.href!}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            )
          )}
          <ThemeSwitcher />
        </nav>
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col items-start gap-6 p-6">
                <Link href="/" onClick={closeMobileMenu} className="flex items-center gap-2 font-bold text-lg mb-4">
                  <Orbit className="h-6 w-6 text-primary" />
                  <span className='font-headline'>OrbiQ Solutions</span>
                </Link>
                {navLinks.map((link) => (
                  link.isDropdown ? (
                    <div key={link.label} className="flex flex-col items-start gap-4">
                      <p className="text-lg font-medium text-foreground">{link.label}</p>
                      {link.items?.map(item => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeMobileMenu}
                          className="text-base font-medium text-muted-foreground transition-colors hover:text-primary pl-4"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href!}
                      onClick={closeMobileMenu}
                      className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  )
                ))}
                <div className="mt-auto pt-6">
                  <ThemeSwitcher />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
