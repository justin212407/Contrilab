import { GitHubRepository } from "@repo/schemas";
import { Star, Clock } from "lucide-react";

interface RepositoryCardProps {
  repository: GitHubRepository;
}

export function RepositoryCard({ repository }: RepositoryCardProps) {
  const owner = repository.full_name.split("/")[0];
  const repoName = repository.name;

  const getLanguageColor = (language: string | null) => {
    const colors: Record<string, string> = {
      TypeScript: "#3178c6",
      JavaScript: "#f1e05a",
      Python: "#3572A5",
      Java: "#b07219",
      Go: "#00ADD8",
      Rust: "#dea584",
      C: "#555555",
      "C++": "#f34b7d",
      Shell: "#89e051",
      Ruby: "#701516",
      PHP: "#4F5D95",
      Swift: "#fa7343",
      Kotlin: "#A97BFF",
      Dart: "#00B4AB",
      Dockerfile: "#384d54",
      Julia: "#a270ba",
    };
    return colors[language || ""] || "#626461";
  };

  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`;
    return `${Math.floor(diffInSeconds / 31536000)} years ago`;
  };

  return (
    <a
      href={repository.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-card border border-border rounded-xl p-6 hover:border-muted-foreground/30 hover:bg-card/80 transition-all duration-200 group"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
          <img
            src={`https://github.com/${owner}.png`}
            alt={`${owner} avatar`}
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-foreground font-semibold text-lg leading-tight transition-colors hover:[color:#01796E]">
            {repoName}
          </h3>
          <p className="text-muted-foreground text-sm mb-3">{owner}</p>

          <p
            className="text-foreground/80 text-sm leading-relaxed mb-4 overflow-hidden"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical" as const,
            }}
          >
            {repository.description || "No description available"}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-current" style={{ color: "#01796E" }} />
                <span className="text-foreground/80 text-sm font-medium">
                  {repository.stargazers_count.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground text-sm">{getRelativeTime(repository.updated_at)}</span>
              </div>
            </div>

            {(repository.language || repository.topics?.length) && (
              <div className="flex gap-2 flex-wrap">
                {repository.language && (
                  <span
                    className="px-3 py-1 rounded-full text-xs font-medium text-white"
                    style={{ backgroundColor: getLanguageColor(repository.language) }}
                  >
                    {repository.language}
                  </span>
                )}
                {repository.topics?.slice(0, 2).map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </a>
  );
}
