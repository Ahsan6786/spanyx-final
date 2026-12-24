import CountryLandingPageContent from '@/components/CountryLandingPageContent';
import { getCountryBySlug } from '@/data/globalPresenceData';
import { buildCountryJsonLd, buildCountryMetadata } from '@/lib/seo/countryPageHelper';

const country = getCountryBySlug('newyork')!;

export const metadata = buildCountryMetadata(country);

export default function NewYorkPage() {
  const jsonLd = buildCountryJsonLd(country);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CountryLandingPageContent country={country} />
    </>
  );
}
