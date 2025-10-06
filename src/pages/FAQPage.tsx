import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: 'Orders & Delivery',
      questions: [
        {
          q: 'What are your delivery options?',
          a: 'We offer both pickup and delivery services. Delivery is available within a 10-mile radius of our bakery. Orders over $50 qualify for free delivery. We deliver between 10 AM and 6 PM daily.',
        },
        {
          q: 'How far in advance should I place an order?',
          a: 'For standard items, we recommend ordering at least 24 hours in advance. Custom cakes require 48-72 hours notice. For wedding cakes and large events, please contact us 2-4 weeks ahead.',
        },
        {
          q: 'What is your cancellation policy?',
          a: 'Orders can be cancelled up to 24 hours before the scheduled pickup/delivery time for a full refund. Custom orders require 48 hours notice for cancellation.',
        },
        {
          q: 'Do you accept same-day orders?',
          a: 'Same-day orders are available for select items based on availability. Please call us at (555) 123-4567 to check if we can accommodate your request.',
        },
      ],
    },
    {
      category: 'Custom Cakes',
      questions: [
        {
          q: 'Can I customize a cake design?',
          a: 'Absolutely! We specialize in custom cakes for all occasions. You can choose the size, flavor, filling, frosting, colors, and design. Share your vision with us and we\'ll bring it to life.',
        },
        {
          q: 'Do you offer cake tastings?',
          a: 'Yes! We offer complimentary cake tastings for wedding and large event orders. Please schedule an appointment at least one week in advance.',
        },
        {
          q: 'What flavors do you offer?',
          a: 'We offer a wide variety including chocolate, vanilla, red velvet, lemon, strawberry, carrot, marble, and more. We can also create custom flavor combinations upon request.',
        },
        {
          q: 'Can you accommodate dietary restrictions?',
          a: 'Yes! We offer gluten-free, vegan, and sugar-free options for most of our products. Please inform us of any dietary restrictions when placing your order.',
        },
      ],
    },
    {
      category: 'Payment & Pricing',
      questions: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, and cash. Online orders can be paid through our secure checkout using Stripe or PayPal.',
        },
        {
          q: 'Do you require a deposit for custom orders?',
          a: 'Yes, custom cake orders require a 50% non-refundable deposit at the time of booking. The remaining balance is due upon pickup or delivery.',
        },
        {
          q: 'Are your prices listed online accurate?',
          a: 'Yes, all prices shown on our website are current and accurate. Custom cake pricing varies based on size, complexity, and design. Contact us for a personalized quote.',
        },
      ],
    },
    {
      category: 'Storage & Shelf Life',
      questions: [
        {
          q: 'How should I store my cake?',
          a: 'Cakes with buttercream frosting can be kept at room temperature for 2-3 days in a cool, dry place. Cakes with cream cheese frosting or fresh fruit should be refrigerated. Remove from refrigerator 30 minutes before serving.',
        },
        {
          q: 'How long do pastries stay fresh?',
          a: 'Our pastries are best enjoyed the day they\'re purchased. Most can be stored at room temperature in an airtight container for 1-2 days. Cream-filled pastries should be refrigerated and consumed within 24 hours.',
        },
        {
          q: 'Can I freeze a cake?',
          a: 'Yes, unfrosted cakes can be frozen for up to 3 months when wrapped properly. Frosted cakes should be frozen for no more than 1 month. Thaw in the refrigerator overnight.',
        },
        {
          q: 'How long does bread stay fresh?',
          a: 'Our artisan breads are best consumed within 2-3 days. Store in a paper bag at room temperature. For longer storage, slice and freeze for up to 3 months.',
        },
      ],
    },
    {
      category: 'Allergies & Ingredients',
      questions: [
        {
          q: 'Do your products contain nuts?',
          a: 'Some of our products contain nuts or are made in a facility that processes nuts. Please ask our staff about specific items if you have nut allergies.',
        },
        {
          q: 'Do you use organic ingredients?',
          a: 'We use organic ingredients whenever possible, including organic flour, sugar, and dairy. We source from local suppliers to ensure freshness and quality.',
        },
        {
          q: 'Are your products made fresh daily?',
          a: 'Yes! We bake everything fresh each morning before opening. Nothing is made in advance or preserved with artificial additives.',
        },
      ],
    },
  ];

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-amber-900 to-amber-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-amber-100">
            Find answers to common questions about our products and services
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {faqs.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              {section.category}
            </h2>
            <div className="space-y-4">
              {section.questions.map((faq, questionIndex) => {
                const globalIndex = sectionIndex * 100 + questionIndex;
                const isOpen = openIndex === globalIndex;

                return (
                  <div
                    key={questionIndex}
                    className="bg-gradient-to-br from-amber-50 to-white rounded-xl shadow-md overflow-hidden"
                  >
                    <button
                      onClick={() => toggleQuestion(globalIndex)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-amber-100/50 transition-colors"
                    >
                      <span className="font-semibold text-gray-800 text-lg pr-4">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="text-amber-900 flex-shrink-0" size={24} />
                      ) : (
                        <ChevronDown className="text-amber-900 flex-shrink-0" size={24} />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <section className="bg-gradient-to-b from-amber-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Still Have Questions?
          </h2>
          <p className="text-gray-600 mb-8">
            Can't find the answer you're looking for? Our friendly team is here to help!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:5551234567"
              className="bg-amber-900 text-white px-8 py-3 rounded-full hover:bg-amber-800 transition-all hover:scale-105 font-semibold"
            >
              Call Us: (555) 123-4567
            </a>
            <a
              href="mailto:hello@sweethaven.com"
              className="bg-white text-amber-900 border-2 border-amber-900 px-8 py-3 rounded-full hover:bg-amber-50 transition-all hover:scale-105 font-semibold"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
