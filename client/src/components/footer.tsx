import { Link } from "wouter";
import { Heart, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const footerSections = [
  {
    title: 'Properties',
    links: [
      { label: 'Buy Property', href: '/?status=for_sale' },
      { label: 'Rent Property', href: '/?status=for_rent' },
      { label: 'Luxury Homes', href: '/?propertyType=house' },
      { label: 'Commercial', href: '/?propertyType=commercial' },
      { label: 'Investment', href: '/investment' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Plumbing', href: '/services?category=plumbing' },
      { label: 'Electrical', href: '/services?category=electrical' },
      { label: 'Healthcare', href: '/services?category=healthcare' },
      { label: 'Grocery Delivery', href: '/services?category=grocery' },
      { label: 'Transportation', href: '/services?category=transportation' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'About Us', href: '/about' },
    ],
  },
];

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link href="/">
              <h3 className="text-2xl font-bold text-primary mb-4 cursor-pointer" data-testid="footer-logo">
                PremiumEstate
              </h3>
            </Link>
            <p className="text-muted-foreground mb-6">
              Your premier destination for luxury real estate and comprehensive lifestyle services.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>123 Business Ave, Suite 100, New York, NY 10001</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Phone className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="h-4 w-4 mr-2 flex-shrink-0" />
                <span>info@premiumestate.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={social.label}
                    data-testid={`social-link-${social.label.toLowerCase()}`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-lg font-semibold text-foreground mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link 
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                      data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center text-muted-foreground text-sm mb-4 md:mb-0">
              <span>© 2024 PremiumEstate. All rights reserved.</span>
              <Heart className="h-4 w-4 mx-2 text-red-500" />
              <span>Made with care</span>
            </div>
            
            <div className="flex items-center space-x-6">
              <Link 
                href="/privacy"
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
                data-testid="footer-link-privacy"
              >
                Privacy
              </Link>
              <Link 
                href="/terms"
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
                data-testid="footer-link-terms"
              >
                Terms
              </Link>
              <Link 
                href="/cookies"
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
                data-testid="footer-link-cookies"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
