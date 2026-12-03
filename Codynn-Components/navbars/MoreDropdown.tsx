import React from "react";
import Link from "next/link";
import Image from "next/image";
import { poppins, syne } from "../lib/fonts";
import { GraduationCap, Briefcase, Building2, MoveRight } from "lucide-react";
import playstore from "./assets/playstore.png";
import mobileApp from "./assets/mobileApp.png";
import { DomainUrl } from "../constants/DomainUrl";

const LinkItem = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <Link
    href={href}
    className="font-normal text-[14px] leading-[160%] text-[#3D3D3D] hover:text-black transition-colors dark:text-[rgba(255,255,255,0.8)] dark:hover:text-[#f5f5f5]"
  >
    {children}
  </Link>
);

const ViewAll = ({ href }: { href: string }) => (
  <Link
    href={href}
    className=" text-[14px] leading-[160%] text-black flex items-center gap-1 underline underline-offset-2 dark:text-[#f5f5f5]"
  >
    View All
    <MoveRight size={12} />
  </Link>
);

const Title = ({
  children,
  href,
}: {
  children: React.ReactNode;
  href?: string;
}) => (
  <Link
    className="font-bold text-[16px] leading-[160%] text-black mb-1 dark:text-[#f5f5f5]"
    href={href || "#"}
  >
    {children}
  </Link>
);

const BottomButton = ({
  href,
  icon,
  title,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
}) => (
  <Link
    href={href}
    className="flex-1 flex items-center justify-center gap-3 border border-black/25 rounded-[14px] py-[14px] hover:bg-gray-50 transition-colors dark:border-[#454545] dark:hover:bg-[#1f1f1f]"
  >
    {icon}
    <span className="font-bold text-[16px] leading-[180%] tracking-[2%] text-black dark:text-[#f5f5f5]">
      {title}
    </span>
  </Link>
);

