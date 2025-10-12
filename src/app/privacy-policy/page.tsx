import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="font-headline text-4xl font-bold tracking-tight mb-8 text-center">Privacy Policy</h1>
          <div className="space-y-8 text-muted-foreground">
            <section>
              <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground">1. Data Collection</h2>
              <p>We collect information to provide better services to all our users. We collect information in the following ways: information you give us (e.g., when you sign up for an account) and information we get from your use of our services (e.g., device information, log information).</p>
            </section>
            <section>
              <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground">2. Cookies and Similar Technologies</h2>
              <p>We use cookies and similar technologies to provide and support our services. You can configure your browser to block all cookies, including cookies associated with our services, or to indicate when a cookie is being set by us. However, it’s important to remember that many of our services may not function properly if your cookies are disabled.</p>
            </section>
            <section>
              <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground">3. Third-Party Services</h2>
              <p>Our services may contain links to third-party websites or services that are not owned or controlled by OrbiQ Solutions. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.</p>
            </section>
            <section>
              <h2 className="font-headline text-2xl font-semibold mb-4 text-foreground">4. User Rights</h2>
              <p>You have the right to access, correct, or delete your personal information. You can also object to the processing of your personal data. You can exercise these rights by contacting us. We will respond to your request within a reasonable timeframe.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}