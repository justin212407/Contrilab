import { useState, useEffect } from "react";

interface GitHubUserData {
  username: string;
  avatar_url: string;
  name: string;
  bio: string;
}

export function useGitHubUsername(userId: string | undefined) {
  const [githubUsername, setGithubUsername] = useState<string | null>(null);
  const [githubAvatarUrl, setGithubAvatarUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;

    const cacheKey = `github_user_${userId}`;
    const timestampKey = `${cacheKey}_timestamp`;

    const cachedUserData = localStorage.getItem(cacheKey);
    const cachedTimestamp = localStorage.getItem(timestampKey);

    if (cachedUserData && cachedTimestamp) {
      const age = Date.now() - parseInt(cachedTimestamp);
      const maxAge = 24 * 60 * 60 * 1000; // 24 hours

      if (age < maxAge) {
        const userData = JSON.parse(cachedUserData);
        setGithubUsername(userData.username);
        setGithubAvatarUrl(userData.avatar_url);
        return;
      }
    }

    // Fetch from API
    const fetchUsername = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

        const response = await fetch("/api/user/github-username", {
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const data: GitHubUserData = await response.json();
          setGithubUsername(data.username);
          setGithubAvatarUrl(data.avatar_url);

          const userDataToCache = {
            username: data.username,
            avatar_url: data.avatar_url,
          };
          localStorage.setItem(cacheKey, JSON.stringify(userDataToCache));
          localStorage.setItem(timestampKey, Date.now().toString());
        } else {
          setError(`Failed to fetch GitHub username: ${response.status}`);
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          setError("Request timed out");
        } else {
          setError("Failed to fetch GitHub username");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsername();
  }, [userId]);

  const clearCache = () => {
    if (userId) {
      localStorage.removeItem(`github_user_${userId}`);
      localStorage.removeItem(`github_user_${userId}_timestamp`);
    }
  };

  return { githubUsername, githubAvatarUrl, isLoading, error, clearCache };
}
