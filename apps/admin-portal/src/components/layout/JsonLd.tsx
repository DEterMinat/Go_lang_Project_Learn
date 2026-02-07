export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "LuxeAura Clinic",
    "image": "https://luxeaura-clinic.com/images/logo.png",
    "@id": "https://luxeaura-clinic.com",
    "url": "https://luxeaura-clinic.com",
    "telephone": "+66-2-123-4567",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "88 Thong Lo Rd, Watthana",
      "addressLocality": "Bangkok",
      "postalCode": "10110",
      "addressCountry": "TH"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 13.736717,
      "longitude": 100.523186
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "20:00"
    },
    "priceRange": "$$$"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
