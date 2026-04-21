"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import { Headphones, Shield, Tag, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="floatingGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Why Choose Us",
          id: "why-choose-us",
        },
        {
          name: "How It Works",
          id: "how-it-works",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="PrimeHub"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Premium Subscriptions Without the Premium Price"
      description="Access ChatGPT, Adobe Creative Cloud, Spotify, YouTube Premium, and more at unbeatable prices. Private accounts, 30-minute delivery, and risk-free access."
      tag="Fast Delivery • 24/7 Support"
      buttons={[
        {
          text: "View All Plans",
          href: "#services",
        },
        {
          text: "Contact Us",
          href: "https://wa.me/96181315613",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-geometric-triangles-with-neon-edges_23-2152020937.jpg"
      imageAlt="PrimeHub Premium Services"
      mediaAnimation="opacity"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/light-blue-3d-abstract-wave-pattern_53876-95187.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-render-background-with-network-connections-structure-design_1048-14922.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-techno-background-with-connecting-lines_1048-5570.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-render-abstract-network-communications-background-with-plexus-design_1048-15418.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-vector/duotone-it-service-business-card_23-2149482146.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="1000+ Happy Customers"
      marqueeItems={[
        {
          type: "text",
          text: "Instant 30m Delivery",
        },
        {
          type: "text",
          text: "Full Private Access",
        },
        {
          type: "text",
          text: "24/7 Support",
        },
        {
          type: "text",
          text: "Best Market Prices",
        },
        {
          type: "text",
          text: "7-Day Money Back",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "ChatGPT",
          price: "$5",
          variant: "1 Month",
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-robotic-badge-icon-design_53876-116029.jpg",
        },
        {
          id: "p2",
          name: "Adobe CC PRO",
          price: "$8",
          variant: "1 Month",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-green-sticker-with-writings-bright-green-surface_140725-66048.jpg",
        },
        {
          id: "p3",
          name: "Spotify Premium",
          price: "$4",
          variant: "1 Month",
          imageSrc: "http://img.b2bpic.net/free-vector/social-media-logotype-collection_23-2148170584.jpg",
        },
        {
          id: "p4",
          name: "YouTube Premium",
          price: "$4",
          variant: "1 Month",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-youtube-logo-silver-stand-with-dark-logos-background_134542-607.jpg",
        },
        {
          id: "p5",
          name: "Canva Pro",
          price: "$3",
          variant: "1 Month",
          imageSrc: "http://img.b2bpic.net/free-photo/pencil-right-side-with-white-background_187299-39926.jpg",
        },
        {
          id: "p6",
          name: "Netflix",
          price: "$3.3",
          variant: "1 Month",
          imageSrc: "http://img.b2bpic.net/free-vector/modern-instagram-composition-with-gradient-style_23-2147918697.jpg",
        },
      ]}
      title="Our Premium Services"
      description="Curated digital access for professionals and creators."
    />
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Shield,
          title: "Private Accounts",
          description: "100% private and personal access.",
        },
        {
          icon: Zap,
          title: "Fast Delivery",
          description: "Instant setup in less than 30 mins.",
        },
        {
          icon: Headphones,
          title: "24/7 Support",
          description: "We're always here via WhatsApp.",
        },
        {
          icon: Tag,
          title: "Best Prices",
          description: "Up to 70% off retail costs.",
        },
      ]}
      title="Why PrimeHub"
      description="Your trusted partner for premium digital access."
    />
  </div>

  <div id="how-it-works" data-section="how-it-works">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1",
          description: "Browse our selection",
        },
        {
          id: "m2",
          value: "2",
          description: "Contact us via WhatsApp",
        },
        {
          id: "m3",
          value: "3",
          description: "Get instant access",
        },
      ]}
      title="Simple Process"
      description="Get started in 3 easy steps."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "1mo",
          badge: "Essential",
          price: "$4",
          subtitle: "Monthly basic plans",
          features: [
            "Ad-free access",
            "Full account control",
            "30-min setup",
          ],
          buttons: [
            {
              text: "Contact Now",
              href: "#contact",
            },
          ],
        },
        {
          id: "6mo",
          badge: "Popular",
          price: "$15",
          subtitle: "6-month savings",
          features: [
            "Ad-free access",
            "Full account control",
            "Priority support",
            "Best value",
          ],
          buttons: [
            {
              text: "Contact Now",
              href: "#contact",
            },
          ],
        },
        {
          id: "12mo",
          badge: "Pro",
          price: "$25",
          subtitle: "1-year ultimate",
          features: [
            "Ad-free access",
            "Full account control",
            "24/7 VIP support",
            "Maximum savings",
          ],
          buttons: [
            {
              text: "Contact Now",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Simple Pricing"
      description="Unbeatable plans for premium subscriptions."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "k1",
          value: "1000+",
          description: "Happy Customers",
        },
        {
          id: "k2",
          value: "7+",
          description: "Premium Services",
        },
        {
          id: "k3",
          value: "24/7",
          description: "Support Team",
        },
        {
          id: "k4",
          value: "<30m",
          description: "Avg. Delivery",
        },
      ]}
      title="Trusted by Thousands"
      description="Our numbers speak for themselves."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "ChatGPT",
        "Adobe",
        "Spotify",
        "YouTube",
        "Canva",
        "Netflix",
        "Crunchyroll",
      ]}
      title="Premium Services Supported"
      description="Access world-leading digital platforms."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Are accounts private?",
          content: "Yes, all accounts are fully private.",
        },
        {
          id: "q2",
          title: "How fast is delivery?",
          content: "Instant delivery in 30 minutes.",
        },
        {
          id: "q3",
          title: "What payments?",
          content: "We accept Whish Money payments.",
        },
        {
          id: "q4",
          title: "Money back?",
          content: "7-day money-back guarantee.",
        },
        {
          id: "q5",
          title: "Subscription renewal?",
          content: "Yes, renew anytime.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about PrimeHub."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Ready to Start?"
      title="Get In Touch"
      description="Ready to order? Message us on WhatsApp or Email for instant help."
      imageSrc="http://img.b2bpic.net/free-photo/wallpaper-blue-orange-cubes-dark-background_1123-370.jpg"
      mediaAnimation="slide-up"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="PrimeHub"
      copyrightText="© 2026 PrimeHub. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
