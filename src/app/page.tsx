"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Award, Calendar, HelpCircle, Heart, Instagram, MapPin, MessageCircle, Music, Play, Radio, TrendingUp, Twitter, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="medium"
      sizing="small"
      background="gradientBars"
      cardStyle="glass-depth"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="outline"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "About", id: "about" },
            { name: "Music", id: "music" },
            { name: "Tour", id: "tour" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="1USE"
          button={{
            text: "Listen Now",
            href: "https://open.spotify.com"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroOverlay
          title="1USE"
          description="Experience the sound that defines a generation. Latest tracks, exclusive content, and behind-the-scenes moments."
          tag="Music Artist"
          tagIcon={Music}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582985959-leyvdkul.jpg"
          imageAlt="1USE performing on stage"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={true}
          buttons={[
            {
              text: "Listen Now",
              href: "https://open.spotify.com"
            },
            {
              text: "Latest Release",
              href: "music"
            }
          ]}
        />
      </div>
      
      <div id="about" data-section="about">
        <AboutMetric
          title="Crafting sounds that move souls, creating beats that unite hearts across the globe."
          metrics={[
            {
              icon: Play,
              label: "Monthly Streams",
              value: "2M+"
            },
            {
              icon: Users,
              label: "Global Fans",
              value: "500K+"
            },
            {
              icon: Music,
              label: "Tracks Released",
              value: "25+"
            },
            {
              icon: Award,
              label: "Chart Positions",
              value: "Top 10"
            }
          ]}
        />
      </div>
      
      <div id="music" data-section="music">
        <FeatureCardEight
          title="Latest Releases"
          description="Discover the tracks that are defining my sound right now"
          tag="New Music"
          tagIcon={Music}
          textboxLayout="default"
          features={[
            {
              id: 1,
              title: "Midnight Vibes",
              description: "A smooth blend of electronic beats and soulful melodies that captures the essence of late-night city life.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582986674-yocxuvyc.jpg",
              imageAlt: "Midnight Vibes album cover"
            },
            {
              id: 2,
              title: "Urban Dreams",
              description: "Hard-hitting hip-hop rhythms with introspective lyrics about chasing dreams in the concrete jungle.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582987472-eifa5th1.jpg",
              imageAlt: "Urban Dreams album cover"
            },
            {
              id: 3,
              title: "Summer Nights",
              description: "Feel-good pop anthem with infectious hooks that will have you dancing all night long.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582988016-dego3mb8.jpg",
              imageAlt: "Summer Nights album cover"
            }
          ]}
        />
      </div>
      
      <div id="tour" data-section="tour">
        <ProductCardOne
          title="Upcoming Shows"
          description="Catch me live at these upcoming performances"
          tag="Tour Dates"
          tagIcon={Calendar}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "1",
              name: "Los Angeles, CA",
              price: "Dec 15",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582989659-trktnxpd.jpg",
              imageAlt: "Concert venue"
            },
            {
              id: "2",
              name: "New York, NY",
              price: "Jan 8",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582989659-trktnxpd.jpg",
              imageAlt: "Concert venue"
            },
            {
              id: "3",
              name: "Chicago, IL",
              price: "Jan 22",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582989659-trktnxpd.jpg",
              imageAlt: "Concert venue"
            }
          ]}
        />
      </div>
      
      <div id="metrics" data-section="metrics">
        <MetricCardOne
          title="My Journey"
          description="Numbers that tell the story of our musical connection"
          tag="Stats"
          tagIcon={TrendingUp}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          metrics={[
            {
              id: "1",
              value: "2M",
              title: "monthly",
              description: "Streams across all platforms",
              icon: Play
            },
            {
              id: "2",
              value: "500K",
              title: "followers",
              description: "Loyal fans worldwide",
              icon: Heart
            },
            {
              id: "3",
              value: "50",
              title: "cities",
              description: "Performed live shows",
              icon: MapPin
            }
          ]}
        />
      </div>
      
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="What Fans Are Saying"
          description="Real voices from the community that keeps me inspired"
          tag="Fan Love"
          tagIcon={MessageCircle}
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Sarah",
              handle: "@sarahmusic",
              testimonial: "1USE's music speaks to my soul. Every track hits different and the energy is unmatched!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582990497-ymrqnq39.jpg",
              imageAlt: "Sarah, music fan"
            },
            {
              id: "2",
              name: "Marcus",
              handle: "@marcusbeats",
              testimonial: "Been following since day one. The evolution and growth is incredible to witness.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582991162-sh5bj01e.jpg",
              imageAlt: "Marcus, music enthusiast"
            },
            {
              id: "3",
              name: "Luna",
              handle: "@lunarvibes",
              testimonial: "Saw the live show last month - absolutely mind-blowing. Can't wait for the next tour!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582991926-spfsyasg.jpg",
              imageAlt: "Luna, concert goer"
            },
            {
              id: "4",
              name: "Alex",
              handle: "@alexsounds",
              testimonial: "The production quality and artistic vision is next level. True musical artistry.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582992933-mrk8pjz7.jpg",
              imageAlt: "Alex, music lover"
            }
          ]}
        />
      </div>
      
      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Stream Everywhere"
          description="Find my music on all major platforms"
          tag="Available On"
          tagIcon={Radio}
          textboxLayout="default"
          speed={30}
          showCard={true}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582993633-ky2imtyw.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582994405-qmz9ry27.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582995069-owsx9tyi.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582995877-gb0911xf.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582996551-1ke5p5vx.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582997392-6nghwq3r.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582998153-25lcc88t.jpg"
          ]}
        />
      </div>
      
      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Everything you need to know about my music and upcoming projects"
          tag="FAQ"
          tagIcon={HelpCircle}
          textboxLayout="default"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "When is your next album coming out?",
              content: "I'm currently working on my debut album with a planned release in early 2025. Stay tuned to my social media for exclusive updates and behind-the-scenes content."
            },
            {
              id: "2",
              title: "How can I book you for an event?",
              content: "For booking inquiries, please reach out through the contact form below or email my management team. We'll get back to you within 48 hours."
            },
            {
              id: "3",
              title: "Do you offer meet and greets?",
              content: "Yes! VIP packages with meet and greet opportunities are available for most shows. Check the tour dates section for specific venue details."
            },
            {
              id: "4",
              title: "Where can I buy merchandise?",
              content: "Official merchandise is available at live shows and through my website store. New designs drop regularly, so follow my socials for announcements."
            }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Stay Connected"
          title="Join the 1USE Family"
          description="Be the first to know about new releases, tour dates, and exclusive content. Join thousands of fans in the community."
          tagIcon={Users}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1763582988987-oa57604s.jpg"
          imageAlt="1USE in the studio"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="By subscribing, you agree to receive updates about new music and tour dates. Unsubscribe anytime."
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="1USE"
          copyrightText="© 2025 1USE. All rights reserved."
          columns={[
            {
              title: "Music",
              items: [
                {
                  label: "Latest Releases",
                  href: "music"
                },
                {
                  label: "Discography",
                  href: "discography"
                },
                {
                  label: "Playlists",
                  href: "playlists"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Tour Dates",
                  href: "tour"
                },
                {
                  label: "Newsletter",
                  href: "contact"
                },
                {
                  label: "Fan Club",
                  href: "fanclub"
                }
              ]
            },
            {
              title: "Support",
              items: [
                {
                  label: "Contact",
                  href: "contact"
                },
                {
                  label: "Booking",
                  href: "booking"
                },
                {
                  label: "Press Kit",
                  href: "press"
                }
              ]
            }
          ]}
          socialLinks={[
            {
              icon: Instagram,
              href: "https://instagram.com/1use",
              ariaLabel: "Follow on Instagram"
            },
            {
              icon: Twitter,
              href: "https://twitter.com/1use",
              ariaLabel: "Follow on Twitter"
            },
            {
              icon: Music,
              href: "https://open.spotify.com/artist/1use",
              ariaLabel: "Listen on Spotify"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}