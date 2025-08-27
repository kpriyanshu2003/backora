import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Code2,
  Shield,
  Search,
  Upload,
  Star,
  Terminal,
  Database,
  Server,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Terminal className="h-8 w-8 text-accent" />
            <span className="text-2xl font-bold font-mono text-foreground">
              Backora
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="#features"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </Link>
            <Link
              href="#snippets"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Snippets
            </Link>
            <Link
              href="/dashboard"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Dashboard
            </Link>
          </nav>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-6">
            <Badge variant="secondary" className="mb-4 text-sm font-mono">
              <Server className="h-3 w-3 mr-1" />
              Backend Developer Platform
            </Badge>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Server-side code, <span className="text-accent">sorted.</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            A secure hub for clean, organized server-side code snippets. Store,
            share, and discover backend solutions with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8"
            >
              <Code2 className="mr-2 h-5 w-5" />
              Explore Code
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-transparent"
            >
              <Upload className="mr-2 h-5 w-5" />
              Upload Snippet
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Code Preview Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Card className="bg-card border-border overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                    <div className="w-3 h-3 rounded-full bg-chart-5"></div>
                    <div className="w-3 h-3 rounded-full bg-accent"></div>
                  </div>
                  <span className="text-sm font-mono text-muted-foreground">
                    auth-middleware.js
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    Node.js
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Express
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <pre className="p-6 text-sm font-mono overflow-x-auto">
                <code className="text-foreground">
                  {`const jwt = require('jsonwebtoken');
const { promisify } = require('util');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ 
        error: 'Access denied. No token provided.' 
      });
    }

    const decoded = await promisify(jwt.verify)(
      token, 
      process.env.JWT_SECRET
    );
    
    req.user = decoded;
    next();
  } catch (error) {
    res.status(400).json({ error: 'Invalid token.' });
  }
};

module.exports = authMiddleware;`}
                </code>
              </pre>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Built for Backend Developers
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to organize, secure, and share your
              server-side code snippets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <Shield className="h-12 w-12 text-accent mb-4" />
                <CardTitle className="text-xl">Security First</CardTitle>
                <CardDescription>
                  Built-in security scoring and vulnerability detection for all
                  your code snippets.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <Search className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">Smart Search</CardTitle>
                <CardDescription>
                  Find exactly what you need with intelligent search across
                  languages and frameworks.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <Database className="h-12 w-12 text-secondary mb-4" />
                <CardTitle className="text-xl">Organized Library</CardTitle>
                <CardDescription>
                  Keep your code snippets organized with tags, categories, and
                  custom collections.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Language Tags Section */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="container mx-auto max-w-4xl text-center">
          <h3 className="text-2xl font-bold mb-8">
            Supports All Backend Languages
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Node.js",
              "Python",
              "Go",
              "Java",
              "PHP",
              "Ruby",
              "C#",
              "Rust",
              "Kotlin",
              "TypeScript",
            ].map((lang) => (
              <Badge
                key={lang}
                variant="outline"
                className="text-sm py-2 px-4 font-mono"
              >
                {lang}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to organize your code?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of developers who trust Backora with their
            server-side snippets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8"
            >
              <Star className="mr-2 h-5 w-5" />
              Start Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-transparent"
            >
              View Dashboard
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Terminal className="h-6 w-6 text-accent" />
              <span className="text-xl font-bold font-mono">Backora</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <Link
                href="/privacy"
                className="hover:text-foreground transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="hover:text-foreground transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/docs"
                className="hover:text-foreground transition-colors"
              >
                Docs
              </Link>
              <Link
                href="/support"
                className="hover:text-foreground transition-colors"
              >
                Support
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
