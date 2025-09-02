import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImpactSection from "@/components/ImpactSection";

const Impact = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-8">Our Impact</h1>
          <p className="text-lg text-foreground mb-12">
            See how we're making a difference in the lives of students across Zimbabwe.
          </p>
        </div>
        <ImpactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Impact;