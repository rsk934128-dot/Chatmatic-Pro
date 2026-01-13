"use client";

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Mail, MapPin, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast"
import { useUser, useFirestore } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Card } from '../ui/card';

const formSchema = z.object({
  name: z.string().min(2, { message: 'নাম কমপক্ষে ২টি অক্ষরের হতে হবে।' }),
  email: z.string().email({ message: 'অনুগ্রহ করে একটি সঠিক ইমেল ঠিকানা দিন।' }),
  message: z.string().min(10, { message: 'বার্তা কমপক্ষে ১০টি অক্ষরের হতে হবে।' }),
});

export function Contact() {
  const { toast } = useToast()
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.displayName || '',
        email: user.email || '',
        message: '',
      });
    } else {
       form.reset({
        name: '',
        email: '',
        message: '',
      });
    }
  }, [user, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!firestore || !user) return;
    
    const submissionsRef = collection(firestore, 'contact_form_submissions');
    
    try {
        await addDocumentNonBlocking(submissionsRef, {
          ...values,
          userId: user.uid,
          submittedAt: serverTimestamp(),
        });

        toast({
          title: "বার্তা পাঠানো হয়েছে!",
          description: "আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।",
        })
        
        form.reset({
            name: user.displayName || '',
            email: user.email || '',
            message: ''
        });
    } catch(e) {
        toast({
            variant: "destructive",
            title: "একটি সমস্যা হয়েছে!",
            description: "আপনার বার্তা পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
        })
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">আমাদের সাথে যোগাযোগ করুন</h2>
          <p className="mt-4 text-lg text-foreground/80">
            আপনার কোনো প্রশ্ন আছে? আমাদের দল সর্বদা সাহায্যের জন্য প্রস্তুত। নিচের ফর্মটি পূরণ করুন এবং আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 mt-12 max-w-5xl mx-auto">
            <div className="space-y-8">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                       <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">ইমেইল করুন</h3>
                        <p className="text-foreground/80">আমাদের সাপোর্ট টিমের কাছে সরাসরি ইমেল পাঠান।</p>
                        <a href="mailto:support@messengerbot.app" className="text-primary hover:underline">support@messengerbot.app</a>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                       <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">আমাদের অফিস</h3>
                        <p className="text-foreground/80">আমাদের সাথে দেখা করতে চাইলে চলে আসুন।</p>
                        <p className="font-medium">ঢাকা, বাংলাদেশ</p>
                    </div>
                </div>
            </div>
            { isUserLoading ? (
                 <Card className='flex items-center justify-center h-96 bg-background/50'>
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </Card>
            ) : user ? (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>আপনার নাম</FormLabel>
                        <FormControl>
                          <Input placeholder="আপনার পূর্ণ নাম লিখুন" {...field} readOnly={!!user.displayName} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ইমেইল ঠিকানা</FormLabel>
                        <FormControl>
                          <Input placeholder="example@mail.com" {...field} readOnly={!!user.email} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>আপনার বার্তা</FormLabel>
                        <FormControl>
                          <Textarea placeholder="আপনার বার্তা এখানে লিখুন..." {...field} rows={5} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    বার্তা পাঠান
                  </Button>
                </form>
              </Form>
            ) : (
                <Card className='flex items-center justify-center h-96 bg-background/50'>
                    <div className="text-center">
                        <p className="text-lg font-medium text-foreground/80 mb-4">অনুগ্রহ করে ফর্মটি দেখতে সাইন ইন করুন।</p>
                        {/* Assuming handleSignIn is available or passed as a prop */}
                        {/* <Button>Sign In to Contact Us</Button> */}
                    </div>
                </Card>
            )}
        </div>
      </div>
    </section>
  );
}
