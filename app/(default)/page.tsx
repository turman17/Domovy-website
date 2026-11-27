import HomePage from '@/components/pages/HomePage';
import { homeMetadata } from '@/app/i18n/metadata';

export const metadata = homeMetadata();

export default function Home() {
  return <HomePage />;
}
