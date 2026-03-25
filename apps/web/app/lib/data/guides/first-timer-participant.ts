export const firstTimerParticipantContent = `# First-timer / Participant

This stage is dedicated to making your initial, low-stakes contributions to master the complete contribution workflow, from claiming an issue to getting it merged. Along the way, you can earn recognition through badges and labels that help track progress and motivate participation.

## Claim and Setup Your First Task

### 1. Select a Target Issue (The Low-Hanging Fruit)

Focus on issues labeled \`good first issue\`, \`documentation\`, or a small typo fix (e.g., in README.md). Avoid complex bugs or features initially.

**Action**: Go to the Issues tab, filter for the target label, and read the discussion to ensure no one else is actively working on it.

### 2. Claim the Issue Politely

Always claim before coding to prevent duplicate work and signal your intention.

**Action**: Comment on the issue:
"Hello! I've gone through the guidelines and would like to take this on as my first contribution. Could you please assign it to me?"

### 3. Sync and Branch (The Foundation)

Ensure your local copy is up-to-date with the main project (upstream repo) before coding.

**Action**:

\`\`\`bash
# Fetch upstream changes
git fetch upstream

# Merge updates into main
git checkout main
git merge upstream/main

# Create a new branch for your fix
git checkout -b fix/issue-[issue-number]-brief-description
\`\`\`

Example: \`git checkout -b docs/fix-setup-typo\`

## Execute and Document the Change

### 1. Make the Change

Implement the fix. For docs, follow project formatting; for code, follow the style guide.

### 2. Test the Change (The Crucial Check)

Even minor changes must be tested.

**Action**: Run local tests (\`npm test\` / \`pytest\`). If fixing a bug, create a simple test case to verify the fix.

### 3. Commit Your Work (Atomic Commits)

A commit should capture a single logical change.

**Action**:

\`\`\`bash
git add .
git commit -m "docs: Fix typo in installation instructions"
\`\`\`

Use a clear commit message convention like \`fix:\`, \`feat:\`, or \`docs:\`.

## The Pull Request Submission

### 1. Push and Open the PR

**Action**:

\`\`\`bash
git push origin [your-branch-name]
\`\`\`

Then go to your repository on GitHub/GitLab and open a Pull Request.

### 2. Fill Out the PR Template (Do Not Skip)

Link the PR to the original issue (e.g., \`Closes #123\`), describe your changes, why they were made, and confirm tests were run.

### 3. Monitor CI/CD and Feedback

Watch automated checks. If there's a failure, review details. Respond to reviewer comments by updating your branch and pushing; the PR updates automatically.

## Common Pitfalls to Avoid

- **The Monster PR:** Submitting a massive PR with multiple unrelated changes.  
  _Corrective Action:_ Keep PRs atomic. One PR should address a single logical change.

- **The Forgotten Sync:** Working on outdated code without syncing.  
  _Corrective Action:_ Always fetch and merge upstream first. Resolve any conflicts before pushing.

- **Ignoring the Template:** Submitting a PR with an empty or incomplete description.  
  _Corrective Action:_ Fill the template completely—it speeds up review and merge.

- **Pushing to main:** Accidentally pushing changes to \`main\`.  
  _Corrective Action:_ Always check your branch (\`git branch\`) and use a descriptive new branch for each task.

## Badges and Recognition

Open source projects often use badges or labels to guide and motivate contributors:

- **Good First Issue Badge**: Marks issues ideal for beginners. Completing these builds confidence.
- **Triage Badge**: Earned by helping categorize issues, label them correctly, or close duplicates.
- **Bounty / Hacktoberfest Badge**: Some issues have bounty rewards or seasonal incentives like Hacktoberfest. Completing these earns recognition or small rewards.
- **Documentation Badge**: For contributions improving docs or tutorials.
- **Bug Fixer / Feature Contributor Badges**: For contributing fixes or features consistently.

_Tip_: Look at the repository's CONTRIBUTING.md or projects like GitHub's "first contributions" guides to see all badges offered.

## Goals to Achieve as a First-Timer / Participant

You have successfully completed this stage when you can check off:

- **First Merge!** Your first Pull Request has been merged into the main project.
- **Handling Feedback:** You have addressed review comments on at least one PR.
- **Workflow Confidence:** You are comfortable with branching, committing, pushing, and updating PRs based on feedback.
- **Earned Your First Badge:** You have contributed to an issue that awards a badge or label, signaling your progress to the community.

## Mindset for Moving Forward

- **Completion is Confidence:** Every merged PR, however small, builds workflow understanding and trust with maintainers.
- **Reviewers are Mentors:** View comments as personalized lessons, not criticism. Thank reviewers for their time.
- **Scale Up Gradually:** After 2–3 small fixes, attempt slightly more complex issues (minor bugs or small enhancements). Consistency and gradual scaling are key.
- **Seek Recognition:** Track badges and labels to visualize your progress, stay motivated, and show your contributions on GitHub profiles.`;
