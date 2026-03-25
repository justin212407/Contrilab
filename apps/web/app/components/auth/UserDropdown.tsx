"use client";

import { useSession, signOut } from "../../lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useGitHubUsername } from "../../lib/hooks/useGitHubUsername";
import { HoverBorderGradient } from "@repo/ui";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@repo/ui";

export function UserDropdown() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const { githubUsername, githubAvatarUrl, clearCache } = useGitHubUsername(session?.user?.id);
  const [isNavigating, setIsNavigating] = useState(false);
  const [, setNotification] = useState<{
    title: string;
    description: string;
    variant: "default" | "error" | "success";
  } | null>(null);

  if (isPending) {
    return <div className="h-8 w-8 rounded-full bg-gray-300 animate-pulse" />;
  }

  if (!session) {
    return null;
  }

  const getInitials = (email: string) => {
    const username = email.split("@")[0] || "";
    return username.charAt(0).toUpperCase();
  };

  const getAvatarColor = (email: string) => {
    const colors = ["from-blue-500 to-blue-600"];

    let hash = 0;
    for (let i = 0; i < email.length; i++) {
      hash = email.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
  };

  const initials = getInitials(session.user.email);
  const avatarColor = getAvatarColor(session.user.email);

  const handleSignOut = async () => {
    clearCache();
    await signOut();
  };

  const handleProfileClick = async () => {
    if (isNavigating) return;

    setIsNavigating(true);

    try {
      if (githubUsername) {
        router.push(`/profile/${githubUsername}`);
        return;
      }

      const response = await fetch("/api/user/github-username", {
        signal: AbortSignal.timeout(5000),
      });

      if (response.ok) {
        const data = await response.json();
        router.push(`/profile/${data.username}`);
      } else {
        setNotification({
          title: "Profile Error",
          description: "Unable to load your GitHub profile. Please try again.",
          variant: "error",
        });
      }
    } catch {
      setNotification({
        title: "Loading Timeout",
        description: "Loading your GitHub profile is taking longer than expected.",
        variant: "error",
      });
    } finally {
      setIsNavigating(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <HoverBorderGradient
          as="button"
          containerClassName="h-10 w-10 rounded-full"
          className="!bg-transparent p-0 relative hover:!bg-black/10"
        >
          {githubAvatarUrl ? (
            <Image src={githubAvatarUrl} alt="Profile" width={36} height={36} className="rounded-full" />
          ) : (
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${avatarColor} text-white text-base font-semibold shadow-lg hover:shadow-xl transition-shadow`}
            >
              {initials}
            </div>
          )}
        </HoverBorderGradient>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-white dark:bg-black border-[#01796E] shadow-xl" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{session.user.name || "User"}</p>
            <p className="text-xs leading-none text-muted-foreground">{session.user.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-[#01796E]" />
        <DropdownMenuItem
          onClick={handleProfileClick}
          disabled={isNavigating}
          className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10"
        >
          {isNavigating ? (
            <span className="flex items-center gap-2">
              <div className="h-3 w-3 animate-spin rounded-full border-2 border-gray-300 border-t-[#01796E]" />
              Loading Profile...
            </span>
          ) : (
            "Profile"
          )}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleSignOut} className="hover:bg-[#01796E]/10 focus:bg-[#01796E]/10">
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
