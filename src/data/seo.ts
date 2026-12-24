import { z } from "astro:content";

export const seoSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  image: z.string().optional(),
  canonical: z.string().url().optional(),
  robots: z.string().optional(),
  jsonLd: z.record(z.string(), z.unknown()).optional(),
});

export type Seo = z.infer<typeof seoSchema>;

export const seoDefaults = {
  siteName: "SY | Serhii Yahdzhyiev",
  title: "SY | Serhii Yahdzhyiev",
  description:
    "Personal website of Serhii Yahdzhyiev - software engineer and musician.",
};
