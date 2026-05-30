export interface BusinessInfo { name: string; tagline: string; phone: string; email: string; address: string; mapUrl: string; }
export interface HeroSection { headline: string; subheadline: string; ctaText: string; ctaSecondaryText: string; image: string; }
export interface AboutSection { badge: string; title: string; body: string; stats: Array<{ value: string; label: string }>; image: string; }
export interface Service { name: string; description: string; icon: string; image: string; }
export interface Testimonial { name: string; text: string; role: string; rating: number; }
export interface ContactSection { title: string; subtitle: string; }
export interface FooterSection { tagline: string; links: Array<{ label: string; href: string }>; }
export interface Theme { primary: string; primaryDark: string; secondary: string; accent: string; background: string; surface: string; textPrimary: string; textSecondary: string; headingFont: string; bodyFont: string; }
export interface SiteContent { business: BusinessInfo; hero: HeroSection; about: AboutSection; services: Service[]; testimonials: Testimonial[]; contact: ContactSection; footer: FooterSection; theme: Theme; }

export const content: SiteContent = {
  business: {
    name: "500Kcal.fit",
    tagline: "Professional Food Delivery Services",
    phone: "+91 98765 43210",
    email: "hello@business.com",
    address: "Pune, India",
    mapUrl: "https://maps.google.com/?q=Pune,India",
  },
  hero: {
    headline: "Healthy, Calorie-Counted Meals Delivered Fresh to Your Door",
    subheadline: "Discover nutritionally balanced dishes across Pune. Order through our app or trusted delivery partners.",
    ctaText: "Order Now",
    ctaSecondaryText: "View Menu",
    image: "/images/hero.jpg",
  },
  about: {
    badge: "About 500Kcal.fit",
    title: "Premium Calorie-Counted Food Delivery for Health-Conscious Pune",
    body: "At 500Kcal.fit, we specialize in delivering meticulously calorie-counted meals featuring diverse menu items including pizzas, burgers, sandwiches, and more. Our platform operates seamlessly across iOS, Android, and web, with convenient integration on Zomato and Swiggy for wider reach. We're committed to making nutritious eating convenient and accessible across Pune.",
    stats: [
      { value: "15,000+", label: "Daily Orders" },
      { value: "500+", label: "Menu Items" },
      { value: "4.8/5", label: "Average Rating" },
      { value: "45min", label: "Avg Delivery Time" },
    ],
    image: "/images/about.jpg",
  },
  services: [
    {
      name: "Calorie-Counted Meals",
      description: "Perfectly portioned dishes with precise calorie counts for every dietary goal and preference.",
      icon: "🎯",
      image: "/images/service-1.jpg",
    },
    {
      name: "Multi-Cuisine Menu",
      description: "Diverse selection including pizzas, burgers, sandwiches, and authentic cuisines tailored to your taste.",
      icon: "🍽️",
      image: "/images/service-2.jpg",
    },
    {
      name: "iOS & Android App",
      description: "Seamless ordering experience through our dedicated mobile application with real-time tracking.",
      icon: "📱",
      image: "/images/service-3.jpg",
    },
    {
      name: "Fast Delivery",
      description: "Quick and reliable delivery across Pune with temperature-controlled packaging to maintain freshness.",
      icon: "⚡",
      image: "/images/service-4.jpg",
    },
    {
      name: "Partner Platform Integration",
      description: "Easy access through Zomato and Swiggy for customers who prefer their trusted delivery apps.",
      icon: "🔗",
      image: "/images/service-5.jpg",
    },
    {
      name: "Nutritional Transparency",
      description: "Complete nutritional information and calorie breakdown for every meal to support your fitness goals.",
      icon: "📊",
      image: "/images/service-6.jpg",
    },
  ],
  testimonials: [
    { name: "Rajesh Kumar", text: "Finally found a food delivery service that takes calories seriously. The meals are delicious and perfectly tracked. Highly recommend for anyone on a fitness journey!", role: "Fitness Enthusiast", rating: 5 },
    { name: "Priya Sharma", text: "The app is incredibly user-friendly and the calorie counts are accurate. Saved me so much time planning my meals. Best decision for my diet!", role: "Health Coach", rating: 5 },
    { name: "Amit Patel", text: "Exceptional service and the variety of healthy meals is impressive. Delivery is always on time and the packaging keeps everything fresh. 500Kcal.fit is my go-to!", role: "Corporate Professional", rating: 5 },
  ],
  contact: {
    title: "Ready to Start Your Healthy Eating Journey?",
    subtitle: "Connect with us today. Download our app or order through Zomato and Swiggy to experience the difference.",
  },
  footer: {
    tagline: "Nutrition-focused food delivery for Pune's health-conscious community.",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
  },
  theme: {
    primary: "#2563eb",
    primaryDark: "#1d4ed8",
    secondary: "#f0f9ff",
    accent: "#0ea5e9",
    background: "#ffffff",
    surface: "#f1f5f9",
    textPrimary: "#0f172a",
    textSecondary: "#64748b",
    headingFont: "Space Grotesk",
    bodyFont: "Inter",
  },
};