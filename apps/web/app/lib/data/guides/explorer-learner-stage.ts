export const explorerLearnerStageContent = `# Explorer / Learner Stage

Welcome to the Explorer stage! This is where you lay the foundation for your open source journey by observing, learning, and understanding the ecosystem.

## Actionable Steps

### 1. Identify Projects of Interest

Use the DISCOVER page in contrilab to find projects in your domain.

Don't just pick the most popular project. Use the **Three-Filter Check**:

1. **Technology Match**: Does it use a language/framework you know or want to learn? (e.g., Python, React, Go)
2. **Activity Check**: Go to the project's "Insights" tab on GitHub. Look for high commit frequency (multiple commits per week) and a moderate to high number of open issues that are being discussed, but not an overwhelming, stale backlog. Stale projects are not good for learners.
3. **Label Hunt**: Specifically filter the issues tab for the \`good first issue\` or \`beginner-friendly\` labels. This is a direct invitation from maintainers to newcomers.

### 2. Study the Repository Structure

- Read \`README.md\` for a high-level overview
- Read \`CONTRIBUTING.md\` for contribution guidelines, coding style, and PR etiquette
- Read \`CODE_OF_CONDUCT.md\` to understand community norms
- Explore folder structure: \`src/\` usually contains main code, \`tests/\` has unit tests, \`docs/\` has documentation
- Learn common file types and terminology: \`.md\` (Markdown), \`.yml/.yaml\` (config), \`.py/.js/.ts\` (code), \`package.json\` (dependencies)

Fully internalize these terms, as they are the currency of open source communication:

- **Issue**: A trackable task. When someone says, "We need an issue for that," it means the work must be formally logged.
- **PR (Pull Request)**: Your proposed changes. It is the core mechanism for contribution. A PR is a request for the maintainers to pull your changes from your branch into their main codebase.
- **Fork**: A server-side copy of the entire repository under your GitHub account. All your work starts here. You don't make changes directly to the main project (the upstream repo).
- **Branch**: A parallel, isolated workspace in your fork. You must create a new branch for every individual change you work on (e.g., \`git checkout -b fix/typo-in-docs\`). Never work directly on the main or master branch.
- **CI/CD**: Stands for Continuous Integration/Continuous Deployment. These are automated checks (tests, security scans) that run every time a PR is opened. Your PR cannot be merged unless the CI/CD checks pass.

### 3. Explore Community Channels

Find the communication links in the README.md. If it's Slack or Discord, join and explore the channels. Look for dedicated channels like: \`#newcomers\`, \`#dev-help\`, or \`#documentation\`. The \`#general\` channel is often for broader discussion; the topic-specific ones are where the action is.

When you introduce yourself, be brief, polite, and most importantly, state your intent as an Explorer.

**Bad Example**: "Hey, I'm here. What should I work on?" (Too demanding, shows no research.)

**Good Example**: "Hi all, I'm Sarah, exploring the project's documentation. I've successfully cloned the repo and run the tests. I plan to observe the #dev-help channel for a few days to understand the common issues before I attempt my first contribution. Happy to be here!" (Shows effort and realistic expectations.)

For at least 3-5 days, dedicate 15 minutes a day to monitoring the issue discussions and chat channels. Pay attention to how maintainers answer questions, what kind of feedback they give on PRs, and how discussions are resolved. This is a masterclass in community communication and project standards.

### 4. Get Hands-on with Tools

Practice Git commands: \`git clone\`, \`git branch\`, \`git add\`, \`git commit\`, \`git push\`, \`git pull\`, \`git merge\`

Experiment with pull requests in your forked repo without submitting them.

Explore issue tracking: commenting, labeling, assigning, and following discussion threads.

### 5. Analyze Issues and Pull Requests

- Browse open issues to see common tasks: bugs, features, documentation fixes
- Read merged PRs to understand accepted contributions and maintainers' review patterns
- Observe label usage: "enhancement", "help wanted", "good first issue" to understand prioritization

### 6. Document Your Learning

- Maintain a personal log of commands, workflows, and community practices
- Record insights on project structure, coding conventions, and recurring challenges
- Optionally create mini-diagrams of workflows like: fork → branch → commit → pull request → merge

## Common Pitfalls to Avoid

### 1. The "Silent Setup"

Getting stuck on the setup process for hours without asking for help.

**Solution**: Ask for help in the appropriate channel immediately. Phrase your question specifically: "I'm running the setup steps in CONTRIBUTING.md, but I'm getting an error on step 4: [Copy/Paste Exact Error Message]. I'm on [Your OS] and have tried [Action 1] and [Action 2]. Has anyone seen this before?".

### 2. The Unclaimed Issue

Starting work on an issue without commenting first to claim it.

**Solution**: Always leave a comment on the Issue: "I'd like to take a look at this and attempt a fix. Assigning myself/Let me know if I should take it." This prevents duplicate work and signals your intention to maintainers.

### 3. Working on main

Making changes directly on the main branch of your fork.

**Solution**: Always create a new branch immediately before starting work, even for a tiny typo fix: \`git checkout -b docs/fix-typo\`. This isolates your changes and is mandatory for PRs.

### 4. Ignoring Review Patterns

Not checking the merged Pull Requests to see why they were approved and what kind of changes/feedback were common.

**Solution**: Spend 1 hour reading 5-10 recently merged PRs. Look at the maintainer's review comments. This is the fastest way to learn the project's code style and quality expectations.

## Goals to Achieve as an Explorer

- Identify 1–3 projects to contribute to eventually
- Understand repository structure, codebase, and workflow
- Gain familiarity with Git, PRs, and issue tracking tools
- Observe and learn community standards, review practices, and norms
- Maintain a personal learning journal for reference in the next stage

## Mindset for Moving Forward

Treat exploration as active preparation, not idle observation. Focus on learning patterns, community dynamics, and workflows before writing code. Mastery of this stage reduces friction and increases confidence for your first contributions. When comfortable, transition to the First-timer / Participant stage to make small but meaningful contributions.`;
