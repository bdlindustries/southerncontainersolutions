"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Truck, Phone, Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";
import { LOCATION_LINE } from "@/lib/siteMessages";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const [menuPathname, setMenuPathname] = useState(pathname);

  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (isMenuOpen) document.body.dataset.mobileMenuOpen = "";
    else delete document.body.dataset.mobileMenuOpen;
    return () => {
      delete document.body.dataset.mobileMenuOpen;
    };
  }, [isMenuOpen]);

  const primaryLinks = [
    { path: '/shop', label: 'Inventory' },
    { path: '/container-offices', label: 'Container Offices', navLabel: 'Offices' },
    { path: '/climate-controlled-storage-containers', label: 'Climate Storage', navLabel: 'Storage' },
    { path: '/rentals', label: 'Rentals' },
    { path: '/custom-builds', label: 'Custom Builds' },
    { path: '/locations', label: 'Service Areas', wideOnly: true },
  ];

  const secondaryLinks = [
    { path: '/contact', label: 'Contact' },
    { path: '/delivery', label: 'Delivery' },
    { path: '/faq', label: 'FAQ' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/projects', label: 'Projects' },
    { path: '/about', label: 'About' },
    { path: '/resources', label: 'Resources' },
  ];

  const isLinkActive = (path) =>
    pathname === path || pathname.startsWith(`${path}/`);

  return (
    <>
      <div className="surface-dark text-subtle py-2 px-4 md:px-8 text-xs font-medium justify-between items-center hidden lg:flex">
        <div className="flex space-x-6">
          <span className="flex items-center"><MapPin className="w-3 h-3 mr-1 text-accent" /> {LOCATION_LINE}</span>
          <span className="flex items-center"><Truck className="w-3 h-3 mr-1 text-accent" /> Delivering Across the Continental US</span>
        </div>
        <div className="flex space-x-6">
          <a href={PHONE_TEL} className="hover:text-ink transition-colors flex items-center">
            <Phone className="w-3 h-3 mr-1" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <nav className="bg-bone/95 backdrop-blur-md sticky top-0 z-50 border-b border-edge">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-20">
          <Link href="/" className="flex items-center shrink-0 mr-2 lg:mr-8 cursor-pointer">
            <Image
              src="/brand/logo-horizontal-light.png"
              alt="Southern Container Solutions"
              width={764}
              height={117}
              priority
              className="h-8 sm:h-9 md:h-11 w-auto"
            />
          </Link>

          <div className="hidden lg:flex space-x-3 xl:space-x-4 items-center font-display font-bold text-sm text-subtle">
            {primaryLinks.map(link => (
              <Link
                key={link.path}
                href={link.path}
                className={`${link.wideOnly ? 'hidden xl:block ' : ''}whitespace-nowrap transition-colors pb-1 border-b-2 ${isLinkActive(link.path) ? 'text-ink border-accent' : 'border-transparent hover:text-ink'}`}
              >
                {link.navLabel || link.label}
              </Link>
            ))}
            
            {/* Desktop Dropdown for Secondary Links */}
            <div className="relative group">
              <button className="flex items-center gap-1 whitespace-nowrap hover:text-ink transition-colors pb-1 border-b-2 border-transparent">
                More <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-edge rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all flex flex-col py-2">
                {primaryLinks.filter(link => link.wideOnly).map(link => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className="xl:hidden px-4 py-2 font-display font-bold hover:bg-concrete text-subtle hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                {secondaryLinks.map(link => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className="px-4 py-2 font-display font-bold hover:bg-concrete text-subtle hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-3 shrink-0 ml-4">
            <Link
              href="/shop"
              className="btn-primary px-6 lg:px-4 xl:px-6 py-2.5 text-sm whitespace-nowrap transition-all"
            >
              Shop Inventory
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-1">
            <a
              href={PHONE_TEL}
              aria-label="Call Southern Container Solutions"
              className="w-11 h-11 flex items-center justify-center rounded bg-rust text-bone hover:bg-rust-hover transition-colors"
            >
              <Phone className="w-5 h-5" aria-hidden />
            </a>
            <button
              type="button"
              className="text-ink p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-white border-b border-edge px-4 py-4 space-y-4 absolute w-full z-40">
            {primaryLinks.map(link => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-left font-display font-bold text-ink py-2 border-b border-edge"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 pb-1 text-xs font-bold text-subtle uppercase tracking-widest">More</div>
            {secondaryLinks.map(link => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block w-full text-left font-display font-bold text-ink py-2 border-b border-edge"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/shop"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary w-full px-6 py-4 text-base mt-6 flex justify-center items-center"
            >
              Shop Inventory <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
