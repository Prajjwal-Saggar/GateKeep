'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Users, Key, Lock, CheckCircle, ArrowRight, Layers, Database, Zap } from 'lucide-react';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-semibold">
            <Shield className="w-6 h-6 text-indigo-400" />
            <span>GateKeep</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#product" className="text-zinc-400 hover:text-zinc-100 transition-colors">
              Product
            </Link>
            <Link href="#security" className="text-zinc-400 hover:text-zinc-100 transition-colors">
              Security
            </Link>
            <Link href="#pricing" className="text-zinc-400 hover:text-zinc-100 transition-colors">
              Pricing
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md transition-colors"
            >
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Scalable access control for
            <span className="text-indigo-400"> modern teams</span>
          </h1>
          <p className="text-xl text-zinc-400 mb-10 leading-relaxed max-w-2xl mx-auto">
            Manage authentication, role-based authorization, and secure access to shared resources across your organization. Built for engineering teams that need reliable permission management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              Get started
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#"
              className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 rounded-md font-medium transition-colors"
            >
              View documentation
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What GateKeep solves
            </h2>
            <p className="text-zinc-400 text-lg">
              Clear answers to complex permission challenges
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-colors">
              <div className="w-12 h-12 bg-indigo-950 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Who can access what</h3>
              <p className="text-zinc-400">
                Define granular permissions for every user and resource in your system.
              </p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-colors">
              <div className="w-12 h-12 bg-indigo-950 rounded-lg flex items-center justify-center mb-4">
                <Key className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Role-based permissions</h3>
              <p className="text-zinc-400">
                Create custom roles with specific capabilities. Scale from simple to complex.
              </p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-colors">
              <div className="w-12 h-12 bg-indigo-950 rounded-lg flex items-center justify-center mb-4">
                <Layers className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Organization scoping</h3>
              <p className="text-zinc-400">
                Multi-tenant architecture that isolates data and permissions per organization.
              </p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-colors">
              <div className="w-12 h-12 bg-indigo-950 rounded-lg flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Resource control</h3>
              <p className="text-zinc-400">
                Secure access to APIs, files, databases, and any shared resource.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 border-t border-zinc-800">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How it works
            </h2>
            <p className="text-zinc-400 text-lg">
              Get started in minutes with a straightforward setup
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-950 border border-indigo-800 rounded-lg flex items-center justify-center text-indigo-400 font-semibold">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Create your organization</h3>
                <p className="text-zinc-400">
                  Set up your workspace with a unique namespace. All permissions and resources are scoped to your organization.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-950 border border-indigo-800 rounded-lg flex items-center justify-center text-indigo-400 font-semibold">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Invite team members</h3>
                <p className="text-zinc-400">
                  Add users via email invitation or SSO integration. Authentication is handled securely out of the box.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-950 border border-indigo-800 rounded-lg flex items-center justify-center text-indigo-400 font-semibold">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Define roles and permissions</h3>
                <p className="text-zinc-400">
                  Create custom roles with specific capabilities. Use predefined roles or build your own permission model.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-950 border border-indigo-800 rounded-lg flex items-center justify-center text-indigo-400 font-semibold">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Control access to resources</h3>
                <p className="text-zinc-400">
                  Enforce authorization at every access point. Use our SDKs or REST API to integrate with your application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="security" className="py-20 px-6 border-t border-zinc-800 bg-zinc-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Security & Architecture
            </h2>
            <p className="text-zinc-400 text-lg">
              Built with security as the foundation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-800 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">JWT-based authentication</h3>
              <p className="text-zinc-400 text-sm">
                Stateless, secure token-based auth with configurable expiration and refresh mechanisms.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-800 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Database className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Backend-enforced authorization</h3>
              <p className="text-zinc-400 text-sm">
                All permissions are validated server-side. Never trust client-side checks alone.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-800 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Multi-tenant design</h3>
              <p className="text-zinc-400 text-sm">
                Complete data isolation between organizations. Each tenant operates independently.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-zinc-900 border border-zinc-800 rounded-lg p-8">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-indigo-400" />
              Additional security features
            </h3>
            <ul className="space-y-2 text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-1">•</span>
                <span>Encrypted data at rest and in transit</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-1">•</span>
                <span>Audit logs for all permission changes and access attempts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-1">•</span>
                <span>Rate limiting and DDoS protection</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-400 mt-1">•</span>
                <span>SOC 2 Type II compliant infrastructure</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 border-t border-zinc-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to secure your application?
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            Join engineering teams who trust GateKeep for scalable access control.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-medium transition-colors"
          >
            Get started now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-xl font-semibold">
              <Shield className="w-6 h-6 text-indigo-400" />
              <span>GateKeep</span>
            </div>

            <div className="flex gap-8 text-sm text-zinc-400">
              <a href="#" className="hover:text-zinc-100 transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-zinc-100 transition-colors">
                API Reference
              </a>
              <a href="#" className="hover:text-zinc-100 transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-zinc-100 transition-colors">
                Privacy
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-zinc-800 text-center text-sm text-zinc-500">
            © 2024 GateKeep. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
