import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <title>Page Not Found | SmartLink</title>
      <section className="section-padding bg-background min-h-[60vh] flex items-center">
        <div className="container-wide text-center">
          <div className="text-8xl font-bold text-primary/20 mb-4">404</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Page Not Found</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/">
              <Button variant="accent" size="lg" className="gap-2">
                <Home className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
            <Link to="/products">
              <Button variant="outline" size="lg" className="gap-2">
                <ArrowLeft className="w-4 h-4" /> View Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
