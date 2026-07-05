"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";

const navItems = [
  {
    label: "Library",
    href: "/library",
  },
  {
    label: "Add New",
    href: "/books/new",
  },
];

const Navbar = () => {
  const pathName = usePathname();
  const {user}=useUser()

  return (
    <header className="fixed top-0 z-50 w-full bg-[var(--bg-primary)]">
      <div className="wrapper navbar-height py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/logo.png"
            alt="logo"
            width={30}
            height={30}
            className="rounded-full"
            priority
          />
          <span className="logo-text">Bookified</span>
        </Link>

        <div className="flex items-center gap-8">
          <nav className="flex items-center gap-6">
            {navItems.map(({ label, href }) => {
              const isActive =
                pathName === href ||
                (href !== "/" && pathName.startsWith(href));

              return (
                <Link
                  key={label}
                  href={href}
                  className={cn(
                    "nav-link-base",
                    isActive
                      ? "nav-link-active"
                      : "text-black hover:opacity-70"
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="btn">
                Login / Sign Up
              </button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton />
            {user?.firstName&&(
              <Link href="/subscriptions" className="nav-user-name">
                {user.firstName}
              </Link>
            )}
          </SignedIn>
        </div>
      </div>
    </header>
  );
};

export default Navbar;