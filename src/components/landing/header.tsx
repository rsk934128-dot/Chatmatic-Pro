"use client";

import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from '../theme-toggle';

const navLinks = [
  { href: '#features', label: 'বৈশিষ্ট্য' },
  { href: '#pricing', label: 'মূল্য' },
  { href: '#faq', label: 'প্রশ্নাবলী' },
  { href: '#contact', label: 'যোগাযোগ' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-sm border-b'
          : 'bg-background'
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <Logo className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">Chatmatic Pro</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/80 hover:text-foreground transition-colors"
              prefetch={false}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className='flex items-center gap-4'>
            <ThemeToggle />
            <Button size="sm" className='hidden sm:flex'>এখনই শুরু করুন</Button>
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="md:hidden">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left">
                    <div className="flex flex-col gap-6 p-6">
                         <Link href="/" className="flex items-center gap-2" prefetch={false}>
                            <Logo className="h-6 w-6 text-primary" />
                            <span className="text-lg font-bold">Chatmatic Pro</span>
                        </Link>
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                key={link.href}
                                href={link.href}
                                className="text-foreground/80 hover:text-foreground transition-colors"
                                prefetch={false}
                                >
                                {link.label}
                                </Link>
                            ))}
                        </nav>
                        <Button size="sm">এখনই শুরু করুন</Button>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
