import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonialImage = PlaceHolderImages.find(p => p.id === '1');

export function Testimonial() {
  return (
    <section id="testimonial" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-6">
            {testimonialImage && (
              <Image 
                  data-ai-hint={testimonialImage.imageHint}
                  src={testimonialImage.imageUrl}
                  alt="তানিয়া আহমেদ" 
                  width={80} 
                  height={80}
                  className="rounded-full mx-auto" />
            )}
          </div>
          <blockquote className="text-xl md:text-2xl font-medium text-foreground">
            "Chatmatic Pro ব্যবহার করার পর আমাদের বিক্রয় ৩০% বৃদ্ধি পেয়েছে এবং কাস্টমার সাপোর্টের খরচ অর্ধেক হয়ে গেছে।"
          </blockquote>
          <footer className="mt-6">
            <div className="font-semibold text-lg">তানিয়া আহমেদ</div>
            <div className="text-foreground/60">সিইও, ফ্যাশন হাউস বিডি</div>
          </footer>
        </div>
      </div>
    </section>
  );
}