const MoreDropdown = ({ onClose }: { onClose: () => void }) => {
  const handleLinkClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("a")) {
      onClose();
    }
  };

  return (
    <div
      className={`${poppins.className} bg-white shadow-[0px_4px_8px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden dark:bg-[#1f1f1f] dark:border-[#454545] `}
      style={{ minHeight: "550px" }}
      onClick={(e) => {
        e.stopPropagation();
        handleLinkClick(e);
      }}
    >
      <div className="max-w-[1280px] px-8 mx-auto w-full flex flex-col py-6">
        <div className="flex-1 flex gap-4 xl:gap-8 justify-between items-start">
          {/* Col 1 */}
          <div className="flex flex-col gap-[12px] min-w-[120px]">
            <Title href={`${DomainUrl}/compiler`}>Compiler</Title>
            <LinkItem href={`${DomainUrl}/compiler/web/html`}>
              HTML, CSS & JS
            </LinkItem>
            <LinkItem href={`${DomainUrl}/compiler/web/php`}>
              PHP Environment
            </LinkItem>
            <LinkItem href={`${DomainUrl}/compiler/languages/lua`}>
              Lua
            </LinkItem>
            <LinkItem href={`${DomainUrl}/compiler/languages/qbasic`}>
              Qbasic
            </LinkItem>
            <LinkItem href={`${DomainUrl}/compiler/languages/python`}>
              Python
            </LinkItem>
            <LinkItem href={`${DomainUrl}/compiler/languages/dart`}>
              Dart
            </LinkItem>
            <LinkItem href={`${DomainUrl}/compiler/languages/rust`}>
              Rust
            </LinkItem>
            <LinkItem href={`${DomainUrl}/compiler/languages/r`}>
              R Language
            </LinkItem>
            <ViewAll href={`${DomainUrl}/compiler`} />
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-[12px] min-w-[120px]">
            <Title href={`${DomainUrl}/labs`}>Codynn Labs</Title>
            <LinkItem href={`${DomainUrl}/labs/category/portfolio`}>
              Portfolio
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/category/mini-projects`}>
              Mini Projects
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/category/landing-page`}>
              Landing Page
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/category/games`}>Games</LinkItem>
            <LinkItem href={`${DomainUrl}/labs/category/utilities`}>
              Utilities and Tools
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/category/ui-components`}>
              UI Components
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/category/clone`}>
              Clone/Inspired
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/category/learnsnips`}>
              LearnSnips
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/category/academy`}>
              Academy
            </LinkItem>
            <ViewAll href={`${DomainUrl}/labs`} />
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-[12px] min-w-[120px]">
            <Title href={`${DomainUrl}/labs/snippets`}>Codynn Snippet</Title>
            <LinkItem href={`${DomainUrl}/labs/snippets/language/Lua`}>
              Lua Snippets
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/snippets/language/Qbasic`}>
              Qbasic Snippet
            </LinkItem>
            <LinkItem href={`${DomainUrl}/labs/snippets/language/Python`}>
              Python Snippet
            </LinkItem>
            <ViewAll href={`${DomainUrl}/labs/snippets`} />

            <div className="mt-9 flex flex-col gap-[12px]">
              <Title href={`${DomainUrl}/merch`}>Merch</Title>
              <LinkItem href="https://www.codynn.com/merch">
                Codynn Diary
              </LinkItem>
              <LinkItem href="https://www.codynn.com/merch">Hoodie</LinkItem>
              <ViewAll href="https://www.codynn.com/merch" />
            </div>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col gap-[12px] min-w-[120px]">
            <Title href={`${DomainUrl}/resources`}>Resources</Title>
            <LinkItem href={`${DomainUrl}/resources/questions`}>
              Questions
            </LinkItem>
            <LinkItem href={`${DomainUrl}/resources/algorithms`}>
              Algorithms
            </LinkItem>
            <LinkItem href={`${DomainUrl}/resources/data-structures`}>
              Data Structure
            </LinkItem>
            <LinkItem href={`${DomainUrl}/resources/scripts`}>Scripts</LinkItem>
            <LinkItem href={`${DomainUrl}/resources/videos`}>Videos</LinkItem>
            <LinkItem href={`${DomainUrl}/resources/interview-questions`}>
              Interview Questions
            </LinkItem>
            <LinkItem href={`${DomainUrl}/documentation`}>
              Documentation
            </LinkItem>
            <LinkItem href={`${DomainUrl}/blogs`}>Blogs</LinkItem>
            <LinkItem href={`${DomainUrl}/bundles`}>Bundles</LinkItem>
            <ViewAll href={`${DomainUrl}/resources`} />
          </div>

          {/* Col 5 - Right Box */}
          <Link
            href="https://play.google.com/store/apps/details?id=com.allbachelor.androidedu"
            target="_blank"
            className="py-8 flex flex-col items-center justify-between w-[320px] relative overflow-hidden -ml-12 bg-[#F7F8FB] rounded-[22px] px-4 dark:bg-[#1f1f1f]"
          >
            <div className="text-center z-10 w-full flex flex-col items-center">
              <h3
                className={`${syne.className} font-bold text-[18px] leading-[140%] text-black mb-3 dark:text-[#f5f5f5]`}
              >
                Download the Codynn app.
              </h3>
              <div className="hover:opacity-90 transition-opacity">
                <Image
                  src={playstore}
                  alt="Get it on Google Play"
                  height={50}
                  className="w-auto"
                />
              </div>
            </div>
            <div
              className="mt-3 flex justify-center w-full z-10 relative"
              style={{ height: "240px" }}
            >
              <Image
                src={mobileApp}
                alt="Codynn Mobile App"
                className="object-contain absolute bottom-0 drop-shadow-xl"
                style={{ width: "85%" }}
              />
            </div>
          </Link>
        </div>

        {/* Bottom Buttons */}
        <div className=" flex mt-[56px] gap-[46px]">
          <BottomButton
            href={`${DomainUrl}/academy`}
            icon={<Building2 size={23} strokeWidth={2.25} />}
            title="Codynn Academy"
          />
          <BottomButton
            href={`${DomainUrl}/education`}
            icon={<GraduationCap size={23} strokeWidth={2.25} />}
            title="Codynn Education"
          />
          <BottomButton
            href={`${DomainUrl}/career`}
            icon={<Briefcase size={23} strokeWidth={2.25} />}
            title="Codynn Careers"
          />
        </div>
      </div>
    </div>
  );
};

export default MoreDropdown;
