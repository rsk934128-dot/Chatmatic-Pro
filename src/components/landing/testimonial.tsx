"use client";

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Autoplay from "embla-carousel-autoplay"


const testimonials = [
  {
    id: "1",
    name: "তানিয়া আহমেদ",
    title: "সিইও, ফ্যাশন হাউস বিডি",
    quote: "Chatmatic Pro ব্যবহার করার পর আমাদের বিক্রয় ৩০% বৃদ্ধি পেয়েছে এবং কাস্টমার সাপোর্টের খরচ অর্ধেক হয়ে গেছে।",
    avatarId: "1"
  },
  {
    id: "2",
    name: "আরিফ হোসেন",
    title: "মার্কেটিং ম্যানেজার, গ্যাজেট হাব",
    quote: "অটোমেটেড ক্যাম্পেইনগুলো আমাদের লিড জেনারেশন দ্বিগুণ করেছে। টিমের উপর থেকে অনেক চাপ কমে গেছে। এটা অসাধারণ একটি টুল!",
    avatarId: "8"
  },
  {
    id: "3",
    name: "সাদিয়া ইসলাম",
    title: "প্রতিষ্ঠাতা, অর্গানিক ফুডস",
    quote: "ইনস্টাগ্রাম কমেন্ট অটোমেশন ফিচারটি আমাদের গ্রাহক সম্পৃক্ততা অনেক বাড়িয়ে দিয়েছে। আমি সবাইকে এটি ব্যবহারের সুপারিশ করছি।",
    avatarId: "9"
  }
];

export function Testimonial() {
  return (
    <section id="testimonial" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">আমাদের গ্রাহকরা যা বলেন</h2>
            <p className="mt-4 text-lg text-foreground/80">
                বিশ্বজুড়ে হাজার হাজার সুখী গ্রাহকদের মধ্যে কয়েকজনের অভিজ্ঞতা শুনুন।
            </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
           plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: true,
              stopOnHover: true
            }),
          ]}
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
              return (
                <CarouselItem key={testimonial.id}>
                  <div className="p-4">
                    <div className="flex flex-col items-center text-center">
                       {avatar && (
                          <Image
                              data-ai-hint={avatar.imageHint}
                              src={avatar.imageUrl}
                              alt={testimonial.name}
                              width={80}
                              height={80}
                              className="rounded-full mb-4"
                              loading="lazy"
                           />
                       )}
                      <blockquote className="max-w-2xl text-xl md:text-2xl font-medium text-foreground">
                        "{testimonial.quote}"
                      </blockquote>
                      <footer className="mt-6">
                        <div className="font-semibold text-lg">{testimonial.name}</div>
                        <div className="text-foreground/60">{testimonial.title}</div>
                      </footer>
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
