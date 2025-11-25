import { Metadata } from 'next';
import SignInViewPage from '@/features/auth/components/sign-in-view';

export const metadata: Metadata = {
  title: 'Hemisphere | Sign In',
  description: 'Access Hemisphere Product App.'
};

export default async function Page() {
  return <SignInViewPage />;
}
