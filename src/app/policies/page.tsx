import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function PoliciesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-headline text-4xl font-bold tracking-tight mb-8 text-center">Company Policies</h1>
          <div className="space-y-8 text-muted-foreground">
            <section>
              <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground">1. Terms of Service</h2>
              <p>By using our services, you agree to these terms. Please read them carefully. Our services are diverse, so sometimes additional terms or product requirements may apply. Additional terms will be available with the relevant services, and those additional terms become part of your agreement with us if you use those services.</p>
            </section>
            <section>
              <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground">2. Refund Policy</h2>
              <p>We offer a 30-day money-back guarantee for our SaaS products. If you are not satisfied with the service, you can request a full refund within 30 days of your purchase. For custom development projects, refunds are handled on a case-by-case basis as outlined in your project agreement.</p>
            </section>
            <section>
              <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground">3. Data Usage</h2>
              <p>We use your data to provide, maintain, and improve our services. This includes using the data to develop new features, provide personalized content, and protect our users. We do not share your personal information with companies, organizations, or individuals outside of OrbiQ Solutions except in specific circumstances outlined in our Privacy Policy.</p>
            </section>
            <section>
              <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground">4. Customer Support</h2>
              <p>Our support team is available to help you with any issues or questions you may have. We offer tiered support based on your service plan, including email, chat, and phone support. Our goal is to resolve your issues as quickly and efficiently as possible.</p>
            </section>
            <section>
                <h3 className="font-headline text-xl font-semibold mb-3 text-foreground/80">Policies for "ConnectSphere AI"</h3>
                <p>ConnectSphere AI usage is subject to fair use limits to ensure service quality for all users. Data generated within the platform remains your property. We implement industry-standard security measures to protect your data but are not liable for breaches resulting from user negligence.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}