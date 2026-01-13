import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart2, Clock, GitMerge, Languages, MessageSquare, Rocket, Send, Store, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const featuresList: Feature[] = [
  {
    icon: MessageSquare,
    title: 'স্বয়ংক্রিয় মন্তব্য এবং DM',
    description: 'আপনার ফেসবুক এবং ইনস্টাগ্রামের পোস্টে আসা মন্তব্যগুলোর স্বয়ংক্রিয় উত্তর দিন এবং ইনবক্সে সরাসরি মেসেজ পাঠান।',
  },
  {
    icon: Store,
    title: 'ইকমার্স স্টোর',
    description: 'মেসেঞ্জারের মধ্যেই আপনার নিজস্ব স্টোর তৈরি করুন এবং সরাসরি পণ্য বিক্রি শুরু করুন কোনো ঝামেলা ছাড়াই।',
  },
  {
    icon: BarChart2,
    title: 'মেসেঞ্জার বট বিশ্লেষণ',
    description: 'আপনার সাবস্ক্রাইবার, মেসেজ এবং ক্যাম্পেইনের বিস্তারিত রিপোর্ট এবং অ্যানালিটিক্স দেখুন এক ড্যাশবোর্ডে।',
  },
  {
    icon: Send,
    title: 'বাল্ক মেসেজ সেন্ড',
    description: 'এক ক্লিকে আপনার হাজার হাজার সাবস্ক্রাইবারকে প্রোমোশনাল মেসেজ বা আপডেট পাঠান।',
  },
  {
    icon: GitMerge,
    title: '0 কোড ফ্লো বিল্ডার',
    description: 'কোনো কোডিং জ্ঞান ছাড়াই ড্র্যাগ-এন্ড-ড্রপ ভিজ্যুয়াল বিল্ডারের মাধ্যমে জটিল চ্যাটবট ফ্লো তৈরি করুন।',
  },
  {
    icon: Zap,
    title: 'জ্যাপিয়ার ইন্টিগ্রেশন',
    description: 'Zapier এবং Webhook ব্যবহার করে ৩০০০+ অ্যাপের সাথে আপনার মেসেঞ্জার বটকে সংযুক্ত করুন।',
  },
  {
    icon: Languages,
    title: 'বহুভাষিক সমর্থন',
    description: 'আপনার পছন্দের ভাষায় নিখুঁত প্রতিক্রিয়া প্রদান করুন!',
  },
  {
    icon: Rocket,
    title: 'দ্রুত সেটআপ',
    description: 'মাত্র কয়েকটি ক্লিকের মধ্যে লাইভ হয়ে যান আমাদের টেমপ্লেটের সাথে!',
  },
  {
    icon: Clock,
    title: '২৪/৭ উপলব্ধ',
    description: 'আপনার বট কখনই ঘুমায় না, গ্রাহকদের সর্বদা উত্তর দেয়।',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">আপনার প্রয়োজনীয় সমস্ত বৈশিষ্ট্য রয়েছে</h2>
          <p className="mt-4 text-lg text-foreground/80">
            Chatmatic Pro আপনাকে আপনার গ্রাহকদের সাথে আরও কার্যকরভাবে যোগাযোগ করতে এবং বিক্রয় বাড়াতে সাহায্য করে।
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {featuresList.map((feature) => (
            <Card key={feature.title} className="flex flex-col text-center items-center p-6 bg-card hover:shadow-lg transition-shadow duration-300">
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-xl font-semibold">{feature.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-2 text-base text-foreground/70">
                {feature.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
