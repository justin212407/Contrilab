export const gitCommands = [
  {
    category: "Basic Commands",
    commands: [
      { command: "git init", description: "Initialize a new Git repository" },
      { command: "git clone <url>", description: "Clone a repository from a remote source" },
      { command: "git status", description: "Show the working tree status" },
      { command: "git add <file>", description: "Add file contents to the index" },
      { command: "git add .", description: "Add all changes to the index" },
      { command: "git commit -m 'message'", description: "Record changes to the repository" },
      { command: "git push", description: "Update remote refs along with associated objects" },
      { command: "git pull", description: "Fetch from and integrate with another repository" },
    ],
  },
  {
    category: "Branching",
    commands: [
      { command: "git branch", description: "List, create, or delete branches" },
      { command: "git branch <name>", description: "Create a new branch" },
      { command: "git checkout <branch>", description: "Switch to a different branch" },
      { command: "git checkout -b <name>", description: "Create and switch to a new branch" },
      { command: "git merge <branch>", description: "Join two or more development histories" },
      { command: "git branch -d <name>", description: "Delete a branch" },
      { command: "git rebase <branch>", description: "Reapply commits on top of another base tip" },
      { command: "git rebase -i HEAD~n", description: "Interactive rebase for last n commits" },
    ],
  },
  {
    category: "Remote Repositories",
    commands: [
      { command: "git remote -v", description: "Show remote repositories" },
      { command: "git remote add <name> <url>", description: "Add a remote repository" },
      { command: "git fetch", description: "Download objects and refs from another repository" },
      { command: "git push origin <branch>", description: "Push branch to remote repository" },
      { command: "git pull origin <branch>", description: "Pull changes from remote branch" },
      { command: "git push --set-upstream origin <branch>", description: "Push and set upstream for new branch" },
    ],
  },
  {
    category: "History & Information",
    commands: [
      { command: "git log", description: "Show commit logs" },
      { command: "git log --oneline", description: "Show commit logs in one line format" },
      { command: "git log --graph", description: "Show commit logs with ASCII graph" },
      { command: "git diff", description: "Show changes between commits, commit and working tree, etc" },
      { command: "git diff --staged", description: "Show changes between index and last commit" },
      { command: "git show <commit>", description: "Show various types of objects" },
      { command: "git blame <file>", description: "Show what revision and author last modified each line" },
    ],
  },
  {
    category: "Undoing Changes",
    commands: [
      { command: "git reset --hard HEAD", description: "Reset working directory to last commit" },
      { command: "git reset --soft HEAD~1", description: "Undo last commit, keep changes staged" },
      { command: "git checkout -- <file>", description: "Discard changes in working directory" },
      { command: "git revert <commit>", description: "Create new commit that undoes changes" },
      { command: "git clean -fd", description: "Remove untracked files and directories" },
      { command: "git reflog", description: "Show reference logs (useful for recovery)" },
    ],
  },
  {
    category: "Stashing & Temporary Storage",
    commands: [
      { command: "git stash", description: "Stash changes in a dirty working directory" },
      { command: "git stash pop", description: "Apply stashed changes and remove from stash" },
      { command: "git stash list", description: "List all stashes" },
      { command: "git stash apply", description: "Apply stashed changes without removing from stash" },
      { command: "git stash drop", description: "Delete a specific stash" },
      { command: "git stash clear", description: "Delete all stashes" },
    ],
  },
];
