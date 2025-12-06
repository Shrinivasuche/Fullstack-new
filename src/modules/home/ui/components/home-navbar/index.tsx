"use client";

import Link from "next/link";
import Image from "next/image";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SearchInput } from "./search-input";
import { UserButton, SignInButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function HomeNavbar() {
  const { isSignedIn } = useUser();
  const router = useRouter();

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex h-16 items-center border-b border-border bg-background px-3 md:px-6">
      <div className="flex flex-1 items-center gap-4">
        <div className="flex items-center gap-2 md:gap-3">
          <SidebarTrigger />
          <Link href="/" className="flex items-center gap-1.5 md:gap-2">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={32}
              height={32}
              priority
            />
            <span className="text-xl font-semibold tracking-tight">NewTube</span>
          </Link>
        </div>

        <div className="flex flex-1 justify-center max-w-xl mx-auto">
          <SearchInput />
        </div>
      </div>

      <div className="flex flex-none items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="hidden sm:inline-flex"
          onClick={() => router.push("/studio")}
        >
          Studio
        </Button>
        {isSignedIn ? (
          <UserButton afterSignOutUrl="/" />
        ) : (
          <SignInButton mode="modal">
            <Button variant="outline" size="sm">
              Sign in
            </Button>
          </SignInButton>
        )}
      </div>
    </nav>
  );
}
