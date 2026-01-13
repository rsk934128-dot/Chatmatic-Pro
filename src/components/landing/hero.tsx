import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, MessageCircle, Users } from 'lucide-react';

const benefits = [
  { icon: Users, text: 'অসীম গ্রাহক' },
  { icon: MessageCircle, text: 'অসীম চ্যাট সেশন' },
  { icon: CheckCircle, text: 'মুক্ত ট্রায়াল উপলব্ধ' },
];

const companies = ['TechCorp', 'AutoReply', 'SocialBoost', 'MegaStore', 'GrowthHacker'];

export function Hero() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20 py-1 px-3">
          নতুন: এআই চ্যাটবট ইন্টিগ্রেশন
        </Badge>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 font-headline">
          কম কাজ করুন এবং <span className="text-primary">বেশি উপার্জন করুন</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-foreground/80 mb-8">
          আমাদের AI স্বয়ংক্রিয়ভাবে ব্যবহারকারীর মন্তব্য বা বার্তার ভিত্তিতে বুদ্ধিমত্তার সাথে প্রতিক্রিয়া জানাবে! ফেসবুক এবং ইনস্টাগ্রামে আপনার বিক্রয় এবং এনগেজমেন্ট বাড়ান।
        </p>
        <div className="flex justify-center gap-4 mb-12">
          <Button size="lg">এখনই তাত্ক্ষণিক প্রবেশাধিকার পান</Button>
          <Button size="lg" variant="outline">
            আরও জানুন
          </Button>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 mb-12">
            {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-foreground/80">
                    <benefit.icon className="w-5 h-5 text-primary" />
                    <span>{benefit.text}</span>
                </div>
            ))}
        </div>
        <div className="text-center">
            <p className="text-sm text-foreground/60 mb-4">৪০,০০০ এরও বেশি ব্যবহারকারী দ্বারা বিশ্বাসযোগ্য</p>
            <div className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-4">
                {companies.map((company) => (
                    <span key={company} className="text-lg font-semibold text-foreground/50">{company}</span>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
