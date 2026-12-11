import type { Metadata } from 'next';
import { CvLanding } from '@/components/portfolio/CvLanding';
import { getBaseUrl } from '@/utils/Helpers';

const BASE_URL = getBaseUrl();

const DESCRIPTION =
  'Hoja de vida de Jose David Gonzalez, desarrollador full stack en Cali, Colombia: experiencia, educación y disponibilidad para trabajo remoto o reubicación.';

export const metadata: Metadata = {
  title: 'Hoja de vida',
  description: DESCRIPTION,
  alternates: {
    canonical: `${BASE_URL}/cv`,
  },
  openGraph: {
    type: 'profile',
    locale: 'es_CO',
    url: `${BASE_URL}/cv`,
    title: 'Hoja de vida | Jose David Gonzalez',
    description: DESCRIPTION,
  },
};

export default function CvPage() {
  return <CvLanding />;
}
