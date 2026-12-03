import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub, FaLinkedin, FaGlobe, FaEnvelope } from "react-icons/fa";
import BASE_API_URL from "@/services/axiosInstance";
import CourseCard from "@/components/courses/CoursesCard";
import { poppins } from "@/lib/fonts";
import { cn } from "@/lib/utils";

const COURSES_PER_PAGE = 9;

async function getAuthor(slug: string) {
  try {
    const res = await fetch(`${BASE_API_URL}/author/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

async function getAuthorCourses(slug: string, page: number) {
  try {
    const res = await fetch(
      `${BASE_API_URL}/author/${slug}/courses?page=${page}&limit=${COURSES_PER_PAGE}`,
      { next: { revalidate: 60 } },
    );
    if (!res.ok) return { data: [], totalPages: 1, currentPage: 1 };
    return await res.json();
  } catch {
    return { data: [], totalPages: 1, currentPage: 1 };
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const author = await getAuthor(params.slug);
  if (!author) return { title: "Author" };

  const title = `${author.name}${author.workRole ? ` — ${author.workRole}` : ""}`;
  const description =
    author.bio || `Courses and profile of ${author.name} on Codynn.`;
  const url = `https://www.codynn.com/courses/authors/${author.slug || params.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Codynn",
      type: "profile",
      ...(author.image && {
        images: [{ url: author.image, alt: author.name }],
      }),
    },
  };
}

export default async function AuthorPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { page?: string };
}) {
  const author = await getAuthor(params.slug);
  if (!author) notFound();

  const page = Math.max(1, Number(searchParams.page) || 1);
  const coursesRes = await getAuthorCourses(params.slug, page);
  const courses: any[] = coursesRes?.data ?? [];
  const totalPages: number = coursesRes?.totalPages ?? 1;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    ...(author.workRole && { jobTitle: author.workRole }),
    ...(author.image && { image: author.image }),
    ...(author.bio && { description: author.bio }),
    url: `https://www.codynn.com/courses/authors/${author.slug || params.slug}`,
    sameAs: [author.linkedinUrl, author.githubUrl, author.websiteUrl].filter(
      Boolean,
    ),
  };

  return (
    <main
      className={cn(
        "max-w-[1280px] w-full px-4 sm:px-8 mx-auto py-8 sm:py-14 space-y-10",
        poppins.className,
      )}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Author profile */}
      <section className="flex flex-col sm:flex-row items-start gap-6">
        {author.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={author.image}
            alt={author.name}
            className="h-28 w-28 sm:h-36 sm:w-36 rounded-full object-cover border border-[#9D9D9D] dark:border-[#454545] shrink-0"
          />
        )}
        <div className="space-y-3">
          <div>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              {author.name}
            </h1>
            {author.workRole && (
              <p className="text-[#757575] dark:text-[rgba(255,255,255,0.6)] text-lg">{author.workRole}</p>
            )}
          </div>

          {author.bio && (
            <p className="text-sm sm:text-base text-black/70 max-w-2xl dark:text-[rgba(255,255,255,0.8)]">
              {author.bio}
            </p>
          )}

          <div className="flex items-center gap-4 pt-1">
            {author.linkedinUrl && (
              <a
                href={author.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${author.name} on LinkedIn`}
                className="text-[#757575] dark:text-[rgba(255,255,255,0.6)] hover:text-black transition-colors dark:hover:text-[#f5f5f5]"
              >
                <FaLinkedin size={20} />
              </a>
            )}
            {author.githubUrl && (
              <a
                href={author.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${author.name} on GitHub`}
                className="text-[#757575] dark:text-[rgba(255,255,255,0.6)] hover:text-black transition-colors dark:hover:text-[#f5f5f5]"
              >
                <FaGithub size={20} />
              </a>
            )}
            {author.websiteUrl && (
              <a
                href={author.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${author.name}'s website`}
                className="text-[#757575] dark:text-[rgba(255,255,255,0.6)] hover:text-black transition-colors dark:hover:text-[#f5f5f5]"
              >
                <FaGlobe size={20} />
              </a>
            )}
            {author.email && (
              <a
                href={`mailto:${author.email}`}
                aria-label={`Email ${author.name}`}
                className="text-[#757575] dark:text-[rgba(255,255,255,0.6)] hover:text-black transition-colors dark:hover:text-[#f5f5f5]"
              >
                <FaEnvelope size={20} />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Author courses */}
      <section className="space-y-5">
        <h2 className="text-xl font-medium border-b-2 border-black dark:border-[#f5f5f5] w-fit">
          Courses by {author.name}
        </h2>

        {courses.length === 0 ? (
          <p className="text-gray-500 dark:text-[rgba(255,255,255,0.6)] py-6">No courses yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {courses.map((course: any) => (
              <div key={course._id} className="flex justify-center w-full">
                <CourseCard
                  course={course}
                  enrolled={course?.enrolled}
                  progress={course?.progress}
                  completed={course?.isCompleted}
                />
              </div>
            ))}
          </div>
        )}

        {/* Pagination (SSR-friendly links) */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-4">
            {page > 1 && (
              <Link
                href={`/authors/${params.slug}?page=${page - 1}`}
                className="px-4 py-1.5 rounded-full border border-gray-300 dark:border-[#454545] hover:bg-gray-50 dark:hover:bg-white/5 text-sm"
              >
                Previous
              </Link>
            )}
            <span className="text-sm text-gray-500 dark:text-[rgba(255,255,255,0.6)]">
              Page {page} of {totalPages}
            </span>
            {page < totalPages && (
              <Link
                href={`/authors/${params.slug}?page=${page + 1}`}
                className="px-4 py-1.5 rounded-full border border-gray-300 dark:border-[#454545] hover:bg-gray-50 dark:hover:bg-white/5 text-sm"
              >
                Next
              </Link>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
