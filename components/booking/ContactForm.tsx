import { MailIcon, PhoneIcon, CheckCircleIcon } from '@/components/icons/BilitikoIcons';
import type { ContactInfo } from '@/lib/types';

interface ContactFormProps {
  contactInfo: ContactInfo;
  onChange: (info: ContactInfo) => void;
}

export default function ContactForm({ contactInfo, onChange }: ContactFormProps) {
  return (
    <div className="bg-white border border-neutral-gray2 rounded-lg search-box-shadow p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-xl bg-primary-tint1 border border-primary-tint5/80 text-primary-blue flex items-center justify-center shrink-0">
          <MailIcon className="w-5 h-5" />
        </div>
        <h2 className="text-2xl font-bold text-neutral-gray8">اطلاعات تماس</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-neutral-gray8 font-bold text-sm">
            <MailIcon className="text-primary-blue w-4 h-4" />
            ایمیل *
          </label>
          <input
            type="email"
            value={contactInfo.email}
            onChange={(e) => onChange({ ...contactInfo, email: e.target.value })}
            className="w-full px-5 py-4 border border-neutral-gray3 rounded-lg input-focus"
            placeholder="example@email.com"
            required
          />
          <p className="text-sm text-neutral-gray6 flex items-center gap-2">
            <CheckCircleIcon className="text-green-600 w-4 h-4" />
            بلیط به این ایمیل ارسال می‌شود
          </p>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-neutral-gray8 font-bold text-sm">
            <PhoneIcon className="text-primary-blue w-4 h-4" />
            شماره موبایل *
          </label>
          <input
            type="tel"
            value={contactInfo.phone}
            onChange={(e) => onChange({ ...contactInfo, phone: e.target.value })}
            className="w-full px-5 py-4 border border-neutral-gray3 rounded-lg input-focus"
            pattern="09[0-9]{9}"
            placeholder="09123456789"
            required
          />
          <p className="text-sm text-neutral-gray6 flex items-center gap-2">
            <CheckCircleIcon className="text-green-600 w-4 h-4" />
            برای ارسال پیامک تأیید
          </p>
        </div>
      </div>
    </div>
  );
}
