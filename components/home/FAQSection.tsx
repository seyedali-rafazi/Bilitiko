import Accordion from '@/components/ui/Accordion';
import { FAQS } from '@/lib/constants';
import type { FAQ } from '@/lib/types';

interface FAQSectionProps {
  items?: FAQ[];
  title?: string;
}

export default function FAQSection({
  items = FAQS,
  title = 'سوالات متداول',
}: FAQSectionProps) {
  return (
    <section className="container mx-auto px-4 mb-12 max-w-[1224px]">
      <h2 className="text-xl font-bold text-neutral-gray8 mb-6">{title}</h2>
      <Accordion items={items} />
    </section>
  );
}
