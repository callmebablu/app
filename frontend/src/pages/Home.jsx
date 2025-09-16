import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Button from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";
import {
  ShieldCheck, Search, FileText, Lock, Database, Link as LinkIcon,
  Github, Globe, Linkedin
} from "lucide-react";

export default function Home() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.5, delay }
  });

  return (
    <main className="min-h-screen bg-gray-50">
      {/* slim banner */}
      {/* <div className="bg-brand-50 border-b border-brand-100">
        <div className="max-w-6xl mx-auto px-4 py-2 text-center text-xs md:text-sm text-brand-600">
          This is a <strong className="font-semibold">demo</strong> using local Ganache + MetaMask + Firebase.
        </div>
      </div> */}

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(75rem_45rem_at_50%_-10%,rgba(53,88,255,.07),transparent)]" />
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div {...fadeUp(0)}>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
              Telangana Land Records <span className="text-brand-600">Transparent & Trusted</span>.
            </h1>
            <p className="mt-3 text-gray-600">
              An initiative by the Government of Telangana to ensure every land record is accurate, tamper-proof, and free from fraud or duplication.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/search" aria-label="Search public land record">
                <Button variant="primary" size="lg" className="gap-2">
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Search a Record
                </Button>
              </Link>
              <Link to="/userdashboard" aria-label="Go to your dashboard">
                <Button variant="ghost" size="lg" className="gap-2">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Submit / Manage
                </Button>
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-gray-600">
              <span className="inline-flex items-center gap-1 rounded-full border bg-white px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-green-600" aria-hidden="true" />
                Admin-approved entries are public
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border bg-white px-3 py-1">
                On-chain tx hash included
              </span>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.1)} className="relative">
            <img
              src="/assets/landchain-hero.svg"
              alt="Illustration of secure, verifiable land records"
              className="w-full h-auto drop-shadow-xl"
            />
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-6xl mx-auto px-4 py-10 md:py-12">
        <motion.div {...fadeUp(0)} className="max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">What You Can Do Here</h2>
          <p className="mt-2 text-gray-600">
            Public systems deserve public trust. By recording approvals and proofs on blockchain, we make it easy
            to independently verify that a land record hasn’t been altered after approval.
            Instantly search for land records using a Land ID or other identifiers. Only official, up-to-date records are shown.
          </p>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-4 pb-4 md:pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <motion.div {...fadeUp(0)}>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-semibold text-gray-900">Search Land ID</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Find records by Land ID. Only <span className="font-medium">approved</span> entries appear publicly.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeUp(0.05)}>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-semibold text-gray-900">View Verified Details</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Inspect owner, fields, and the approval status. We display a verification badge for clarity.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeUp(0.1)}>
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <FileText className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-semibold text-gray-900">Download Proof</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Export a concise PDF receipt with key fields and timestamps for your records.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* SECURITY & TRUST slider (no extra deps) */}
      <section className="max-w-6xl mx-auto px-4 py-10 md:py-12">
        <motion.h2 {...fadeUp(0)} className="text-2xl md:text-3xl font-semibold text-gray-900">
          Upgraded Security & Trust
        </motion.h2>
        <motion.p {...fadeUp(0.05)} className="mt-2 text-gray-600 max-w-3xl">
          Transparency is built-in: with admin approval gates, public visibility, and on-chain records create an immutable audit trail.
        </motion.p>

        <div className="mt-6 relative">
          <div className="overflow-x-auto snap-x snap-mandatory no-scrollbar">
            <div className="flex gap-4 w-max pr-4">
              {[
                { img: "/assets/Immutability.svg", title: "Immutability", desc: "Hashes stored on chain make tampering evident.", icon: <Database className="h-4 w-4" /> },
                { img: "/assets/secure2.svg", title: "Approval Flow", desc: "Only approved records are searchable publicly.", icon: <ShieldCheck className="h-4 w-4" /> },
                { img: "/assets/hashing.svg", title: "Proof Links", desc: "View tx hash and verify independently.", icon: <LinkIcon className="h-4 w-4" /> },
              ].map((s, i) => (
                <article key={i} className="snap-center shrink-0 w-[320px]">
                  <Card className="h-full">
                    <CardContent className="p-4">
                      <img src={s.img} alt={s.title} className="w-full h-36 object-contain" />
                      <div className="mt-3 flex items-center gap-2 font-semibold text-gray-900">
                        {s.icon}
                        {s.title}
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{s.desc}</p>
                    </CardContent>
                  </Card>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES
      <section className="max-w-6xl mx-auto px-4 pb-10 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <Search className="h-5 w-5 text-brand-600" />
                Public Search
              </div>
              <p className="mt-1 text-sm text-gray-600">
                Quickly look up approved records by Land ID with instant feedback.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <Lock className="h-5 w-5 text-brand-600" />
                Admin Approval
              </div>
              <p className="mt-1 text-sm text-gray-600">
                Registrar reviews and approves submissions before they’re visible to the public.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <FileText className="h-5 w-5 text-brand-600" />
                PDF Receipt
              </div>
              <p className="mt-1 text-sm text-gray-600">
                Download a neatly formatted proof for personal or official reference.
              </p>
            </CardContent>
          </Card>
        </div>
      </section> */}

      {/* FINAL CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-12 md:pb-16">
        <Card>
          <CardContent className="p-6 md:p-8 text-center">
            <motion.h3 {...fadeUp(0)} className="text-xl md:text-2xl font-semibold text-gray-900">
              Ready to verify a record?
            </motion.h3>
            <motion.p {...fadeUp(0.05)} className="mt-2 text-gray-600">
              Enter a Land ID and get a verified view with a blockchain proof link.
            </motion.p>
            <motion.div {...fadeUp(0.1)} className="mt-5">
              <Link to="/search">
                <Button variant="primary" size="lg" className="gap-2">
                  <Search className="h-4 w-4" />
                  Start Searching
                </Button>
              </Link>
            </motion.div>
          </CardContent>
        </Card>
      </section>

      {/* FOOTER — gov-style structure */}
      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div>
            <div className="font-semibold text-gray-900">About</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><a className="hover:underline" href="#" aria-label="About the platform">Platform</a></li>
              <li><a className="hover:underline" href="#" aria-label="How it works">How it works</a></li>
              <li><a className="hover:underline" href="#" aria-label="Contact us">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Resources</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><a className="hover:underline" href="#" aria-label="Guides">Guides</a></li>
              <li><a className="hover:underline" href="#" aria-label="FAQs">FAQs</a></li>
              <li><a className="hover:underline" href="#" aria-label="Accessibility">Accessibility</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Legal</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li><a className="hover:underline" href="#" aria-label="Terms of use">Terms</a></li>
              <li><a className="hover:underline" href="#" aria-label="Privacy policy">Privacy</a></li>
              <li><a className="hover:underline" href="#" aria-label="Status page">Status</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-gray-900">Connect</div>
            <ul className="mt-3 space-y-2 text-gray-600">
              <li>
                <a className="inline-flex items-center gap-2 hover:underline" href="#" aria-label="Website">
                  <Globe className="h-4 w-4" /> Website
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-2 hover:underline" href="#" aria-label="GitHub">
                  <Github className="h-4 w-4" /> GitHub
                </a>
              </li>
              <li>
                <a className="inline-flex items-center gap-2 hover:underline" href="#" aria-label="LinkedIn">
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* tech badges small + copyright */}
        <div className="border-t">
          <div className="max-w-6xl mx-auto px-4 py-6 text-xs md:text-sm text-gray-500 flex flex-col md:flex-row items-center justify-between gap-2">
            <p>© {new Date().getFullYear()} Land Registry Demo</p>
            <p className="text-center md:text-right">
              Built with React + Tailwind · Ganache + MetaMask · Firebase
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
