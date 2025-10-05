import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Scan, FileCheck, Lock } from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.png";

const Index = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token); // true if token exists
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/"); // redirect to landing page
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">ScholarGuard</h1>
          </div>
          <div className="flex gap-3">
            {!isLoggedIn ? (
              <>
                <Link to="/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button>Create Account</Button>
                </Link>
              </>
            ) : (
              <Button variant="destructive" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white animate-fade-in">
              <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Free-to-use AI + Plagiarism Detector for Professors
              </h2>
              <p className="text-lg lg:text-xl mb-8 text-white/90">
                Detect plagiarism & AI-written assignments, generate tamper-proof reports, and protect student data.
              </p>
              <div className="flex flex-wrap gap-4">
                {!isLoggedIn && (
                  <>
                    <Link to="/login">
                      <Button size="lg" variant="secondary" className="text-lg px-8">
                        Get Started
                      </Button>
                    </Link>
                    <Link to="/signup">
                      <Button
                        size="lg"
                        variant="outline"
                        className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white/20"
                      >
                        Create Account
                      </Button>
                    </Link>
                  </>
                )}
                {isLoggedIn && (
                  <Link to="/dashboard">
                    <Button size="lg" variant="secondary" className="text-lg px-8">
                      Go to Dashboard
                    </Button>
                  </Link>
                )}
              </div>
            </div>
            <div className="relative animate-fade-in">
              <img
                src={heroIllustration}
                alt="ScholarGuard AI Detection Illustration"
                className="w-full h-auto animate-float rounded-2xl shadow-glow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl lg:text-4xl font-bold text-center mb-16 text-foreground">
            Comprehensive Academic Integrity Protection
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Scan className="h-7 w-7 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-card-foreground">AI Detection</h4>
              <p className="text-muted-foreground">
                Advanced AI algorithms detect GPT-generated content with industry-leading accuracy.
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="bg-secondary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="h-7 w-7 text-secondary" />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-card-foreground">Plagiarism Checker</h4>
              <p className="text-muted-foreground">
                Compare submissions against billions of sources to identify copied content instantly.
              </p>
            </div>
            <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
              <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Lock className="h-7 w-7 text-accent" />
              </div>
              <h4 className="text-xl font-semibold mb-3 text-card-foreground">Tamper-Proof Reports</h4>
              <p className="text-muted-foreground">
                Generate secure, verifiable reports that protect student privacy and institutional integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 ScholarGuard. Protecting academic integrity with AI.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
