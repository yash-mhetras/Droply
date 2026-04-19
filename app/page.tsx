import { Button } from "@heroui/button";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";
import { Card, CardBody } from "@heroui/card";
import {
  CloudUpload,
  Shield,
  Folder,
  Image as ImageIcon,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(circle_at_top,_#0f172a,_#020617)] text-white">
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="py-16 md:py-24 px-4">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* TEXT */}
            <div className="space-y-6 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                Store your{" "}
                <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  images
                </span>{" "}
                like never before
              </h1>

              <p className="text-gray-400 text-lg">
                Fast. Secure. Beautifully organized.
              </p>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
                <SignedOut>
                  <Link href="/sign-up">
                    <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg">
                      Get Started
                    </Button>
                  </Link>

                  <Link href="/sign-in">
                    <Button
                      variant="bordered"
                      className="border-gray-600 text-gray-300"
                    >
                      Sign In
                    </Button>
                  </Link>
                </SignedOut>

                <SignedIn>
                  <Link href="/dashboard">
                    <Button className="bg-gradient-to-r from-purple-500 to-pink-500">
                      Dashboard
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </SignedIn>
              </div>
            </div>

            {/* IMAGE ICON */}
            <div className="flex justify-center">
              <div className="relative w-72 h-72">
                <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <ImageIcon className="h-32 w-32 text-purple-400" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Features that stand out
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              
              <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:scale-105 transition">
                <CardBody className="p-6 text-center">
                  <CloudUpload
                    className="mx-auto mb-4 text-purple-400"
                    size={40}
                  />
                  <h3 className="text-xl font-semibold mb-2">
                    Instant Uploads
                  </h3>
                  <p className="text-gray-400">
                    Drag, drop & done in seconds.
                  </p>
                </CardBody>
              </Card>

              <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:scale-105 transition">
                <CardBody className="p-6 text-center">
                  <Folder
                    className="mx-auto mb-4 text-pink-400"
                    size={40}
                  />
                  <h3 className="text-xl font-semibold mb-2">
                    Smart Storage
                  </h3>
                  <p className="text-gray-400">
                    Organize without effort.
                  </p>
                </CardBody>
              </Card>

              <Card className="bg-white/5 backdrop-blur-lg border border-white/10 hover:scale-105 transition">
                <CardBody className="p-6 text-center">
                  <Shield
                    className="mx-auto mb-4 text-green-400"
                    size={40}
                  />
                  <h3 className="text-xl font-semibold mb-2">
                    Secure Vault
                  </h3>
                  <p className="text-gray-400">
                    Only you can access your data.
                  </p>
                </CardBody>
              </Card>

            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 text-center px-4">
          <h2 className="text-3xl font-bold mb-4">
            Ready to experience Droply?
          </h2>

          <SignedOut>
            <Link href="/sign-up">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-500 mt-6 px-8 py-6 text-lg">
                Start Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </SignedOut>

          <SignedIn>
            <Link href="/dashboard">
              <Button className="bg-gradient-to-r from-pink-500 to-purple-500 mt-6 px-8 py-6 text-lg">
                Go to Dashboard
              </Button>
            </Link>
          </SignedIn>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-6 text-center text-gray-400">
        <div className="flex justify-center items-center gap-2 mb-2">
          <CloudUpload size={18} />
          <span className="font-semibold text-white">Droply</span>
        </div>

        <p className="text-sm">
          © {new Date().getFullYear()} Droply. All rights reserved.
        </p>
      </footer>
    </div>
  );
}