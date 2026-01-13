import { ShieldCheck, BarChartBig, BotMessageSquare, BrainCircuit } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const analyticsImage = PlaceHolderImages.find(p => p.id === '4');
const securityImage = PlaceHolderImages.find(p => p.id === '5');
const aiImage = PlaceHolderImages.find(p => p.id === '6');

const capabilities = [
    {
        icon: ShieldCheck,
        title: "প্রাতিষ্ঠানিক-গ্রেড কমপ্লায়েন্স",
        titleEn: "Institutional-Grade Compliance",
        description: "সম্পূর্ণ নিরীক্ষা ট্রে সহ একটি সম্পূর্ণ ফেসবুক-অনুমোদিত অ্যাপ, যা নিয়ন্ত্রিত শিল্পে বিশ্বাস এবং স্বচ্ছতা নিশ্চিত করে। আমাদের প্ল্যাটফর্মটি অডিট-প্রস্তুত এবং প্ল্যাটফর্ম সম্মতি সংকেত দেয়।",
        descriptionEn: "A fully Facebook-approved app with complete audit trails, ensuring trust and transparency in regulated industries. Our platform signals platform compliance and audit-readiness.",
        image: securityImage?.imageUrl,
        imageHint: securityImage?.imageHint,
    },
    {
        icon: BarChartBig,
        title: "অ্যাডভান্সড অ্যানালিটিক্স এবং সেগমেন্টেশন",
        titleEn: "Advanced Analytics & Segmentation",
        description: "গোপনীয়তা বজায় রেখে এবং সাবস্ক্রাইবার ডেটা সুরক্ষিত রেখে গভীর দর্শক বিভাজন এবং পারফরম্যান্স ট্র্যাকিং। অভ্যন্তরীণ নিরীক্ষা এবং বাহ্যিক প্রতিবেদনের জন্য স্বচ্ছ কর্মক্ষমতা মেট্রিক্স প্রদান করে।",
        descriptionEn: "Deep audience segmentation and performance tracking while maintaining privacy by keeping subscriber data secure. Provides transparent performance metrics for internal audits and external reporting.",
        image: analyticsImage?.imageUrl,
        imageHint: analyticsImage?.imageHint,
    },
     {
        icon: BrainCircuit,
        title: "ব্যাখ্যাযোগ্য এআই এবং স্বচ্ছতা",
        titleEn: "Explainable AI & Transparency",
        description: "স্বচ্ছ অপ্ট-ইন ফ্লো এবং ব্যাখ্যাযোগ্য এআই প্রতিক্রিয়া যা প্রতিটি গ্রাহক ইন্টারঅ্যাকশনে ন্যায্য এবং সামঞ্জস্যপূর্ণ আচরণ নিশ্চিত করে, নৈতিক এআই স্থাপনার অনুশীলনের সাথে সঙ্গতিপূর্ণ।",
        descriptionEn: "Transparent opt-in flows and explainable AI responses that ensure fair and consistent behavior in every customer interaction, aligning with ethical AI deployment practices.",
        image: aiImage?.imageUrl,
        imageHint: aiImage?.imageHint,
    },
];

export function CapabilityMap() {
    return (
        <section id="capability-map" className="py-20 sm:py-28">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">গভর্নেন্স-রেডি প্ল্যাটফর্ম</h2>
                    <p className="mt-4 text-lg text-foreground/80">
                        Chatmatic Pro শুধু একটি অটোমেশন টুলের চেয়ে বেশি কিছু; এটি বিশ্বাস এবং নির্ভরযোগ্যতার উপর নির্মিত একটি প্ল্যাটফর্ম। এখানে প্রতিটি বৈশিষ্ট্য কীভাবে প্রাতিষ্ঠানিক বিনিয়োগকারী এবং এজেন্সিগুলোর জন্য একটি ট্রাস্ট সিগন্যাল হিসাবে কাজ করে তা দেখুন।
                    </p>
                </div>

                <div className="mt-16 space-y-16">
                    {capabilities.map((capability, index) => (
                        <div key={capability.title} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
                            <div className={index % 2 !== 0 ? 'lg:col-start-2' : ''}>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-primary/10 rounded-full">
                                        <capability.icon className="w-7 h-7 text-primary" />
                                    </div>
                                    <div>
                                      <h3 className="text-2xl font-bold">{capability.title}</h3>
                                      <p className="text-lg font-semibold text-primary">{capability.titleEn}</p>
                                    </div>
                                </div>
                                <p className="mt-4 text-lg text-foreground/80">{capability.description}</p>
                                <p className="mt-2 text-base text-foreground/60 italic">{capability.descriptionEn}</p>

                            </div>
                            <div className={`rounded-lg overflow-hidden shadow-2xl ${index % 2 !== 0 ? 'lg:col-start-1' : ''}`}>
                                {capability.image && (
                                    <Image
                                        src={capability.image}
                                        alt={capability.title}
                                        width={600}
                                        height={400}
                                        className="w-full h-auto object-cover"
                                        data-ai-hint={capability.imageHint}
                                    />
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
