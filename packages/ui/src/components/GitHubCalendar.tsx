"use client";

import GitHubCalendar from "react-github-calendar";

interface GitHubCalendarComponentProps {
  username: string;
  className?: string;
}

export function GitHubCalendarComponent({ username, className = "" }: GitHubCalendarComponentProps) {
  return (
    <div className={`github-calendar-wrapper overflow-x-auto ${className}`}>
      <GitHubCalendar
        username={username}
        colorScheme="dark"
        blockSize={12}
        blockMargin={4}
        fontSize={14}
        hideColorLegend={false}
        hideMonthLabels={false}
        hideTotalCount={false}
        showWeekdayLabels={true}
        style={{
          color: "var(--foreground)",
        }}
        theme={{
          light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
          dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
        }}
      />
    </div>
  );
}

export default GitHubCalendarComponent;
