"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Globe, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import ServiceHover from "../navbar-hover/services";
import SearchBar from "./searchBar";
import Image from "next/image";

export default function Navbar({ lang = "en", dict }) {
  const [isOpen, setIsOpen] = useState(null);
  const router = useRouter();
  const isArabic = lang === "ar";

  const switchLanguage = (targetLang) => {
    const currentPath =
      typeof window !== "undefined" ? window.location.pathname : `/${lang}`;
    const segments = currentPath.split("/");
    segments[1] = targetLang;
    router.push(segments.join("/"));
  };

  // const preItems = dict.services;
  // console.log(preItems.menuItems);

  // const items = dict.services?.menuItems?.map((item) => {
  //   return item;
  // });
  const projects = dict.projects?.menuItems ?? {};
  const about = dict.about?.menuItems ?? {};
  const items = dict.services?.menuItems ?? {};

  // console.log("items", items);
  // console.log("about", about);
  // console.log("projects", projects);
  // console.log(dict.services?.title);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-navy text-white">
      <div
        className="max-w-7xl mx-auto flex h-20 items-center justify-between px-6 sm:px-8 hover:cursor-pointer"
        // onMouseEnter={() => setIsOpen(true)}
        // onMouseLeave={() => setIsOpen(false)}
      >
        {/* Brand Title / Logo */}
        <Link href={`/${lang}`} className="flex items-center gap-2">
          <Image
            src={dict.logo ?? "/images/logo.png"} // Update to your actual logo file path in /public
            alt="NileGeo Solutions & Drilling Ltd Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-10 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-extrabold text-lg text-white tracking-wide">
              {isArabic ? (
                <>
                  <span className="text-white">نايل</span>{" "}
                  <span className="text-emerald-400">جيو</span>
                  <span className="text-slate-400 font-normal text-xs mx-1">
                    |
                  </span>
                  <span className="text-white">Nile</span>
                  <span className="text-emerald-400">Geo</span>
                </>
              ) : (
                <>
                  <span className="text-white">Nile</span>
                  <span className="text-emerald-400">Geo</span>
                  <span className="text-slate-400 font-normal text-xs mx-1">
                    |
                  </span>
                  <span className="text-emerald-400">نايل</span>{" "}
                  <span className="text-white">جيو</span>
                </>
              )}
            </span>
            <span className="text-[10px] text-slate-400 tracking-widest uppercase">
              {isArabic ? "المحدودة" : "Solutions & Drilling Ltd"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className=" relative h-full hidden md:flex items-center gap-8 text-sm font-medium hover:cursor-pointer"
          // onMouseEnter={() => setIsOpen(true)}
          // onMouseLeave={() => setIsOpen(false)}
        >
          <SearchBar lang={lang} />
          <div
            className="relative h-full flex items-center px-2 hover:border-b-2 border-emerald-400"
            onMouseEnter={() => setIsOpen("services")}
            onMouseLeave={() => setIsOpen(null)}
          >
            <Link
              href={`/${lang}/services`}
              className="hover:text-emerald-400 transition-colors "
              // onFocus={() => setIsOpen(true)}
              aria-expanded={isOpen}
              aria-haspopup="services"
              onBlur={(e) => {
                if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) {
                  setIsOpen(null);
                }
              }}
            >
              {isArabic ? "الخدمات" : "Services"}
            </Link>
            {isOpen === "services" && (
              <div
                className="fixed inset-0 top-20 bottom-50  z-50 "
                role="menu"
              >
                <ServiceHover
                  items={items}
                  title={dict.services?.title ?? ""}
                  body={dict.services?.subtitle ?? ""}
                  btnText={lang === "en" ? "Services" : "الخدمات"}
                  lang={lang}
                />
              </div>
            )}
          </div>
          <div
            className="relative h-full flex items-center px-2 hover:border-b-2 border-emerald-400"
            onMouseEnter={() => setIsOpen("projects")}
            onMouseLeave={() => setIsOpen(null)}
          >
            <Link
              href={`/${lang}/projects`}
              className="hover:text-emerald-400 transition-colors"
              aria-expanded={isOpen}
              aria-haspopup="projects"
              onBlur={(e) => {
                if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) {
                  setIsOpen(null);
                }
              }}
            >
              {isArabic ? "المشاريع" : "Projects"}
            </Link>
            {isOpen === "projects" && (
              <div
                className="fixed inset-0 top-20 bottom-50 z-50  "
                role="menu"
              >
                <ServiceHover
                  items={projects}
                  title={dict.projects?.title ?? ""}
                  body={dict.projects?.subtitle ?? ""}
                  btnText={lang === "en" ? "Projects" : "المشاريع"}
                  lang={lang}
                />
              </div>
            )}
          </div>
          <div
            className="relative h-full flex items-center px-2 hover:border-b-2 border-emerald-400"
            onMouseEnter={() => setIsOpen("about")}
            onMouseLeave={() => setIsOpen(null)}
          >
            <Link
              href={`/${lang}/about`}
              className="hover:text-emerald-400 transition-colors"
              aria-expanded={isOpen === "about"}
              aria-haspopup="menu"
              onBlur={(e) => {
                if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) {
                  setIsOpen(null);
                }
              }}
              onClick={() => {
                setIsOpen(null);
              }}
            >
              {isArabic ? "عن الشركة" : "About"}
            </Link>
            {isOpen === "about" && (
              <div
                className="fixed inset-0 top-20 bottom-50  z-50  "
                role="menu"
              >
                <ServiceHover
                  items={about}
                  title={dict.about?.title ?? ""}
                  body={dict.about?.subtitle ?? ""}
                  btnText={lang === "en" ? "Objectives" : "الأهداف"}
                  lang={lang}
                />
              </div>
            )}
          </div>

          {/* Language Switcher Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              nativeButton={false}
              render={
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-slate-800 hover:text-white cursor-pointer"
                />
              }
            >
              <Globe className="h-4 w-4 mr-2" />
              {isArabic ? "العربية" : "English"}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-navy text-white border-slate-700"
            >
              <DropdownMenuItem
                onClick={() => switchLanguage("en")}
                className="hover:bg-slate-800 cursor-pointer"
              >
                English
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => switchLanguage("ar")}
                className="hover:bg-slate-800 cursor-pointer"
              >
                العربية (Arabic)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Action Button */}
          <Button
            className="bg-navy hover:bg-navy-hover text-white border border-slate-600 shadow-sm cursor-pointer"
            onClick={() => router.push("/contact")}
          >
            {isArabic ? "تواصل معنا" : "Contact Us"}
          </Button>
        </nav>

        {/* Mobile Menu Drawer */}
        <div className="md:hidden flex items-center gap-2">
          <Sheet>
            <SheetTrigger
              nativeButton={false}
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-slate-800 cursor-pointer"
                />
              }
            >
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent
              side={isArabic ? "left" : "right"}
              className="bg-navy text-white border-slate-800"
            >
              <div className="flex flex-col gap-6 mt-8 text-lg font-medium">
                <Link href={`/${lang}/services`}>
                  {isArabic ? "الخدمات" : "Services"}
                </Link>
                <Link href={`/${lang}/projects`}>
                  {isArabic ? "المشاريع" : "Projects"}
                </Link>
                <Link href={`/${lang}/about`}>
                  {isArabic ? "عن الشركة" : "About"}
                </Link>
                <Button
                  className="bg-navy hover:bg-navy-hover text-white border border-slate-600 shadow-sm cursor-pointer"
                  onClick={() => router.push("/contact")}
                >
                  {isArabic ? "تواصل معنا" : "Contact Us"}
                </Button>

                <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                  <Button
                    onClick={() => switchLanguage("en")}
                    variant="outline"
                    className="text-white border-slate-700 bg-transparent cursor-pointer"
                  >
                    English
                  </Button>
                  <Button
                    onClick={() => switchLanguage("ar")}
                    variant="outline"
                    className="text-white border-slate-700 bg-transparent cursor-pointer"
                  >
                    العربية
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
