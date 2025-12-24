"use client"
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Truck, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/contexts/ProductsContext";
import CustomLoader from "@/app/loader/page";
import Link from "next/link";

const Index = () => {
  const [loading, setLoading] = useState(true);
  const products = useProducts();
  const featuredProducts = products.filter((p: any) => p.isFeatured);

  useEffect(() => {
    // Simulate initial data fetching or asset loading
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <CustomLoader />}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen"
      >
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
            style={{ backgroundImage: `url(${'/assets/hero-bg.jpg'})` }}
          />
          <div className="absolute inset-0 gradient-hero" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-md rounded-full px-4 py-2 mb-6"
              >
                <Sparkles className="w-4 h-4 text-warning" />
                <span className="text-sm font-medium text-primary-foreground">Inspiring Future Innovators</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-display text-4xl md:text-5xl lg:text-7xl font-extrabold text-primary-foreground mb-6 leading-tight"
              >
                Build. Learn. <br />
                <span className="text-warning">Create Amazing Things.</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-lg"
              >
                Premium STEM kits, 3D printer rentals, and hands-on programs designed to spark curiosity and build real-world skills.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-4"
              >
                <Link href="/shop">
                  <Button variant="hero" size="xl" className="gap-2 group">
                    Shop Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/programs">
                  <Button
                    variant="outline"
                    size="xl"
                    className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300"
                  >
                    Explore Programs
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="bg-secondary py-8 border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Truck, text: "Free Shipping $50+" },
                { icon: Shield, text: "Quality Guaranteed" },
                { icon: Clock, text: "Same Day Dispatch" },
                { icon: Sparkles, text: "1000+ Happy Learners" },
              ].map((badge, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -5 }}
                  className="flex items-center justify-center gap-3"
                >
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <badge.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-secondary-foreground">{badge.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="font-display text-4xl font-bold text-foreground mb-3">
                  Featured Products
                </h2>
                <div className="h-1.5 w-20 bg-primary rounded-full mb-4" />
                <p className="text-muted-foreground text-lg">Top picks for young innovators</p>
              </div>
              <Link href="/shop" className="hidden md:block">
                <Button variant="outline" className="gap-2 hover:bg-primary hover:text-white transition-colors">
                  View All Products
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product: any, index: number) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">
                STEM Programs
              </h2>
              <p className="text-muted-foreground text-lg">
                Beyond products, we offer hands-on learning experiences to nurture the next generation of innovators.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              <ProgramCard 
                image="/assets/stem-club.jpg"
                tag="WEEKLY SESSIONS"
                title="STEM Clubs"
                desc="Hands-on robotics, coding, and engineering projects in a collaborative environment."
              />
              <ProgramCard 
                image="/assets/academic-support.jpg"
                tag="1-ON-1 TUTORING"
                title="Academic Support"
                desc="Personalized tutoring in math, science, and technology subjects."
              />
            </div>
          </div>
        </section>

        {/* Newsletter - New Google-style minimalist design */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="bg-primary/5 rounded-[3rem] py-16 px-8 text-center max-w-5xl mx-auto border border-primary/10">
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-primary">
                Join the STEM Park Community
              </h2>
              <p className="text-muted-foreground text-xl mb-10 max-w-xl mx-auto">
                Get exclusive deals, new product alerts, and STEM learning resources.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto bg-white p-2 rounded-2xl shadow-xl shadow-primary/5">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-xl focus:outline-none text-foreground"
                />
                <Button variant="cta" size="xl" className="rounded-xl shadow-none">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

// Reusable Helper Component for Programs
const ProgramCard = ({ image, tag, title, desc }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative rounded-3xl overflow-hidden shadow-xl"
  >
    <img
      src={image}
      alt={title}
      className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
    <div className="absolute bottom-0 left-0 right-0 p-8">
      <span className="text-warning font-bold tracking-widest text-xs uppercase mb-3 block">{tag}</span>
      <h3 className="font-display text-3xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300 mb-6 line-clamp-2">{desc}</p>
      <Link href="/programs">
        <Button variant="cta" className="rounded-full px-8">Learn More</Button>
      </Link>
    </div>
  </motion.div>
);

export default Index;