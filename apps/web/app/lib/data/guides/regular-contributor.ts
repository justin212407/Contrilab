export const regularContributorContent = `# Regular Contributor

The Regular Contributor stage is where you solidify your place in the project's inner circle. You transition from someone who fixes things to someone who maintains and improves the project's velocity and quality.

**Defining characteristics**: Consistency, communication, and community citizenship.

---

## 1 Deepening Technical Contribution

Move beyond simple fixes and take on more challenging, impactful work.

### Tackle Mid-Level Issues

- **Move beyond "good first issue"**: Seek issues labeled \`bug\`, \`enhancement\`, or \`testing\`
- **Understand multiple files**: Read and comprehend larger sections of the codebase
- **Discuss before claiming**: Briefly outline your proposed solution on the issue thread to verify your approach with maintainers and reduce wasted effort

### Own a Subsystem or File

- **Choose your domain**: Identify a small but critical part (CLI interface, utility module, testing framework)
- **Become the expert**: Fix all bugs and propose improvements in your chosen area
- **Proactive monitoring**: Regularly check issues related to your subsystem and offer solutions

### Write or Improve Tests

- **Ensure quality**: Write unit tests or integration tests for all your changes
- **Prevent regressions**: Cover edge cases and common failure scenarios
- **Fill coverage gaps**: Look for areas with low test coverage and open PRs solely to add comprehensive tests (high-value contribution)

---

## 3.2 Assume Synchronization Responsibility

Your commitment earns trust, often leading to an invitation to join the organization as a collaborator or member.

### Proactive Repository Sync

- **Daily sync habit**: \`git checkout main\` → \`git pull upstream main\`
- **Fresh branches**: Always branch off the latest main to prevent merge conflicts
- **Team responsibility**: Keep your local environment in sync to help the entire team

### Participate in Pull Request Review

- **Highest form of support**: Reviewing teaches you quality standards better than just coding
- **Start with docs/tests**: Filter for unreviewed PRs and focus on documentation or test-related changes first
- **Constructive feedback**: Comment on clarity, testing, and style guide adherence
- **Example feedback**: "The logic is sound, but could we add a docstring here to explain the parameters?"

### Triage and Label Issues

- **Manage the backlog**: Review new issues and help organize them
- **Ask for clarity**: Politely request more information when issues are unclear ("What steps did you take to reproduce this bug?")
- **Apply labels**: Add appropriate labels like \`bug\`, \`feature\`, \`documentation\`, or \`needs clarification\`

---

## 3.3 Community Mentorship and Programs

Your experience becomes valuable to newcomers, and your consistency makes you eligible for major programs.

### Mentor New Explorers

- **Guide newcomers**: Help others navigate the process you just mastered
- **Monitor help channels**: Answer questions in #newcomers or #dev-help
- **Clarify terminology**: Explain concepts like PR, fork, and branch
- **Direct to resources**: Guide people to the right CONTRIBUTING.md sections

### Position for Open Source Programs

Prepare for programs like Google Summer of Code (GSoC) or Outreachy:

- **Build your track record**: Aim for 5-10 non-trivial merged PRs
- **Demonstrate commitment**: Maintain consistent communication and community participation
- **Leverage your experience**: Use mid-level issues as the basis for program proposals
- **Apply by deadline**: Ensure your contribution history is established before the application window

### Engage in Feature Discussion

- **Think strategically**: Help define the future of the project, not just fix bugs
- **Monitor discussions**: Follow GitHub Discussions tab or dedicated channels
- **Offer reasoned opinions**: Share perspectives on proposed features or refactoring efforts
- **Fresh perspective**: Your view as someone who recently learned the code is invaluable

---

## Common Pitfalls to Avoid

### The "Silent" Review

**Problem**: Only saying "looks good" without constructive feedback  
**Solution**: Be specific. Offer technical advice, check style guides, and confirm test coverage

### Project Hopping

**Problem**: Spreading yourself across 5+ projects with shallow contributions  
**Solution**: Focus on 1-2 primary projects. Consistency builds trust and leads to organization membership

### Scope Creep

**Problem**: Turning a simple bug fix into a massive PR with refactoring and new features  
**Solution**: Stay focused. Address only the claimed issue. Open separate issues and PRs for related work

---

## Goals to Graduate This Stage

✓ **Consistency**: At least one PR per month for 3-6 months, beyond simple fixes  
✓ **Reviewer Status**: Detailed, constructive feedback on at least 5 PRs from other contributors  
✓ **Org Status**: Invited to join the project organization as a collaborator or member (optional but likely)

---

## Mindset for Moving Forward

**You Are a Force Multiplier**  
Your primary value shifts from writing code to increasing the velocity of the entire project through review, triage, and mentorship.

**Mastery Through Teaching**  
When you can effectively teach a newcomer how to set up the project or explain a core concept, you have achieved mastery of that topic.

**Think Like a Maintainer**  
Start asking: "If I merge this PR, will it cause problems later?" and "Is this the best architectural decision?" This preparation leads naturally to the final stage: Maintainer / Leader.`;
