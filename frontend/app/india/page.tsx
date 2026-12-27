import type { Metadata } from 'next';
import CountryLandingPageContent from '@/components/CountryLandingPageContent';
import JsonLd from '@/components/seo/JsonLd';
import { getCountryBySlug } from '@/data/globalPresenceData';
import {
  buildCountryJsonLd,
  buildCountryMetadata,
} from '@/lib/seo/countryPageHelper';

const country = getCountryBySlug('india')!;

export const metadata: Metadata = buildCountryMetadata(country);

export default function IndiaLandingPage() {
  return (
    <>
      <JsonLd schema={buildCountryJsonLd(country)} />
      <CountryLandingPageContent country={country} />
    </>
  );
}
