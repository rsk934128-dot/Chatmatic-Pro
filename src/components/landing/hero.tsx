"use client";

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, MessageCircle, Users } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useUser, useAuth } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

const heroImage = PlaceHolderImages.find(p => p.id === '7');

const benefits = [
  { icon: Users, text: 'অসীম গ্রাহক' },
  { icon: MessageCircle, text: 'অসীম চ্যাট সেশন' },
  { icon: CheckCircle, text: 'মুক্ত ট্রায়াল উপলব্ধ' },
];

const companies = [
    { name: 'TechCorp', logo: '/logos/techcorp.svg' },
    { name: 'AutoReply', logo: '/logos/autoreply.svg' },
    { name: 'SocialBoost', logo: '/logos/socialboost.svg' },
    { name: 'MegaStore', logo: '/logos/megastore.svg' },
    { name: 'GrowthHacker', logo: '/logos/growthhacker.svg' },
];


export function Hero() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleSignIn = async () => {
    if (auth) {
      const provider = new GoogleAuthProvider();
      try {
        await signInWithPopup(auth, provider);
      } catch (error) {
        console.error("Error signing in with Google", error);
      }
    }
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in animate-slide-in-from-bottom [animation-delay:200ms]">
                <Badge variant="outline" className="mb-4 bg-accent/10 text-accent-foreground border-accent/20 py-1 px-3 font-medium">
                নতুন: এআই চ্যাটবট ইন্টিগ্রেশন
                </Badge>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 font-headline">
                  {user ? `Welcome back, ${user.displayName?.split(' ')[0]}!` : <>কম কাজ করুন এবং <span className="text-primary">বেশি উপার্জন করুন</span></>}
                </h1>
                <p className="max-w-xl mx-auto lg:mx-0 text-lg text-foreground/80 mb-8">
                আমাদের AI স্বয়ংক্রিয়ভাবে ব্যবহারকারীর মন্তব্য বা বার্তার ভিত্তিতে বুদ্ধিমত্তার সাথে প্রতিক্রিয়া জানাবে! ফেসবুক এবং ইনস্টাগ্রামে আপনার বিক্রয় এবং এনগেজমেন্ট বাড়ান।
                </p>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-12">
                {!isUserLoading && !user && (
                    <Button size="lg" onClick={handleSignIn}>
                        এখনই তাত্ক্ষণিক প্রবেশাধিকার পান
                    </Button>
                )}
                <Button size="lg" variant="outline">
                    আরও জানুন
                </Button>
                </div>
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-8 gap-y-4">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 text-foreground/80">
                            <benefit.icon className="w-5 h-5 text-primary" />
                            <span className='font-medium'>{benefit.text}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="animate-fade-in animate-slide-in-from-bottom [animation-delay:400ms]">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt="Chatmatic Pro Dashboard"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-2xl mx-auto"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              )}
            </div>
          </div>
        
        <div className="mt-24 text-center animate-fade-in animate-slide-in-from-bottom [animation-delay:600ms]">
            <p className="text-sm text-foreground/60 mb-6 font-semibold">৪০,০০০ এরও বেশি ব্যবহারকারী এবং বিশ্বের শীর্ষস্থানীয় কোম্পানি দ্বারা বিশ্বস্ত</p>
            <div className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-4 grayscale opacity-70">
                {companies.map((company) => (
                     <div key={company.name} className="flex items-center gap-2">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
                        <span className="text-lg font-semibold">{company.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
