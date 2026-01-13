"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const plans = [
    {
        name: 'প্রো',
        monthlyPrice: '৳৯৯৯',
        yearlyPrice: '৳৯,৯৯০',
        description: 'ছোট ব্যবসার জন্য উপযুক্ত',
        features: ['৫,০০০ সাবস্ক্রাইবার', 'আনলিমিটেড মেসেজ', 'ফেসবুক ও ইনস্টাগ্রাম বট', 'বেসিক সাপোর্ট', '৩টি অটোমেশন ফ্লো'],
        isPopular: false,
    },
    {
        name: 'প্রিমিয়াম',
        monthlyPrice: '৳২,৪৯৯',
        yearlyPrice: '৳২৪,৯৯০',
        description: 'বর্ধনশীল ব্যবসার জন্য সেরা',
        features: ['২০,০০০ সাবস্ক্রাইবার', 'আনলিমিটেড মেসেজ', 'ইকমার্স ইন্টিগ্রেশন', 'প্রায়োরিটি সাপোর্ট', '১০টি অটোমেশন ফ্লো', 'SMS মার্কেটিং'],
        isPopular: true,
    },
    {
        name: 'এজেন্সি',
        monthlyPrice: '৳৯,৯৯৯',
        yearlyPrice: '৳৯৯,৯৯০',
        description: 'বড় কোম্পানি ও এজেন্সির জন্য',
        features: ['আনলিমিটেড সাবস্ক্রাইবার', 'হোয়াইট লেবেল অপশন', 'সব ফিচার আনলকড', '২৪/৭ ডেডিকেটেড সাপোর্ট', 'আনলিমিটেড অটোমেশন', 'API অ্যাক্সেস'],
        isPopular: false,
    },
]

export function Pricing() {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section id="pricing" className="py-20 sm:py-28 bg-primary/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">সরল এবং স্বচ্ছ মূল্য নির্ধারণ</h2>
                    <p className="mt-4 text-lg text-foreground/80">
                    কোনো গোপন চার্জ নেই। আপনার ব্যবসার প্রয়োজনে সেরা প্ল্যানটি বেছে নিন। এখনই ট্রায়াল শুরু করুন!
                    </p>
                </div>
                
                <div className="flex justify-center items-center gap-4 my-10">
                    <Label htmlFor="billing-cycle" className="font-medium">মাসিক</Label>
                    <Switch id="billing-cycle" checked={isYearly} onCheckedChange={setIsYearly} />
                    <Label htmlFor="billing-cycle" className="font-medium">বাৎসরিক</Label>
                    <Badge variant="outline" className='bg-accent/10 border-accent/20 text-accent-foreground font-semibold'>২ মাস ফ্রি!</Badge>
                </div>


                <div className="grid lg:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto items-start">
                    {plans.map((plan) => (
                        <Card key={plan.name} className={cn('flex flex-col', plan.isPopular && 'border-primary ring-2 ring-primary relative')}>
                            {plan.isPopular && (
                                <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary flex items-center gap-2">
                                    <Zap className='w-4 h-4'/>
                                    জনপ্রিয় চয়েস
                                </Badge>
                            )}
                            <CardHeader className="items-center text-center">
                                <CardTitle className="text-2xl font-bold font-headline">{plan.name}</CardTitle>
                                <CardDescription>{plan.description}</CardDescription>
                                <div className="flex items-baseline gap-1 pt-4">
                                  <span className="text-4xl font-bold tracking-tighter">{isYearly ? plan.yearlyPrice : plan.monthlyPrice}</span>
                                  <span className="text-foreground/70">{isYearly ? '/বছর' : '/মাস'}</span>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <ul className="space-y-3">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-center gap-3">
                                            <Check className="w-5 h-5 text-green-500" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full" variant={plan.isPopular ? 'default' : 'outline'}>শুরু করুন</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
