import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is your shipping policy?",
    answer: "We offer free standard shipping on all orders over $50. Express shipping is available for an additional fee. Most orders are processed within 24 hours and delivered within 3-5 business days.",
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes! We ship to over 100 countries worldwide. International shipping rates and delivery times vary by location. Check our shipping calculator at checkout for exact rates.",
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day money-back guarantee on all products. If you're not satisfied, return your item in its original condition for a full refund. We also provide a 2-year warranty on all electronic devices.",
  },
  {
    question: "Are your products covered by warranty?",
    answer: "Absolutely! All TechNova products come with a comprehensive 2-year warranty covering manufacturing defects. Extended warranty options are available at checkout.",
  },
  {
    question: "How can I track my order?",
    answer: "Once your order ships, you'll receive a tracking number via email. You can also track your order status anytime by logging into your account or using our order tracking page.",
  },
  {
    question: "Do you offer technical support?",
    answer: "Yes! Our dedicated tech support team is available 24/7 via live chat, email, or phone. We're here to help with setup, troubleshooting, and any questions about your gadgets.",
  },
];

const FAQ = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about shopping with TechNova
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-border animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <AccordionTrigger className="text-left hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
