# Step 4: SEO Optimization 🚀

How to verify your site ranks #1 for "Luxury Clinic".

## 1. Dynamic Metadata (Next.js)

Don't use static `<title>` tags. Use the Metadata API.

_File: `apps/admin-web/app/layout.tsx` (or specific page)_

```typescript
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | LuxeAura Clinic",
    default: "LuxeAura Clinic - Premium Aesthetic Center",
  },
  description:
    "Bangkok's premier destination for HIFU, Botox, and Facial Sculpting. Book your consultation today.",
  keywords: ["HIFU Bangkok", "Botox Thailand", "Luxury Clinic"],
  openGraph: {
    images: ["/images/clinic-hero.jpg"],
  },
};
```

## 2. Structured Data (JSON-LD)

Inject this into your `page.tsx` to get "Rich Results" (Star ratings, Map location) in Google.

_File: `apps/admin-web/app/components/JsonLd.tsx`_

```tsx
const JsonLd = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: "LuxeAura Clinic",
    image: "https://luxeaura.com/logo.png",
    "@id": "https://luxeaura.com",
    url: "https://luxeaura.com",
    telephone: "+66-2-123-4567",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Sukhumvit Road",
      addressLocality: "Bangkok",
      postalCode: "10110",
      addressCountry: "TH",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:00",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default JsonLd;
```

✅ **Checkpoint**: Inspect your page source. You should see the meta tags and the JSON-LD script block.
