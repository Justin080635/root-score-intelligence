import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Link } from 'react-router-dom';
import { MOTION_EASE } from '../../theme/motion';
import { BrandMark } from '../ui/BrandMark';
import { LinkButton } from '../ui/Button';

const NAV_LINKS = [
  { label: 'The problem', href: '#operational-reality' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Product preview', href: '#product-experience' },
  { label: 'Transparency', href: '#transparency' },
] as const;

export function PublicNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE3DD]/90 bg-[#F7F6F0]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="whitespace-nowrap text-[15px] font-bold tracking-tight text-[#174B3A]">
            Root Score Intelligence
          </span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Public page navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#4A5851] underline-offset-4 transition-colors duration-150 hover:text-[#174B3A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174B3A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + Mobile trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden sm:flex">
            <LinkButton
              to="/app"
              variant="primary"
              size="sm"
              className="min-h-[40px] px-4"
            >
              <span>Explore the platform</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </LinkButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="public-mobile-nav"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDE3DD] bg-white text-[#202B27] transition-colors hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: shouldReduceMotion ? 0 : smoothProgress,
          transformOrigin: '0% 50%',
        }}
        className="h-[2px] w-full bg-[#347C65]"
      />

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            id="public-mobile-nav"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="overflow-hidden border-t border-[#DDE3DD] bg-white px-4 shadow-md sm:px-6 lg:hidden"
          >
            <div className="py-4">
              <nav
                aria-label="Mobile public navigation"
                className="flex flex-col space-y-1"
              >
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#202B27] transition-colors hover:bg-[#E9EFE8] hover:text-[#174B3A]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-3 border-t border-[#DDE3DD] pt-3">
                <LinkButton
                  to="/app"
                  onClick={() => setMobileMenuOpen(false)}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <span>Explore the platform</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
