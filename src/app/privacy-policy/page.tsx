'use client';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { motion } from 'framer-motion';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background relative overflow-hidden">
      {/* Background blobs for fabulous effect */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

      <Header />
      <main className="flex-1 pt-32 pb-20 relative z-10 w-full max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto">
            Your privacy is important to us. Here is how we handle your data.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-12 text-muted-foreground"
        >
          <section className="backdrop-blur-sm bg-card/30 p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground flex items-center">
              <span className="bg-primary/10 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3">1</span>
              Introduction
            </h2>
            <p className="leading-relaxed">
              At OrbiQ Solutions, we are committed to protecting the privacy and security of our clients and site visitors. This Privacy Policy outlines the types of personal information we collect, how we use it, and the steps we take to safeguard your data. As a software solutions agency specializing in mobile apps, web development, and UI/UX design, maintaining your trust is paramount.
            </p>
          </section>

          <section className="backdrop-blur-sm bg-card/30 p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground flex items-center">
              <span className="bg-primary/10 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3">2</span>
              Information We Collect
            </h2>
            <p className="leading-relaxed mb-4">
              We may collect the following types of information:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Personal Information:</strong> Name, email address, phone number, and company details when you contact us or request a quote.</li>
              <li><strong>Project Details:</strong> Information related to your software requirements, including design preferences, functional specifications, and business goals.</li>
              <li><strong>Usage Data:</strong> Information on how you interact with our website, such as IP address, browser type, and pages visited, to help us improve our services.</li>
            </ul>
          </section>

          <section className="backdrop-blur-sm bg-card/30 p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground flex items-center">
              <span className="bg-primary/10 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3">3</span>
              How We Use Your Information
            </h2>
            <p className="leading-relaxed">
              We use information to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Provide, operate, and maintain our software services.</li>
              <li>Communicate with you regarding project updates, proposals, and support.</li>
              <li>Improve, personalize, and expand our website and service offerings.</li>
              <li>Detect and prevent fraud and ensure security.</li>
            </ul>
          </section>

          <section className="backdrop-blur-sm bg-card/30 p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground flex items-center">
              <span className="bg-primary/10 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3">4</span>
              Data Protection & Security
            </h2>
            <p className="leading-relaxed">
              We implement industry-standard security measures to protect your personal data and project integrity. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="backdrop-blur-sm bg-card/30 p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground flex items-center">
              <span className="bg-primary/10 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3">5</span>
              Contact Us
            </h2>
            <p className="leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us via our contact form or email us directly.
            </p>
          </section>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}