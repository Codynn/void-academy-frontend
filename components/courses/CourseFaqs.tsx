import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

type TFaq = { question: string; answer: string };

// Escape "<" so FAQ text can never close the <script> tag early.
const toJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

const CourseFaqs = ({
  faqs,
  embedded = false,
}: {
  faqs?: TFaq[];
  /** Inside the content column: no page-level width/padding of its own. */
  embedded?: boolean;
}) => {
  const validFaqs = (faqs || []).filter(
    (faq) => faq?.question?.trim() && faq?.answer?.trim(),
  );

  if (validFaqs.length === 0) return null;

  // FAQPage structured data. Google only shows FAQ rich results for a few site
  // types now, but the markup is harmless and the content is visible on the page.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: validFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      className={cn(
        "w-full flex flex-col items-start gap-3",
        !embedded && "max-w-[1280px] px-4 sm:px-8 mx-auto pb-8 sm:pb-14",
        poppins.className,
      )}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(faqSchema) }}
      />
      <h2 className="text-xl font-medium border-b-2 border-black dark:border-[#f5f5f5]">
        Frequently Asked Questions
      </h2>
      <div className="w-full space-y-3">
        {validFaqs.map((faq, i) => (
          <details
            key={i}
            className="group w-full border shadow-sm rounded-[16px] border-[#9D9D9D] dark:border-[#454545] hover:border-black dark:hover:border-[#f5f5f5]"
          >
            <summary className="w-full flex items-center justify-between gap-4 px-4 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="text-sm sm:text-lg font-medium">{faq.question}</h3>
              <ChevronDown
                strokeWidth={1}
                className="h-6 w-6 text-black/60 dark:text-[rgba(255,255,255,0.6)] shrink-0 transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="px-4 pb-4 text-sm sm:text-base text-[#757575] dark:text-[rgba(255,255,255,0.6)] whitespace-pre-line">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default CourseFaqs;
