"use client";

import { useSession } from "../../lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useGitHubUsername } from "../../lib/hooks/useGitHubUsername";
import { HoverBorderGradient } from "@repo/ui";
import Image from "next/image";

export function ProfileButton() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const { githubUsername, githubAvatarUrl } = useGitHubUsername(session?.user?.id);
  const [isNavigating, setIsNavigating] = useState(false);

  if (isPending) {
    return <div className="h-10 w-10 rounded-full bg-gray-300 animate-pulse" />;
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

  const handleProfileClick = async () => {
    if (isNavigating) return;

    setIsNavigating(true);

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

  return (
    <button onClick={handleProfileClick} disabled={isNavigating} className="relative">
      <HoverBorderGradient
        as="div"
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
    </button>
  );
}
