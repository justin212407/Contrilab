// TODO: Update data and prettify component

import { MessageSquare, Heart, Users, Zap } from "lucide-react";
import { explorerLearnerStageContent } from "./guides/explorer-learner-stage";
import { firstTimerParticipantContent } from "./guides/first-timer-participant";
import { regularContributorContent } from "./guides/regular-contributor";
import { maintainerContent } from "./guides/maintainer";

export const quickTips = [
  {
    icon: <MessageSquare className="h-8 w-8" />,
    title: "Skill Growth",
    description: "Learn real-world coding, frameworks, and best practices.",
  },
  {
    icon: <Heart className="h-8 w-8" />,
    title: "Collaboration & Networking",
    description: "Work with a global community and gain mentorship",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Impact & Recognition",
    description: "Contribute to projects that are widely used and build a public portfolio",
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Career & Opportunities",
    description: "Enhance employability and access professional growth paths",
  },
];

export const guides = [
  {
    title: "Explorer / Learner Stage",
    description:
      "The first stage of becoming an open source contributor. Focuses on exploring projects, learning workflows, understanding the community.",
    difficulty: "Beginner" as const,
    slug: "explorer-learner-stage",
    content: explorerLearnerStageContent,
  },
  {
    title: "First-timer / Participant",
    description:
      "Your primary goal is to successfully land your first few Pull Requests (PRs). You are moving from the observer seat to the playing field",
    difficulty: "Beginner" as const,
    slug: "first-timer-participant",
    content: firstTimerParticipantContent,
  },
  {
    title: "Regular Contributor",
    description:
      "You transition from someone who fixes things to someone who maintains and improves the project's velocity and quality.",
    difficulty: "Intermediate" as const,
    slug: "regular-contributor",
    content: regularContributorContent,
  },
  {
    title: "Maintainer",
    description:
      "This stage demands strategic thinking, deep empathy, and the ability to gracefully cede control while retaining responsibility for the project's health.",
    difficulty: "Intermediate/Advanced" as const,
    slug: "building-open-source-portfolio",
    content: maintainerContent,
  },
];

export const faqs = [
  {
    question: "How do I find beginner-friendly open source projects?",
    answer:
      "Look for repositories with labels like 'good first issue', 'beginner-friendly', or 'help wanted'. GitHub's Explore section and sites like Good First Issues (goodfirstissues.com) are great starting points. Also consider contributing to documentation, which is often more accessible for beginners.",
  },
  {
    question: "What if my pull request gets rejected?",
    answer:
      "Don't take it personally! Rejection is common and often due to timing, project direction, or technical concerns. Read the feedback carefully, ask questions if anything is unclear, and use it as a learning opportunity. You can often revise and resubmit, or take the lessons learned to future contributions.",
  },
  {
    question: "How do I handle merge conflicts?",
    answer:
      "Merge conflicts occur when multiple people edit the same code. To resolve them: 1) Fetch the latest changes from the main repository, 2) Rebase your branch or merge the main branch, 3) Open the conflicted files and choose which changes to keep, 4) Mark conflicts as resolved and commit the changes. Most IDEs have tools to help visualize and resolve conflicts.",
  },
  {
    question: "Should I ask permission before working on an issue?",
    answer:
      "Yes, especially for larger features or if the issue isn't clearly marked as available. Comment on the issue expressing interest and outline your approach. This prevents duplicate work and ensures your solution aligns with the maintainers' vision. For small bug fixes or documentation improvements, you can often proceed directly.",
  },
  {
    question: "How do I write good commit messages?",
    answer:
      "Follow the conventional format: 'type(scope): description'. Keep the subject line under 50 characters, use the imperative mood (e.g., 'Add feature' not 'Added feature'), and include a longer description if needed. Examples: 'fix(auth): resolve login timeout issue' or 'docs(readme): update installation instructions'.",
  },
  {
    question: "What's the difference between a fork and a clone?",
    answer:
      "A fork creates a copy of the repository under your GitHub account, which you can modify without affecting the original. A clone downloads a repository to your local machine. The typical workflow is: fork the repository on GitHub, then clone your fork locally to make changes.",
  },
  {
    question: "How long should I wait for a response to my pull request?",
    answer:
      "Response times vary greatly depending on the project size, maintainer availability, and contribution complexity. Popular projects might respond within days, while smaller projects could take weeks. If you haven't heard back in 1-2 weeks, a polite follow-up comment is appropriate.",
  },
  {
    question: "Can I contribute to open source if I'm still learning to code?",
    answer:
      "Absolutely! Open source contribution isn't just about writing code. You can help with documentation, translation, testing, reporting bugs, answering questions, or improving user interfaces. These contributions are valuable and can help you learn while making a real impact.",
  },
  {
    question: "What should I do if I break something in my pull request?",
    answer:
      "Don't panic! It's better to catch and fix issues early. If you notice the problem, add a commit that fixes it and explain what happened in a comment. If maintainers point out the issue, thank them, fix it promptly, and push the update. Everyone makes mistakes, and transparency is appreciated.",
  },
  {
    question: "How do I keep my fork up to date with the original repository?",
    answer:
      "Add the original repository as an upstream remote: 'git remote add upstream <original-repo-url>'. Then regularly fetch and merge changes: 'git fetch upstream', 'git checkout main', 'git merge upstream/main', and 'git push origin main'. This keeps your fork synchronized with the latest changes.",
  },
];
