import {
  ServiceLanding,
  serviceMetadata,
} from '@/components/portfolio/ServiceLanding';

export const metadata = serviceMetadata('paginas-web-cali');

export default function PaginasWebCaliPage() {
  return <ServiceLanding slug="paginas-web-cali" />;
}
