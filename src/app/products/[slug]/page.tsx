import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Download, CheckCircle2 } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { SiteImage } from "@/components/ui/SiteImage";
import { siteImages } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { InquiryForm } from "@/components/ui/InquiryForm";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CTASection } from "@/components/ui/CTASection";
import { JsonLd, productSchema, breadcrumbSchema } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo";
import { getProduct, getProductSlugs, products } from "@/content/products";
import { getFeaturedFAQs } from "@/content/faqs";
import { getFeaturedPosts } from "@/content/blog";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return createMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${slug}`,
    image: product.image,
    keywords:
      product.category === "laboratory"
        ? ["halogen moisture analyzer price", "rapid moisture tester", "loss on drying analyzer"]
        : product.model === "GMLIL-L3000" ? ["ultrasonic liquid interface detector", "reactor discharge phase separation", "GMLIL-L3000"]
        : product.slug === "online-particle-size-analyzer" ? ["acoustic particle size analyzer", "online particle size distribution", "D50 and D90 monitoring"]
        : ["inline moisture sensor", "real-time moisture measurement", `${product.method} moisture analyzer`],
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const isInterface = product.model === "GMLIL-L3000";
  const relatedFaqs = isInterface ? [
    { id: "phase-location", category: "Applications", question: "What does the detector show?", answer: "It identifies the liquid passing through the outlet at that moment. The trend helps operators see when the next phase arrives." },
    { id: "phase-setup", category: "Selection", question: "Can it distinguish an intermediate layer?", answer: "Yes, if the intermediate layer has a distinct acoustic response. Check this during calibration with the actual liquids." },
    { id: "phase-output", category: "Integration", question: "How does the signal reach the DCS?", answer: "The standard instrument uses a passive 4–20 mA output. Switching and Modbus RTU outputs are optional." },
  ] : getFeaturedFAQs(3);
  const relatedPosts = getFeaturedPosts(2);
  const otherProducts = products.filter((p) => p.slug !== slug);
  const isLaboratory = product.category === "laboratory";

  return (
    <>
      <JsonLd data={productSchema(product)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "https://www.alzro.com" },
          { name: "Products", url: "https://www.alzro.com/products" },
          {
            name: product.name,
            url: `https://www.alzro.com/products/${slug}`,
          },
        ])}
      />

      {/* Hero */}
      <section className="industrial-gradient pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <nav className="mb-6 text-sm text-white/50">
            <Link href="/products" className="hover:text-white transition-colors">
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">{product.name}</span>
          </nav>
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-4">
                {product.method}
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-white/70">{product.tagline}</p>
              <p className="mt-4 text-white/60 leading-relaxed">
                {product.description}
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button href="/contact?type=datasheet" variant="primary" size="lg">
                  <Download className="h-4 w-4" />
                  Request Datasheet
                </Button>
                <Button
                  href="/contact?type=engineer"
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white hover:text-primary"
                >
                  Talk to Engineer
                </Button>
              </div>
            </div>
            <SiteImage
              src={product.image}
              alt={product.name}
              variant="product"
              className="aspect-[4/3] w-full shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <Section>
        <SectionHeader
          label="Key Features"
          title={
            isLaboratory
              ? "Built for Fast, Repeatable Reference Testing"
              : "Engineered for Industrial Reliability"
          }
          align="left"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {product.features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-3 rounded-sm border border-border p-4"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-accent mt-0.5" />
              <span className="text-sm text-primary">{feature}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Specifications */}
      <Section className="bg-surface">
        <SectionHeader
          label="Technical Specifications"
          title="Detailed Product Specifications"
        />
        <div className="mx-auto max-w-3xl overflow-hidden rounded-sm border border-border bg-white shadow-sm">
          <table className="w-full">
            <tbody>
              {Object.entries(product.specifications).map(
                ([key, value], i) => (
                  <tr
                    key={key}
                    className={i % 2 === 0 ? "bg-white" : "bg-surface"}
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-primary w-2/5">
                      {key}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted">{value}</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Applications */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <SectionHeader
              label="Applications"
              title={
                isLaboratory
                  ? "Laboratory and Calibration Applications"
                  : "Industrial Applications"
              }
              description={
                isLaboratory
                  ? "Typical uses for rapid sample testing, quality control, and verification of inline moisture measurements."
                  : "Typical inline installation targets based on ALZRO product positioning and real process requirements."
              }
              align="left"
            />
            <ul className="space-y-3">
              {product.applications.map((app) => (
                <li
                  key={app}
                  className="flex items-center gap-3 text-sm text-primary"
                >
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                  {app}
                </li>
              ))}
            </ul>
          </div>

          {/* Installation diagram */}
          <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
              Installation Overview
            </p>
            <SiteImage
              src={
                product.applicationImage
                  ? product.applicationImage
                  : siteImages.nirBeamEffect
              }
              alt={
                isLaboratory
                  ? "AL-1201 halogen moisture analyzer used for laboratory reference testing and calibration"
                  : isInterface ? "GMLIL-L3000 mounted beside the discharge sight glass"
                  : product.slug === "online-particle-size-analyzer"
                  ? "Particle monitoring at a sand processing plant"
                  : "Online NIR moisture analyzer installed outside an inspection window for non-contact measurement"
              }
              variant="industry"
              className="aspect-[16/10] w-full mb-4"
            />
            <p className="text-sm text-muted leading-relaxed">
              {product.installationOverview ??
                "Mount the sensor head above the process line with the circular NIR lens facing directly downward toward the material surface. Connect the display unit and link to your control system through the available output options. The system supports non-contact measurement, configurable timing, and difficult powder and bulk-material applications."}
            </p>
          </div>
        </div>
      </Section>

      {(product.bestFor || product.benefits || product.integration) && (
        <Section className="bg-surface">
          <div className="grid gap-8 lg:grid-cols-3">
            {product.bestFor && (
              <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
                  Best Fit
                </p>
                <ul className="space-y-3">
                  {product.bestFor.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-primary">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.benefits && (
              <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
                  Process Benefits
                </p>
                <ul className="space-y-3">
                  {product.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-primary">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.integration && (
              <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
                  Integration Options
                </p>
                <ul className="space-y-3">
                  {product.integration.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-primary">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {product.referenceIndustries && product.referenceIndustries.length > 0 && (
        <Section>
          <SectionHeader
            label="Reference Industries"
            title="Application References"
            description={
              isLaboratory
                ? "Representative laboratory and quality-control uses for rapid reference moisture testing."
                : "Representative industries where this product can support online process moisture control."
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.referenceIndustries.map((industry) => (
              <div
                key={industry}
                className="rounded-sm border border-border bg-white px-5 py-4 text-sm font-medium text-primary shadow-sm"
              >
                {industry}
              </div>
            ))}
          </div>
        </Section>
      )}

      {(product.limitations || product.selectionInputs || product.referenceGuidance) && (
        <Section className="bg-surface">
          <SectionHeader
            label="Selection and Validation"
            title={isLaboratory ? "Build a Reliable Laboratory Method" : "Confirm Fit Before Installation"}
            description={
              isLaboratory
                ? "Sample preparation, heating method, and the reporting basis must be defined for the actual material."
                : "A useful online result depends on the material, measuring point, reference method, and control objective—not the sensor specification alone."
            }
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {product.selectionInputs && (
              <GuidanceCard title="Information Needed" items={product.selectionInputs} />
            )}
            {product.referenceGuidance && (
              <GuidanceCard
                title={isLaboratory ? "Method Development" : "Calibration and Verification"}
                items={product.referenceGuidance}
              />
            )}
            {product.limitations && (
              <GuidanceCard title="Limits to Consider" items={product.limitations} />
            )}
          </div>
          {product.maintenance && (
            <div className="mt-6 rounded-sm border border-border bg-white p-6 shadow-sm">
              <h3 className="font-bold text-primary">Routine Care and Quality Checks</h3>
              <ul className="mt-4 grid gap-3 md:grid-cols-3">
                {product.maintenance.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-primary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      )}

      {/* Inquiry + Related */}
      <Section className="bg-surface">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              label="Get Started"
              title="Request Product Information"
              description="Complete the form and our application engineers will provide a tailored recommendation."
              align="left"
            />
            <InquiryForm
              defaultType="datasheet"
              productName={product.name}
              productCategory={product.category}
            />
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-primary mb-4">
                Related FAQs
              </h3>
              <div className="rounded-sm border border-border bg-white p-4">
                <FAQAccordion items={relatedFaqs} />
              </div>
            </div>

            {!isInterface && <div>
              <h3 className="text-lg font-bold text-primary mb-4">
                Related Articles
              </h3>
              <div className="space-y-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block rounded-sm border border-border bg-white p-4 hover:border-accent/30 transition-colors"
                  >
                    <p className="text-sm font-semibold text-primary">
                      {post.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-light">
                      {formatDate(post.publishedAt)} · {post.readTime}
                    </p>
                  </Link>
                ))}
              </div>
            </div>}
          </div>
        </div>
      </Section>

      {/* Other Products */}
      {otherProducts.length > 0 && (
        <Section>
          <SectionHeader
            label="Related Products"
            title="Explore Other Solutions"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherProducts.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="group flex items-center gap-4 rounded-sm border border-border p-4 hover:border-accent/30 transition-colors"
              >
                <SiteImage
                  src={p.image}
                  alt={p.name}
                  variant="product"
                  className="h-20 w-20 shrink-0"
                />
                <div>
                  <h3 className="font-bold text-primary group-hover:text-accent transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-sm text-muted">{p.accuracy}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-accent ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CTASection
        headline={
          isLaboratory
            ? `Need a Reference Method for ${product.name}?`
            : `Ready to Deploy ${product.name}?`
        }
        description={
          isLaboratory
            ? "Share your material, expected moisture range, and current oven method for a test-method and quotation recommendation."
            : "Get a free application assessment and installation quote from our engineering team."
        }
      />
    </>
  );
}

function GuidanceCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-sm border border-border bg-white p-6 shadow-sm">
      <h3 className="font-bold text-primary">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-primary">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
