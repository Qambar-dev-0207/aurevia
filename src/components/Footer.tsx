import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface w-full pt-24 pb-12 border-t border-primary-container/20 mt-auto">
      <div className="max-w-container-max mx-auto px-edge-margin-mobile md:px-edge-margin-desktop flex flex-col md:flex-row justify-between items-start gap-16">
        
        {/* Brand & Description */}
        <div className="flex flex-col gap-6 max-w-sm">
          <span className="font-headline-md text-3xl tracking-widest text-primary">
            AUREVIA
            <span className="rose-gold-text font-light text-xl italic ml-1">.studio</span>
          </span>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Ethereal Luminance in every piece. Crafted for the modern narrative, designed to be felt.
          </p>
          <div className="mt-8 text-outline font-body-md text-sm">
            © {new Date().getFullYear()} Aurevia Studio. All rights reserved.
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 w-full md:w-auto">
          <div className="flex flex-col gap-5">
            <h5 className="font-label-md text-xs text-primary tracking-[0.2em] mb-2 font-bold">
              EXPLORE
            </h5>
            <Link
              href="/collections"
              className="font-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/detail"
              className="font-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              Bespoke
            </Link>
            <Link
              href="/heritage"
              className="font-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              Heritage
            </Link>
          </div>
          
          <div className="flex flex-col gap-5">
            <h5 className="font-label-md text-xs text-primary tracking-[0.2em] mb-2 font-bold">
              STUDIO
            </h5>
            <Link
              href="/contact"
              className="font-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              Book Viewing
            </Link>
            <Link
              href="/custom"
              className="font-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              Custom Requests
            </Link>
            <Link
              href="/design-system"
              className="font-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              Design Tokens
            </Link>
          </div>

          <div className="flex flex-col gap-5 col-span-2 md:col-span-1">
            <h5 className="font-label-md text-xs text-primary tracking-[0.2em] mb-2 font-bold">
              LEGAL
            </h5>
            <Link
              href="#"
              className="font-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="font-body-md text-on-surface-variant hover:text-secondary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
