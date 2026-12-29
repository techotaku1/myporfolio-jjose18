import {
  ServiceLanding,
  serviceMetadata,
} from '@/components/portfolio/ServiceLanding';

export const metadata = serviceMetadata('automatizacion-whatsapp');

export default function AutomatizacionWhatsappPage() {
  return <ServiceLanding slug="automatizacion-whatsapp" />;
}
