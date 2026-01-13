import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqItems = [
    {
        question: 'ফেসবুক মেসেঞ্জার বট কি?',
        answer: 'এটি একটি অটোমেটেড সফটওয়্যার যা আপনার ফেসবুক পেজের মেসেজ এবং কমেন্টের স্বয়ংক্রিয় উত্তর দিতে পারে। এটি গ্রাহক পরিষেবা, লিড জেনারেশন এবং বিক্রয় বাড়াতে সাহায্য করে।',
    },
    {
        question: 'Chatmatic Pro আমার ব্যবসার জন্য কী করতে পারে?',
        answer: 'এটি ২৪/৭ কাস্টমার সাপোর্ট দিতে পারে, স্বয়ংক্রিয়ভাবে লিড সংগ্রহ করতে পারে, বিক্রয় বাড়াতে সাহায্য করতে পারে এবং মার্কেটিং ক্যাম্পেইন চালাতে পারে।',
    },
    {
        question: 'আমি কীভাবে একটি ফেসবুক মেসেঞ্জার বট তৈরি করব?',
        answer: 'আমাদের ড্র্যাগ-এন্ড-ড্রপ ভিজ্যুয়াল বিল্ডারের মাধ্যমে আপনি কোনো কোডিং জ্ঞান ছাড়াই সহজেই আপনার প্রয়োজন অনুযায়ী চ্যাটবট তৈরি করতে পারেন।',
    },
    {
        question: 'কোনো ট্রায়াল আছে?',
        answer: 'হ্যাঁ, আমরা একটি সীমিত সময়ের জন্য ফ্রি ট্রায়াল অফার করছি। সাইন আপ করে আজই আমাদের সমস্ত বৈশিষ্ট্যগুলি পরীক্ষা করে দেখুন।',
    },
];

export function Faq() {
    return (
        <section id="faq" className="py-20 sm:py-28">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">সচরাচর জিজ্ঞাসিত প্রশ্নাবলী</h2>
                    <p className="mt-4 text-lg text-foreground/80">
                        আপনার মনে হতে পারে এমন কিছু প্রশ্নের উত্তর এখানে দেওয়া হলো।
                    </p>
                </div>
                <div className="max-w-3xl mx-auto mt-12">
                    <Accordion type="single" collapsible className="w-full">
                        {faqItems.map((item, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="text-lg font-medium text-left hover:no-underline">
                                    {item.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-base text-foreground/80">
                                    {item.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
