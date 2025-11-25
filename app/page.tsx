"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Shield,
  Lock,
  TrendingUp,
  Zap,
  Users,
  Globe,
  Check,
  Star,
  ArrowRight,
  Coins,
  Wallet,
  LineChart,
} from "lucide-react";

export default function CryptoLandingPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              CryptoVault
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-gray-600 hover:text-gray-900 transition"
            >
              Features
            </a>
            <a
              href="#security"
              className="text-gray-600 hover:text-gray-900 transition"
            >
              Security
            </a>
            <a
              href="#pricing"
              className="text-gray-600 hover:text-gray-900 transition"
            >
              Pricing
            </a>
            <Button variant="outline" className="mr-2">
              Sign In
            </Button>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl font-bold leading-tight mb-6">
                The Future of
                <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  Digital Finance
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Secure, transparent, and innovative cryptocurrency trading
                platform. Experience the next generation of digital assets with
                institutional-grade security.
              </p>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 text-lg px-8"
                >
                  Start Trading <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8">
                  Learn More
                </Button>
              </div>
              <div className="mt-12 flex gap-8">
                <div>
                  <div className="text-3xl font-bold text-gray-900">$2.5B+</div>
                  <div className="text-gray-600">Trading Volume</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">500K+</div>
                  <div className="text-gray-600">Active Users</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">99.9%</div>
                  <div className="text-gray-600">Uptime</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-pink-400/20 to-blue-400/20"></div>
                <img
                  src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80"
                  alt="Crypto Sphere"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full blur-3xl opacity-50"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3D Crypto Icons Row */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="flex justify-around items-center flex-wrap gap-8"
          >
            {[
              {
                icon: Coins,
                label: "Bitcoin",
                color: "from-orange-400 to-yellow-400",
              },
              {
                icon: Wallet,
                label: "Ethereum",
                color: "from-blue-400 to-purple-400",
              },
              {
                icon: LineChart,
                label: "Trading",
                color: "from-green-400 to-emerald-400",
              },
              {
                icon: Shield,
                label: "Secure",
                color: "from-purple-400 to-pink-400",
              },
              {
                icon: Zap,
                label: "Fast",
                color: "from-yellow-400 to-orange-400",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="flex flex-col items-center gap-3"
              >
                <div
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform`}
                >
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">Why Choose CryptoVault</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of security, speed, and simplicity in
              cryptocurrency trading
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Shield,
                title: "Bank-Grade Security",
                description:
                  "Multi-layer security protocols with cold storage and 2FA authentication to keep your assets safe.",
                gradient: "from-purple-400 to-blue-400",
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description:
                  "Execute trades in milliseconds with our optimized matching engine and global infrastructure.",
                gradient: "from-blue-400 to-cyan-400",
              },
              {
                icon: TrendingUp,
                title: "Advanced Trading",
                description:
                  "Professional-grade tools including charts, indicators, and automated trading strategies.",
                gradient: "from-cyan-400 to-green-400",
              },
              {
                icon: Users,
                title: "24/7 Support",
                description:
                  "Expert customer support team available around the clock to assist with your needs.",
                gradient: "from-green-400 to-emerald-400",
              },
              {
                icon: Globe,
                title: "Global Access",
                description:
                  "Trade from anywhere in the world with support for 100+ countries and 50+ currencies.",
                gradient: "from-pink-400 to-purple-400",
              },
              {
                icon: Lock,
                title: "Regulatory Compliant",
                description:
                  "Fully licensed and compliant with international regulations for your peace of mind.",
                gradient: "from-orange-400 to-red-400",
              },
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="h-full hover:shadow-xl transition-shadow border-0 shadow-md bg-white">
                  <CardHeader>
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}
                    >
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-2xl mb-2">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Security & Transparency */}
      <section
        id="security"
        className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-5xl font-bold mb-6">
                Security & Transparency
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Your assets are protected by institutional-grade security
                measures and complete transparency in all operations.
              </p>

              <Accordion type="single" collapsible className="space-y-4">
                <AccordionItem
                  value="item-1"
                  className="bg-white rounded-xl px-6 border-0 shadow-md"
                >
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    Multi-Signature Wallets
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed">
                    All transactions require multiple approvals, ensuring no
                    single point of failure and maximum protection against
                    unauthorized access.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem
                  value="item-2"
                  className="bg-white rounded-xl px-6 border-0 shadow-md"
                >
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    Cold Storage
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed">
                    95% of assets stored offline in geographically distributed,
                    climate-controlled vaults with military-grade security.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem
                  value="item-3"
                  className="bg-white rounded-xl px-6 border-0 shadow-md"
                >
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    Real-Time Auditing
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed">
                    Continuous monitoring and regular third-party audits ensure
                    complete transparency and regulatory compliance.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-8 border-0 shadow-2xl bg-white">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-2xl">Security Features</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                  {[
                    "2FA Authentication",
                    "Biometric Login",
                    "Withdrawal Whitelist",
                    "Email Notifications",
                    "IP Whitelisting",
                    "Anti-Phishing Code",
                    "Session Management",
                    "Device Authorization",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the plan that fits your trading needs. No hidden fees, no
              surprises.
            </p>
          </motion.div>

          <Tabs defaultValue="monthly" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
              <TabsTrigger value="monthly" className="text-lg">
                Monthly
              </TabsTrigger>
              <TabsTrigger value="annual" className="text-lg">
                Annual (Save 20%)
              </TabsTrigger>
            </TabsList>

            <TabsContent value="monthly">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid md:grid-cols-3 gap-8"
              >
                {[
                  {
                    name: "Starter",
                    price: "0",
                    description: "Perfect for beginners",
                    features: [
                      "0.5% Trading Fee",
                      "Basic Charts",
                      "Email Support",
                      "Mobile App Access",
                      "10 Withdrawals/Month",
                    ],
                    gradient: "from-gray-400 to-gray-500",
                  },
                  {
                    name: "Pro",
                    price: "29",
                    description: "For active traders",
                    features: [
                      "0.2% Trading Fee",
                      "Advanced Charts",
                      "Priority Support",
                      "API Access",
                      "Unlimited Withdrawals",
                      "Trading Signals",
                    ],
                    gradient: "from-purple-600 to-blue-600",
                    popular: true,
                  },
                  {
                    name: "Enterprise",
                    price: "99",
                    description: "For institutions",
                    features: [
                      "0.1% Trading Fee",
                      "Custom Solutions",
                      "Dedicated Manager",
                      "White Label Option",
                      "Unlimited Everything",
                      "Custom Integrations",
                    ],
                    gradient: "from-pink-600 to-purple-600",
                  },
                ].map((plan, i) => (
                  <motion.div key={i} variants={fadeIn}>
                    <Card
                      className={`h-full relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-shadow ${
                        plan.popular ? "ring-2 ring-purple-600" : ""
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 text-sm font-semibold">
                          Most Popular
                        </div>
                      )}
                      <CardHeader className="text-center pt-10">
                        <div
                          className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4`}
                        >
                          <Coins className="w-8 h-8 text-white" />
                        </div>
                        <CardTitle className="text-2xl mb-2">
                          {plan.name}
                        </CardTitle>
                        <CardDescription className="text-base">
                          {plan.description}
                        </CardDescription>
                        <div className="mt-6">
                          <span className="text-5xl font-bold">
                            ${plan.price}
                          </span>
                          <span className="text-gray-500">/month</span>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4 pb-8">
                        {plan.features.map((feature, j) => (
                          <div key={j} className="flex items-center gap-3">
                            <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                        <Button
                          className={`w-full mt-6 ${
                            plan.popular
                              ? "bg-gradient-to-r from-purple-600 to-blue-600"
                              : ""
                          }`}
                          size="lg"
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>

            <TabsContent value="annual">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid md:grid-cols-3 gap-8"
              >
                {[
                  {
                    name: "Starter",
                    price: "0",
                    features: [
                      "0.5% Trading Fee",
                      "Basic Charts",
                      "Email Support",
                      "Mobile App Access",
                      "10 Withdrawals/Month",
                    ],
                    gradient: "from-gray-400 to-gray-500",
                  },
                  {
                    name: "Pro",
                    price: "279",
                    originalPrice: "348",
                    features: [
                      "0.2% Trading Fee",
                      "Advanced Charts",
                      "Priority Support",
                      "API Access",
                      "Unlimited Withdrawals",
                      "Trading Signals",
                    ],
                    gradient: "from-purple-600 to-blue-600",
                    popular: true,
                  },
                  {
                    name: "Enterprise",
                    price: "949",
                    originalPrice: "1188",
                    features: [
                      "0.1% Trading Fee",
                      "Custom Solutions",
                      "Dedicated Manager",
                      "White Label Option",
                      "Unlimited Everything",
                      "Custom Integrations",
                    ],
                    gradient: "from-pink-600 to-purple-600",
                  },
                ].map((plan, i) => (
                  <motion.div key={i} variants={fadeIn}>
                    <Card
                      className={`h-full relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-shadow ${
                        plan.popular ? "ring-2 ring-purple-600" : ""
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 text-sm font-semibold">
                          Most Popular
                        </div>
                      )}
                      <CardHeader className="text-center pt-10">
                        <div
                          className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4`}
                        >
                          <Coins className="w-8 h-8 text-white" />
                        </div>
                        <CardTitle className="text-2xl mb-2">
                          {plan.name}
                        </CardTitle>
                        <div className="mt-6">
                          <span className="text-5xl font-bold">
                            ${plan.price}
                          </span>
                          <span className="text-gray-500">/year</span>
                          {plan.originalPrice && (
                            <div className="text-sm text-gray-500 line-through mt-1">
                              ${plan.originalPrice}/year
                            </div>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4 pb-8">
                        {plan.features.map((feature, j) => (
                          <div key={j} className="flex items-center gap-3">
                            <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                        <Button
                          className={`w-full mt-6 ${
                            plan.popular
                              ? "bg-gradient-to-r from-purple-600 to-blue-600"
                              : ""
                          }`}
                          size="lg"
                        >
                          Get Started
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">
              Trusted by Traders Worldwide
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See what our community has to say about their experience with
              CryptoVault
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                name: "Sarah Chen",
                role: "Day Trader",
                avatar: "SC",
                image: "https://i.pravatar.cc/150?img=5",
                content:
                  "CryptoVault has completely transformed my trading experience. The speed and reliability are unmatched, and the security features give me complete peace of mind.",
                rating: 5,
              },
              {
                name: "Michael Torres",
                role: "Portfolio Manager",
                avatar: "MT",
                image: "https://i.pravatar.cc/150?img=12",
                content:
                  "As someone managing multiple portfolios, I need a platform I can trust. CryptoVault delivers on every front with institutional-grade tools and exceptional support.",
                rating: 5,
              },
              {
                name: "Emma Williams",
                role: "Crypto Investor",
                avatar: "EW",
                image: "https://i.pravatar.cc/150?img=9",
                content:
                  "I've tried many platforms, but CryptoVault stands out with its intuitive interface and advanced features. It's perfect for both beginners and experienced traders.",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div key={i} variants={fadeIn}>
                <Card className="h-full border-0 shadow-lg bg-white">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar className="w-14 h-14">
                        <AvatarImage
                          src={testimonial.image}
                          alt={testimonial.name}
                        />
                        <AvatarFallback className="bg-gradient-to-br from-purple-400 to-blue-400 text-white text-lg">
                          {testimonial.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">
                          {testimonial.name}
                        </CardTitle>
                        <CardDescription>{testimonial.role}</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, j) => (
                        <Star
                          key={j}
                          className="w-5 h-5 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {testimonial.content}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-24 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-5xl font-bold mb-6">Ready to Start Trading?</h2>
            <p className="text-xl mb-10 opacity-90 leading-relaxed">
              Join 500,000+ traders who trust CryptoVault for their
              cryptocurrency investments. Open your account today and get $50 in
              trading credits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="text-lg px-10 bg-white text-purple-600 hover:bg-gray-100"
              >
                Create Free Account
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 border-2 border-white text-white hover:bg-white/10"
              >
                Schedule Demo
              </Button>
            </div>
            <p className="mt-8 text-sm opacity-75">
              No credit card required • Free forever • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center">
                  <Coins className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">
                  CryptoVault
                </span>
              </div>
              <p className="text-sm leading-relaxed">
                The most trusted cryptocurrency trading platform for investors
                worldwide.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Spot Trading
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Margin Trading
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Staking
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Earn
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Press Kit
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    API Docs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Status
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2025 CryptoVault. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-white transition">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
