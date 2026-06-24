import { Link } from 'wouter';
import { SiFacebook, SiYoutube, SiInstagram, SiTiktok, SiPinterest } from 'react-icons/si';
import { ChevronDown, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const links = [
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Summer Collection' 26", href: "/collections/summer-collection" },
  { label: "Wash & Wear Collection", href: "/collections/wash-wear" },
  { label: "Luxury Fabrics", href: "/collections/luxury" },
  { label: "Cotton Collection", href: "/collections/cotton" },
  { label: "Premium Suiting", href: "/collections/premium-suiting" },
  { label: "All Season Fabrics", href: "/collections/all-season" },
  { label: "Styling Guide", href: "/pages/styling-guide" },
  { label: "Our Story", href: "/pages/our-story" },
  {
    label: "Our Brands",
    href: "#",
    children: [
      { label: "Shaffer", href: "/collections/shaffer" },
      { label: "Dragger", href: "/collections/dragger" },
      { label: "Zarcol", href: "/collections/zarcol" },
    ],
  },
  { label: "Lookbook", href: "/pages/lookbook" },
  { label: "Gift Box", href: "/collections/gift-box" },
];

function DesktopNav() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <nav className="hidden lg:block bg-white border-b border-border">
      <ul className="flex justify-center flex-wrap max-w-[1600px] mx-auto px-4">
        {links.map((link) => (
          <li
            key={link.label}
            className="relative"
            onMouseEnter={() => link.children ? setOpenDropdown(link.label) : undefined}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href={link.href}
              className="flex items-center gap-1 px-3 xl:px-4 py-4 text-[12px] font-medium tracking-wide text-foreground uppercase hover:opacity-60 transition-opacity relative group whitespace-nowrap"
            >
              {link.label}
              {link.children && <ChevronDown size={12} />}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-foreground transition-all duration-300 group-hover:w-full" />
            </Link>
            {link.children && openDropdown === link.label && (
              <div className="absolute top-full left-0 bg-white shadow-lg border border-border min-w-[160px] z-50">
                {link.children.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    className="block px-5 py-3 text-[12px] uppercase tracking-wide hover:bg-gray-50 transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer panel — slides in from left, 80% wide max 320px */}
      <div
        className={`lg:hidden fixed top-0 left-0 h-full w-[80vw] max-w-[320px] bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Drawer header with close button */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-foreground">Menu</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded-full hover:bg-gray-100 transition-colors text-foreground"
            data-testid="button-close-mobile-menu"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex-1 overflow-y-auto">
          <ul className="divide-y divide-border">
            {links.map((link) => (
              <li key={link.label}>
                {link.children ? (
                  <>
                    <button
                      onClick={() => setOpenSection(openSection === link.label ? null : link.label)}
                      className="w-full flex justify-between items-center px-5 py-4 text-sm uppercase tracking-wider font-medium text-foreground text-left"
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 flex-shrink-0 ${openSection === link.label ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {openSection === link.label && (
                      <div className="bg-gray-50 border-t border-border">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={onClose}
                            className="block px-8 py-3 text-[13px] uppercase tracking-wide text-muted-foreground hover:text-foreground"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="block px-5 py-4 text-sm uppercase tracking-wider font-medium text-foreground hover:bg-gray-50"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Social icons at bottom */}
        <div className="px-5 py-5 border-t border-border flex-shrink-0">
          <div className="flex gap-5 text-foreground">
            <a href="#" aria-label="Facebook"><SiFacebook size={19} /></a>
            <a href="#" aria-label="YouTube"><SiYoutube size={19} /></a>
            <a href="#" aria-label="Instagram"><SiInstagram size={19} /></a>
            <a href="#" aria-label="TikTok"><SiTiktok size={19} /></a>
            <a href="#" aria-label="Pinterest"><SiPinterest size={19} /></a>
          </div>
        </div>
      </div>
    </>
  );
}

export function Navigation({ mobileOpen, onClose }: NavigationProps) {
  return (
    <>
      <DesktopNav />
      <MobileDrawer open={mobileOpen} onClose={onClose} />
    </>
  );
}
