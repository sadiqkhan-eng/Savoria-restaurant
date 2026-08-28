import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Star,
  Clock,
  MapPin,
  Phone,
  ChefHat,
  Leaf,
  Award,
  Utensils,
  Flame,
  Heart,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getFeaturedMenuItems } from "@/actions/menu";
import { formatPrice } from "@/lib/utils";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CountUp } from "@/components/count-up";
import { Newsletter } from "@/components/newsletter";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Food Blogger",
    rating: 5,
    text: "The best dining experience I've ever had. The food was absolutely divine and the service was impeccable. Every dish was a work of art.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
  },
  {
    name: "Michael Chen",
    role: "Regular Guest",
    rating: 5,
    text: "Savoria has become our go-to restaurant for special occasions. The ambiance and cuisine are unmatched. Truly a gem in the city.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
  },
  {
    name: "Emily Davis",
    role: "Culinary Enthusiast",
    rating: 5,
    text: "From the appetizers to dessert, every dish was a masterpiece. The attention to detail and quality of ingredients really shines through.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
  },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600", alt: "Fresh salad dish" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600", alt: "Wood-fired pizza" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600", alt: "Grilled meat platter" },
  { src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600", alt: "Pancake breakfast" },
  { src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600", alt: "Colorful bowl" },
  { src: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600", alt: "Pasta dish" },
];

const stats = [
  { icon: Award, value: 15, suffix: "+", label: "Years of Excellence" },
  { icon: Utensils, value: 200, suffix: "+", label: "Signature Dishes" },
  { icon: Heart, value: 50, suffix: "K+", label: "Happy Customers" },
  { icon: Star, value: 4, suffix: ".9", label: "Average Rating" },
];

const values = [
  {
    icon: Leaf,
    title: "Fresh & Local",
    description: "We source our ingredients from local farms and markets to ensure peak freshness and support our community.",
  },
  {
    icon: ChefHat,
    title: "Master Chefs",
    description: "Our team of award-winning chefs brings decades of culinary expertise from around the world.",
  },
  {
    icon: Flame,
    title: "Made with Passion",
    description: "Every dish is crafted with love and attention to detail, ensuring a memorable dining experience.",
  },
];

export default async function HomePage() {
  const { menuItems } = await getFeaturedMenuItems();

  return (
    <div className="flex flex-col overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920"
            alt="Restaurant interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow" />

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <div className="inline-block mb-6">
            <Badge variant="secondary" className="bg-white/10 text-white border-white/20 px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4 mr-2" />
              Award-Winning Cuisine
            </Badge>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in tracking-tight">
            Welcome to <span className="gradient-text">Savoria</span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto animate-slide-up leading-relaxed">
            Experience culinary excellence where every dish tells a story.
            We blend traditional recipes with modern techniques to create
            unforgettable dining experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link href="/menu">
              <Button size="lg" className="text-lg px-10 py-6 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all hover:scale-105">
                Explore Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/reservation">
              <Button size="lg" variant="outline" className="text-lg px-10 py-6 bg-white/5 border-white/30 text-white hover:bg-white/10 transition-all hover:scale-105">
                Book a Table
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30 border-y">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 100}>
                <div className="flex flex-col items-center text-center p-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <stat.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">Why Choose Us</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                A Culinary Experience Like No Other
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                We take pride in delivering exceptional quality and service that keeps our guests coming back.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} delay={index * 150}>
                <Card className="text-center p-8 border-0 bg-muted/30 hover:bg-muted/50 transition-colors h-full">
                  <CardContent className="p-0">
                    <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                      <value.icon className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Chef's Special Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="relative h-[450px] lg:h-[550px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1577219491135-ce395078030e?w=800"
                    alt="Chef preparing a signature dish"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-xl hidden md:block">
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-sm opacity-90">Years of Excellence</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <Badge variant="outline" className="mb-4">Chef&apos;s Special</Badge>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  Crafted with Passion, Served with Love
                </h2>
                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                  Our executive chef brings over 20 years of international culinary experience to every dish.
                  Using time-honored techniques and the freshest seasonal ingredients, each plate is a
                  masterpiece that tells a story.
                </p>
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                  From our signature truffle risotto to the perfectly seared wagyu steak, every item on our
                  menu is designed to delight your senses and create lasting memories.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/menu">
                    <Button size="lg" className="px-8">
                      View Our Menu
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/about">
                    <Button size="lg" variant="outline" className="px-8">
                      Our Story
                    </Button>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="py-20">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Our Menu</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Featured Dishes
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Discover our chef&apos;s selection of signature dishes, crafted with the finest ingredients
                and culinary expertise.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems?.slice(0, 6).map((item, index) => (
              <ScrollReveal key={item.id} delay={index * 100}>
                <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-0 bg-card">
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                      <Link href="/menu">
                        <Button size="sm" className="w-full bg-white text-black hover:bg-white/90">
                          Order Now
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{item.name}</h3>
                      <span className="text-primary font-bold text-lg">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-xs">
                        {item.category.name}
                      </Badge>
                      {item.isFeatured && (
                        <Badge className="text-xs">
                          <Star className="h-3 w-3 mr-1 fill-current" />
                          Featured
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="text-center mt-12">
              <Link href="/menu">
                <Button size="lg" variant="outline" className="px-10">
                  View Full Menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Gallery</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                A Feast for the Eyes
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Visual glimpses of our culinary creations and dining atmosphere.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, index) => (
              <ScrollReveal key={img.alt} delay={index * 80}>
                <div className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer img-zoom">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg">
                      {img.alt}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800"
                    alt="Chef preparing food"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-primary/30 rounded-2xl hidden lg:block" />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <Badge variant="outline" className="mb-4">About Us</Badge>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  Our Culinary Story
                </h2>
                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                  Founded in 2010, Savoria has been a cornerstone of culinary excellence in New York City.
                  Our passionate team of chefs brings together flavors from around the world, creating
                  dishes that are both innovative and deeply satisfying.
                </p>
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                  We source only the freshest, locally-grown ingredients and work closely with farmers
                  and artisan producers to ensure the highest quality in every dish we serve.
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Leaf className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">100% Organic</div>
                      <div className="text-sm text-muted-foreground">Fresh ingredients</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Award className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Michelin Rated</div>
                      <div className="text-sm text-muted-foreground">Since 2018</div>
                    </div>
                  </div>
                </div>

                <Link href="/about">
                  <Button size="lg" className="px-8">
                    Learn More About Us
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">Testimonials</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                What Our Guests Say
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Don&apos;t just take our word for it. Here&apos;s what our valued guests have to say
                about their Savoria experience.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={testimonial.name} delay={index * 150}>
                <Card className="p-8 h-full border-0 bg-card hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-8 italic text-lg leading-relaxed">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-bold block">{testimonial.name}</span>
                        <span className="text-sm text-muted-foreground">{testimonial.role}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="py-20">
        <div className="container">
          <ScrollReveal>
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4">Visit Us</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Find Us Here
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0}>
              <Card className="text-center p-8 border-0 bg-muted/30 hover:bg-muted/50 transition-colors h-full">
                <CardContent className="p-0">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Clock className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Opening Hours</h3>
                  <div className="space-y-2 text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Mon - Thu</span>
                      <span>11AM - 10PM</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span>Fri - Sat</span>
                      <span>11AM - 11PM</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>12PM - 9PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <Card className="text-center p-8 border-0 bg-muted/30 hover:bg-muted/50 transition-colors h-full">
                <CardContent className="p-0">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Location</h3>
                  <div className="space-y-1 text-muted-foreground">
                    <p>123 Gourmet Street</p>
                    <p>Culinary District</p>
                    <p>New York, NY 10001</p>
                  </div>
                  <Link
                    href="https://maps.google.com"
                    target="_blank"
                    className="inline-block mt-4 text-primary hover:underline text-sm"
                  >
                    Get Directions
                  </Link>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <Card className="text-center p-8 border-0 bg-muted/30 hover:bg-muted/50 transition-colors h-full">
                <CardContent className="p-0">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Phone className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">Contact</h3>
                  <div className="space-y-2 text-muted-foreground">
                    <a href="tel:+15551234567" className="block hover:text-primary transition-colors">
                      +1 (555) 123-4567
                    </a>
                    <a href="mailto:hello@savoria.com" className="block hover:text-primary transition-colors">
                      hello@savoria.com
                    </a>
                  </div>
                  <Link href="/contact" className="inline-block mt-4 text-primary hover:underline text-sm">
                    Send a Message
                  </Link>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <Newsletter />

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920"
            alt="Fine dining"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/90" />
        </div>

        <div className="relative z-10 container text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-primary-foreground">
              Ready for an Unforgettable Experience?
            </h2>
            <p className="text-xl mb-10 text-primary-foreground/90 max-w-2xl mx-auto">
              Book your table now and let us take you on a culinary journey you&apos;ll never forget.
              Perfect for date nights, celebrations, or simply a great meal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/reservation">
                <Button size="lg" variant="secondary" className="text-lg px-10 py-6 shadow-xl hover:scale-105 transition-transform">
                  Make a Reservation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="text-lg px-10 py-6 border-white/30 text-white hover:bg-white/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
