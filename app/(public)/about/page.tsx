import { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Utensils, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Savoria Restaurant, our story, our chefs, and our commitment to culinary excellence.",
};

const stats = [
  { icon: Utensils, value: "200+", label: "Dishes Served" },
  { icon: Users, value: "50K+", label: "Happy Customers" },
  { icon: Award, value: "15+", label: "Awards Won" },
  { icon: Heart, value: "14", label: "Years of Excellence" },
];

const team = [
  {
    name: "Chef Marco Rossi",
    role: "Executive Chef",
    image: "https://images.unsplash.com/photo-1583394293214-28ez9ee8c11?w=400",
    bio: "With over 20 years of experience in Italian cuisine, Chef Marco brings passion and innovation to every dish.",
  },
  {
    name: "Sarah Chen",
    role: "Pastry Chef",
    image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=400",
    bio: "Trained in Paris, Sarah creates desserts that are both visually stunning and incredibly delicious.",
  },
  {
    name: "James Wilson",
    role: "Sous Chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400",
    bio: "James combines traditional techniques with modern flair to create unique flavor combinations.",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600",
  "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=600",
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600",
  "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600",
];

export default function AboutPage() {
  return (
    <div className="py-12">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center mb-16">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=1920"
            alt="Restaurant atmosphere"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Story</h1>
          <p className="text-lg md:text-xl text-gray-200">
            A journey of passion, flavor, and unforgettable experiences
          </p>
        </div>
      </section>

      <div className="container">
        {/* Story Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                The Savoria Journey
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2010 by Chef Marco Rossi, Savoria began as a small family-owned restaurant with a simple mission: to bring authentic, flavorful cuisine to New York City while creating a warm and welcoming atmosphere for our guests.
                </p>
                <p>
                  Over the years, we've grown from a cozy 30-seat establishment to a beloved culinary destination, but our core values remain unchanged. We believe that great food starts with great ingredients, and we work closely with local farmers and artisan producers to source the freshest, highest-quality products for our kitchen.
                </p>
                <p>
                  Today, Savoria stands as a testament to our commitment to culinary excellence. Every dish that leaves our kitchen is crafted with passion, precision, and respect for both tradition and innovation.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800"
                alt="Chef in kitchen"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6">
                <CardContent className="p-0">
                  <stat.icon className="h-10 w-10 mx-auto mb-4 text-primary" />
                  <div className="text-3xl md:text-4xl font-bold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our talented culinary team brings together diverse backgrounds and expertise to create extraordinary dining experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-20 bg-muted/30 -mx-4 px-4 py-16 md:-mx-8 md:px-8 lg:-mx-16 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our Philosophy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-3">Quality First</h3>
                <p className="text-muted-foreground">
                  We never compromise on ingredients. Every component of our dishes is carefully selected for freshness and quality.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Innovation</h3>
                <p className="text-muted-foreground">
                  While respecting culinary traditions, we constantly explore new techniques and flavors to surprise and delight.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Community</h3>
                <p className="text-muted-foreground">
                  We believe in giving back. We support local producers and participate in community initiatives.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Restaurant
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Take a glimpse into the Savoria experience
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((image, index) => (
              <div
                key={index}
                className="relative h-48 md:h-64 rounded-lg overflow-hidden"
              >
                <Image
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
