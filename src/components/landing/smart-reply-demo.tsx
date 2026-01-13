"use client";

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { smartRepliesForCustomerQueries } from '@/ai/flows/smart-replies-for-customer-queries';
import { Separator } from '../ui/separator';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const customerQuery = "Hi, my shipment is delayed. Can you check the status? My order number is #12345.";
const conversationHistory = [
    { role: 'user' as const, content: "Hi, I placed an order last week but it hasn't arrived yet." },
    { role: 'bot' as const, content: "I'm sorry to hear that. Could you please provide your order number?" },
    { role: 'user' as const, content: "Sure, it's #12345." }
];

const customerAvatar = PlaceHolderImages.find(p => p.id === '2');
const aiAvatar = PlaceHolderImages.find(p => p.id === '3');


export function SmartReplyDemo() {
  const [isLoading, setIsLoading] = useState(false);
  const [smartReply, setSmartReply] = useState('');

  const handleGenerateReply = async () => {
    setIsLoading(true);
    setSmartReply('');
    try {
      const result = await smartRepliesForCustomerQueries({
        userInput: customerQuery,
        conversationHistory,
      });
      setSmartReply(result.smartReply);
    } catch (error) {
      console.error("Error generating smart reply:", error);
      setSmartReply("দুঃখিত, একটি উত্তর তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="smart-reply" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">AI দিয়ে উত্তর দিন</h2>
          <p className="mt-4 text-lg text-foreground/80">
            দেখুন কিভাবে আমাদের AI বুদ্ধিমত্তার সাথে গ্রাহকের প্রশ্নের উত্তর তৈরি করে, আপনার সময় বাঁচায় এবং গ্রাহক সন্তুষ্টি বাড়ায়।
          </p>
        </div>
        <Card className="max-w-2xl mx-auto mt-12 shadow-lg">
          <CardHeader>
            <CardTitle>গ্রাহকের জিজ্ঞাসা</CardTitle>
            <CardDescription>নিচের গ্রাহকের বার্তার জন্য একটি স্মার্ট উত্তর তৈরি করুন।</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-4">
               <Avatar>
                {customerAvatar && <AvatarImage src={customerAvatar.imageUrl} data-ai-hint={customerAvatar.imageHint} />}
                <AvatarFallback>C</AvatarFallback>
              </Avatar>
              <div className="rounded-lg bg-muted p-3 text-sm">
                <p className="font-semibold">গ্রাহক</p>
                <p>{customerQuery}</p>
              </div>
            </div>
            <div className="flex justify-center mt-6">
              <Button onClick={handleGenerateReply} disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    তৈরি করা হচ্ছে...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    স্মার্ট উত্তর তৈরি করুন
                  </>
                )}
              </Button>
            </div>
          </CardContent>
          {smartReply && (
            <>
            <Separator />
            <CardFooter className="flex-col items-start gap-4 pt-6">
                <h3 className="font-semibold text-foreground">প্রস্তাবিত উত্তর:</h3>
                <div className="flex items-start gap-4 w-full">
                    <Avatar>
                        {aiAvatar && <AvatarImage src={aiAvatar.imageUrl} data-ai-hint={aiAvatar.imageHint} />}
                        <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg bg-primary/10 p-3 text-sm w-full">
                        <p className="font-semibold text-primary">AI Agent</p>
                        <p className="text-foreground/90">{smartReply}</p>
                    </div>
                </div>
            </CardFooter>
            </>
          )}
        </Card>
      </div>
    </section>
  );
}
