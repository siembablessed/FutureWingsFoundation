import Header from "@/components/Header";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-foreground mb-8">About Us</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-foreground mb-6">
              Future Wings Foundation is dedicated to increasing educational success for under-resourced students in Zimbabwe by restoring the conditions that make learning possible.
            </p>
            <p className="text-foreground mb-6">
              We believe that every child deserves access to quality education in an environment that affirms their dignity, supports their potential, and unlocks their future. Our mission is to bridge the educational gap and create opportunities for students who need them most.
            </p>
            <p className="text-foreground">
              Through our various programs and initiatives, we work directly with schools and communities to provide resources, support, and sustainable solutions that create lasting educational impact.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;