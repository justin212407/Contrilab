"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "../../lib/auth-client";
import { useGitHubUsername } from "../../lib/hooks/useGitHubUsername";
import { Menu, HoverBorderGradient } from "@repo/ui";
import { ProfileButton } from "./ProfileButton";
import { Menu as MenuIcon, X } from "lucide-react";

export function Navbar() {
  const { data: session, isPending } = useSession();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [active, setActive] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const router = useRouter();
  const { githubUsername, githubAvatarUrl, clearCache } = useGitHubUsername(session?.user?.id);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [router]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const bannerHeight = 48; // Account for banner height

      if (currentScrollY < lastScrollY || currentScrollY < 10 + bannerHeight) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100 + bannerHeight) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleProfileClick = async () => {
    if (isNavigating) return;

    setIsNavigating(true);
    setMobileMenuOpen(false);

    try {
      if (githubUsername) {
        router.push(`/${githubUsername}`);
        return;
      }

      const response = await fetch("/api/user/github-username", {
        signal: AbortSignal.timeout(5000),
      });

      if (response.ok) {
        const data = await response.json();
        router.push(`/${data.username}`);
      } else {
        router.push("/profile");
      }
    } catch {
      router.push("/profile");
    } finally {
      setIsNavigating(false);
    }
  };

  const handleSignOut = async () => {
    clearCache();
    await signOut();
    setMobileMenuOpen(false);
    router.push("/");
  };

  return (
    <>
      <div
        className={`fixed left-0 right-0 z-[9998] w-full transition-transform duration-300`}
        style={{
          top: "48px",
          transform: isVisible ? "translateY(0)" : "translateY(calc(-100% - 48px))",
        }}
      >
        <div className="md:hidden flex items-center justify-between w-full px-4 py-3 bg-white dark:bg-black border-b border-border/20">
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logo.png" alt="ContriLab" width={1000} height={600} className="h-8 w-auto" />
            <p className="text-lg font-semibold">
              <span className="bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 bg-clip-text text-transparent font-bold">
                Contri
              </span>
              <span className="bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 bg-clip-text text-transparent">
                Lab
              </span>
            </p>
          </Link>

          <button
            className="p-3 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        <div className="hidden md:flex items-center justify-center pt-1">
          <Menu setActive={setActive}>
            <div className="flex items-center justify-between w-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
              <div className="flex items-center space-x-3 lg:space-x-4">
                <Link href="/" className="flex items-center">
                  <Image src="/logo.png" alt="ContriLab" width={1000} height={600} className="h-10 w-auto" />
                  <p className="text-lg font-semibold">
                    <span className="bg-gradient-to-r from-emerald-100 via-teal-200 to-cyan-600 bg-clip-text text-transparent">
                      Contri
                    </span>
                    <span className="bg-gradient-to-r from-emerald-100 via-teal-200 to-cyan-600 bg-clip-text text-transparent">
                      Lab
                    </span>
                  </p>
                </Link>

                <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
                  <Link href="/programs" className="text-black hover:opacity-[0.9] dark:text-white cursor-pointer">
                    Programs
                  </Link>

                  <Link href="/resources" className="text-black hover:opacity-[0.9] dark:text-white cursor-pointer">
                    Resources
                  </Link>

                  <Link href="/search" className="text-black hover:opacity-[0.9] dark:text-white cursor-pointer">
                    Search
                  </Link>

                  <Link href="/discover" className="text-black hover:opacity-[0.9] dark:text-white cursor-pointer">
                    Discover
                  </Link>
                </div>
              </div>

              <div className="flex items-center space-x-2 sm:space-x-3 px-3">
                {/* <ThemeToggle /> TODO: add light mode*/}

                {isPending ? (
                  <div className="hidden md:block h-8 w-20 bg-gray-300 animate-pulse rounded" />
                ) : session ? (
                  <div className="hidden md:flex items-center">
                    <ProfileButton />
                  </div>
                ) : (
                  <div className="hidden md:flex items-center space-x-2">
                    <HoverBorderGradient as="div" containerClassName="h-auto">
                      <Link href="/auth/signin" className="text-white hover:text-gray-200 transition-colors">
                        Get Started
                      </Link>
                    </HoverBorderGradient>
                  </div>
                )}
              </div>
            </div>
          </Menu>
        </div>
      </div>

      {mobileMenuOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="md:hidden fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-black border-l border-border shadow-xl z-50 flex flex-col">
            <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
              <Link
                href="/discover"
                className="flex items-center w-full text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-[#01796E] transition-colors px-4 py-4 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="text-lg font-medium">Discover</span>
              </Link>

              <Link
                href="/search"
                className="flex items-center w-full text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-[#01796E] transition-colors px-4 py-4 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="text-lg font-medium">Search</span>
              </Link>

              <Link
                href="/programs"
                className="flex items-center w-full text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-[#01796E] transition-colors px-4 py-4 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="text-lg font-medium">Programs</span>
              </Link>

              <Link
                href="/resources"
                className="flex items-center w-full text-foreground hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-[#01796E] transition-colors px-4 py-4 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="text-lg font-medium">Resources</span>
              </Link>
            </div>

            <div className="p-4 border-t border-border">
              {session ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    {githubAvatarUrl ? (
                      <Image
                        src={githubAvatarUrl}
                        alt="Profile"
                        width={40}
                        height={40}
                        className="rounded-full ring-2 ring-border"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold shadow-lg">
                        {session.user?.email?.charAt(0).toUpperCase() || "U"}
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{session.user?.name || "User"}</p>
                      <p className="text-xs text-muted-foreground">{session.user?.email}</p>
                    </div>
                  </div>

                  <button
                    className="w-full text-left px-4 py-3 text-base text-foreground hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors rounded-lg disabled:opacity-50 font-medium"
                    onClick={handleProfileClick}
                    disabled={isNavigating}
                  >
                    {isNavigating ? (
                      <span className="flex items-center gap-2">
                        <div className="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900" />
                        Loading Profile...
                      </span>
                    ) : (
                      "Profile"
                    )}
                  </button>

                  <button
                    className="w-full text-left px-4 py-3 text-base text-foreground hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors rounded-lg font-medium"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      router.push("/settings");
                    }}
                  >
                    Settings
                  </button>

                  <button
                    className="w-full text-left px-4 py-3 text-base text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors rounded-lg font-medium"
                    onClick={handleSignOut}
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <HoverBorderGradient as="div" containerClassName="w-full h-auto">
                    <Link
                      href="/auth/signin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-white hover:text-gray-200 transition-colors w-full block text-center py-3 px-6 text-lg font-medium"
                    >
                      Sign In
                    </Link>
                  </HoverBorderGradient>
                  <HoverBorderGradient as="div" containerClassName="w-full h-auto">
                    <Link
                      href="/auth/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-white hover:text-gray-200 transition-colors w-full block text-center py-3 px-6 text-lg font-medium"
                    >
                      Sign Up
                    </Link>
                  </HoverBorderGradient>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default Navbar;
