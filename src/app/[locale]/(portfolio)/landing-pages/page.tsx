import {
  ServiceLanding,
  serviceMetadata,
} from '@/components/portfolio/ServiceLanding';

export const metadata = serviceMetadata('landing-pages');

export default function LandingPagesPage() {
  return <ServiceLanding slug="landing-pages" />;
}
