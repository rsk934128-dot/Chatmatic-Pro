import Link from 'next/link';
import { Logo } from '@/components/icons';
import { Facebook, Twitter, Linkedin } from 'lucide-react';

const footerLinks = {
    'লিঙ্কসমূহ': [
        { title: 'হোম', href: '#' },
        { title: 'বৈশিষ্ট্য', href: '#features' },
        { title: 'মূল্য', href: '#pricing' },
        { title: 'যোগাযোগ', href: '#contact' },
    ],
    'রিসোর্স': [
        { title: 'ব্লগ', href: '#' },
        { title: 'ডকুমেন্টেশন', href: '#' },
        { title: 'গোপনীয়তা নীতি', href: '#' },
        { title: 'শর্তাবলী', href: '#' },
    ],
    'যোগাযোগ': [
        { title: 'support@messengerbot.app', href: 'mailto:support@messengerbot.app' },
        { title: '+880 1761869921', href: 'tel:+8801761869921' },
        { title: 'ঢাকা, বাংলাদেশ', href: '#' },
    ],
};

export function Footer() {
  return (
    <footer className="bg-background border-t">
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-4">
                     <Link href="/" className="flex items-center gap-2" prefetch={false}>
                        <Logo className="h-7 w-7 text-primary" />
                        <span className="text-xl font-bold">Chatmatic Pro</span>
                    </Link>
                    <p className="text-foreground/70 max-w-xs">
                        Chatmatic Pro হলো ফেসবুক এবং ইনস্টাগ্রামের জন্য একটি শক্তিশালী অটোমেশন টুল, যা আপনার ব্যবসার প্রবৃদ্ধি এবং গ্রাহক সেবাকে সহজ করে।
                    </p>
                    <div className="flex gap-4">
                        <a href="#" target="_blank" rel="noreferrer" className="text-foreground/60 hover:text-primary"><Facebook className="h-5 w-5" /></a>
                        <a href="#" target="_blank" rel="noreferrer" className="text-foreground/60 hover:text-primary"><Twitter className="h-5 w-5" /></a>
                        <a href="#" target="_blank" rel="noreferrer" className="text-foreground/60 hover:text-primary"><Linkedin className="h-5 w-5" /></a>
                    </div>
                </div>
                {Object.entries(footerLinks).map(([title, links]) => (
                    <div key={title}>
                        <h4 className="font-semibold mb-4 text-lg">{title}</h4>
                        <ul className="space-y-2">
                            {links.map(link => (
                                <li key={link.title}>
                                    <Link href={link.href} className="text-foreground/70 hover:text-primary transition-colors">
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="mt-12 border-t pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-sm text-foreground/60">কপিরাইট © {new Date().getFullYear()} Chatmatic Pro। সর্বস্বত্ব সংরক্ষিত।</p>
                <div className="flex gap-4 text-sm">
                    <Link href="#" className="text-foreground/60 hover:text-primary">শর্তাবলী</Link>
                    <Link href="#" className="text-foreground/60 hover:text-primary">গোপনীয়তা</Link>
                    <Link href="#" className="text-foreground/60 hover:text-primary">কুকিজ</Link>
                </div>
            </div>
        </div>
    </footer>
  );
}
