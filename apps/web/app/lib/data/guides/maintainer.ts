export const maintainerContent = `# Maintainer

The Maintainer / Leader role for a multi-year veteran is less about code and more about **institutional wisdom and ensuring the project's longevity**. This stage demands strategic thinking, deep empathy, and the ability to gracefully cede control while retaining responsibility for the project's health.

---

## 1. Actionable Steps: What Exactly You Should Be Doing

### 1.1 Strategic Vision

**Action Intricacy and Detail**

- **A. Secure Architectural Integrity (The Long View)**  
  Ensure the core architecture remains sound against evolving technology trends. This requires planning major refactors or rewrites years in advance.
  - **Action:** Initiate and champion **Architecture Review Committees (ARCs)** or **RFC (Request for Comment) processes** for any fundamental change. Assess long-term technical debt and compatibility risks across multiple version cycles. Focus on stability, security, and performance bottlenecks that will impact users years down the line.

- **B. Define and Enforce Project Scope**  
  Prevent "feature creep"—the uncontrolled addition of scope that can make a project unwieldy. The veteran must be the voice of restraint and focus.
  - **Action:** Publicly document a **Scope Policy** detailing what the project _will_ and _will not_ do. Politely but firmly redirect feature requests that fall outside this scope, perhaps recommending they be built as external plugins or sibling projects.

- **C. Manage End-of-Life (EOL) Cycles**  
  Plan the responsible deprecation of old APIs, features, or entire version branches, balancing stability for long-time users with the necessity of modernization.
  - **Action:** Implement a strict **deprecation policy** (e.g., "API X will be supported for 3 major versions before removal"). Communicate EOL decisions clearly, giving users ample time (6–12 months) to migrate, often requiring custom migration guides.

---

### 1.2 Advanced Workflow Management and Quality Control

Your primary technical work is ensuring the hygiene and historical clarity of the repository.

**Action Intricacy and Detail**

- **A. Enforce Squash Merging for Clear History**  
  Maintain a clean, linear Git history where every commit to main is a complete, logically separated change.
  - **Action:** **Mandate the use of 'Squash and Merge'** for all non-trivial PRs (except perhaps long-running, multi-commit feature branches). Train contributors on how to write a clean, standardized **final commit message** that accurately summarizes the entire PR.

- **B. Utilize Draft PRs for Works-in-Progress (WIP)**  
  Standardize the use of Draft PRs to encourage early feedback, manage contributor time, and clarify work status.
  - **Action:** Instruct contributors to open a **Draft PR** as soon as work begins. This allows CI checks to start running immediately and invites early architectural review before too much work is invested. This is a critical mentorship tool to prevent wasted effort.

- **C. Manage PR Queue and Contributor Relations**  
  The veteran acts as the chief diplomat, resolving complex conflicts between code, style, and contributor effort.
  - **Action:** Prioritize reviews not just by urgency, but by **contributor status** (e.g., reviewing a First-timer's PR quickly to encourage them). When providing critical feedback, focus on **objective project standards** rather than subjective preference, and always thank the contributor for their time.

---

### 1.3 Sustainable Governance and Delegation

The greatest contribution of a long-term leader is the health of the project's governance model.

**Action Intricacy and Detail**

- **A. Formalize Governance Structure**  
  Transition from an informal leadership model to a clear, documented system of decision-making.
  - **Action:** Document the rules for becoming a maintainer, voting on major changes, resolving disputes, and removing inactive leaders. This might involve creating a **Core Team handbook** or shifting to a formal model (e.g., **Council Model**). This ensures _contributor rights_ are protected.

- **B. Succession Planning and Empowerment**  
  Actively train your replacements. A successful veteran steps back without the project collapsing.
  - **Action:** Identify promising Regular Contributors and elevate them to **subsystem maintainers** with limited merge rights. Gradually reduce your own hands-on _merging_, focusing instead on _auditing_ the quality of decisions made by the new leaders. Transfer **institutional knowledge** (e.g., why a certain legacy decision was made).

- **C. Manage Organizational Resources and Sponsorship**  
  Handle the non-code assets and financial sustainability that maintain longevity.
  - **Action:** Oversee budgeting for cloud services, domain renewals, and major infrastructure costs. If applicable, manage the project's public presence on platforms like **Open Collective** or **GitHub Sponsors**, ensuring financial transparency and securing long-term funding.

---

## 2. Common Pitfalls to Avoid for Veterans

**The "Gatekeeper" Syndrome**  
Blocking good ideas or new approaches simply because they differ from "the way we've always done it."

- **Corrective Action:** Embrace evolution. Always demand a strong rationale, but give new leaders the freedom to execute their vision. Your job is to _advise_ on risk, not _veto_ innovation.

**Lack of Documentation Transfer**  
Keeping critical knowledge (e.g., release process, historical design decisions) only in your head.

- **Corrective Action:** Document everything. Treat internal processes and historical context as the most valuable documentation. Mandate that all major design decisions be recorded in a public **Architecture Decision Record (ADR)**.

**Leadership Vacuum (Slow Burnout)**  
Gradually disengaging without formally handing over responsibilities, causing delays and confusion.

- **Corrective Action:** Be intentional about scaling back. If you need to reduce time, announce it clearly and formally hand off specific duties (like issue triage or PR merging) to delegated contributors.

---

## 3. Mindset for Moving Forward: The Steward

- **Your Code is History:** You rarely commit new code. Your time is spent on high-leverage activities: **mentoring, reviewing, and governing.**
- **Success is Redundancy:** The greatest success is building a system and a team that **no longer critically depends on your daily activity.**
- **Protect the Culture:** As the longest-serving member, you are the chief guardian of the community's established norms—its generosity, its professionalism, and its commitment to quality.`;
