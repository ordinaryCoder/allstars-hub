import { AuthLayoutContainer } from '@/components/auth/AuthLayoutContainer';
import Link from 'next/link';
import { ContactForm } from './_components/ContactForm';

export default function ContactUsPage() {
  return (
    <AuthLayoutContainer
      title="Contact Support"
      subtitle="We're here to help. Send us a message."
    >
      <ContactForm />
      <p className="mt-6 text-center text-sm text-slate-500">
        Return to{' '}
        <Link
          href="/login"
          className="text-slate-900 font-semibold hover:underline rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
        >
          Log In
        </Link>
      </p>
    </AuthLayoutContainer>
  );
}
