import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

export function FAQSection() {
    const faqs = [
        {
            question: 'How does the AI-powered recommendation system work?',
            answer: 'Our AI analyzes your preferences, travel history, dietary restrictions, and interests to suggest personalized restaurants and activities. The more you use the app, the better the recommendations become. We also incorporate real-time data like weather, local events, and seasonal attractions.',
        },
        {
            question: 'Can I customize my multi-day trip itineraries?',
            answer: 'Absolutely! While we provide optimized itineraries based on your preferences, you can modify any aspect of your trip - add or remove destinations, adjust timing, change accommodations, or include specific activities. Our platform is designed to be flexible to your needs.',
        },
        {
            question: 'Is the app suitable for first-time visitors to Saudi Arabia?',
            answer: 'Yes! Saudi Journey is perfect for first-time visitors. We provide cultural insights, etiquette tips, local customs information, and practical guidance. Our recommendations include both must-see attractions and hidden gems that locals love.',
        },
        {
            question: 'What regions of Saudi Arabia does the app cover?',
            answer: 'We cover all five major regions: Northern (Tabuk, Al Jawf), Western (Makkah, Madinah), Central (Riyadh, Qassim), Eastern (Dammam, Khobar), and Southern (Asir, Najran). Each region includes major cities, historic sites, natural attractions, and local experiences.',
        },
        {
            question: 'How accurate are the restaurant and activity recommendations?',
            answer: 'Our recommendations are based on verified local data, user reviews, and real-time updates. We partner with local businesses and continuously update our database. User feedback helps us maintain accuracy and quality of recommendations.',
        },
        {
            question: 'Can I use the app offline?',
            answer: 'Yes! You can download maps, itineraries, and key information for offline use. This is especially useful when traveling to remote areas or when you want to conserve data while exploring.',
        },
        {
            question: 'Is there support for different languages?',
            answer: "Currently, the app is available in English with Arabic translations for key terms and location names. We're working on adding full Arabic support and other languages based on user demand.",
        },
        {
            question: 'How do I get started with planning my trip?',
            answer: 'Simply download the app, create your profile, and answer a few questions about your travel preferences. You can then explore regions on our interactive map, browse recommended itineraries, or start planning a custom trip. Our AI will begin providing personalized suggestions immediately.',
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            Everything you need to know about exploring Saudi Arabia with our app.
                        </p>
                    </div>

                    <Accordion type="single" collapsible className="space-y-4">
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="border border-gray-200 rounded-lg px-6 hover:border-emerald-300 transition-colors duration-200"
                            >
                                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-emerald-600 py-6">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    <div className="text-center mt-12">
                        <p className="text-muted-foreground mb-4">
                            Still have questions? We're here to help!
                        </p>
                        <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors duration-200 font-medium">
                            Contact Support
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
