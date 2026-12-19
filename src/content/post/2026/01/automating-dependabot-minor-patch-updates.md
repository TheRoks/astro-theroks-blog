---
title: "Dependabot Auto-Merge for Minor and Patch Updates"
description: "Set up Dependabot auto-merge with GitHub Actions for minor and patch updates. Keep major updates in review and require CI checks before merging."
excerpt: "Use a GitHub Actions workflow to enable auto-merge for Dependabot minor and patch updates once required checks pass, and review major updates manually."
path: "/automating-dependabot-minor-patch-updates/"
publishDate: 2026-01-17
updateDate: 2026-12-19
category: DevOps
tags:
  - GitHub Actions
  - Dependabot
  - Automation
  - DevOps
author: Stefan Roks
---

To enable Dependabot auto-merge for minor and patch updates, save this workflow as `.github/workflows/dependabot-automerge.yml`. It reads each Dependabot pull request’s version change and lets GitHub merge eligible updates once the branch’s requirements are met.

```yaml
name: Dependabot auto-merge

on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]

jobs:
  automerge:
    if: github.event.pull_request.user.login == 'dependabot[bot]'
    runs-on: ubuntu-latest
    permissions:
      contents: write
      pull-requests: write
    steps:
      - name: Read Dependabot update metadata
        id: metadata
        uses: dependabot/fetch-metadata@25dd0e34f4fe68f24cc83900b1fe3fe149efef98 # v3.1.0

      - name: Enable auto-merge for minor and patch updates
        if: >-
          steps.metadata.outputs.update-type == 'version-update:semver-minor' ||
          steps.metadata.outputs.update-type == 'version-update:semver-patch'
        run: gh pr merge --auto --squash "$PR_URL"
        env:
          GH_TOKEN: ${{ github.token }}
          PR_URL: ${{ github.event.pull_request.html_url }}
```

Major updates stay open for manual review because the merge step only accepts the minor and patch values. For grouped updates, `fetch-metadata` reports the highest SemVer change, so a group with a major update also stays open. GitHub still enforces the target branch’s required checks and approvals for eligible pull requests.

## Requirements

- Enable Dependabot and GitHub Actions in the repository.
- In the repository’s pull request settings, enable **Allow auto-merge** and **Allow squash merging**.
- Configure required CI checks on the target branch and make sure they run on Dependabot pull requests.
- Use this workflow for a target branch without a merge queue. A merge queue needs a separate token with merge permissions. See [GitHub’s Dependabot auto-merge setup](https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/automate-dependabot-with-actions#enabling-automerge-on-a-pull-request).

## The catch: “safe” updates are only safe with good checks

Minor and patch updates are _usually_ non-breaking, but upstream SemVer discipline varies. If your tests are weak or your branch protection is lax, auto-merge just accelerates the wrong failure mode. The fix is to keep the scope narrow and let required checks be the gate.

## Options for auto-merging dependency updates

There are two main approaches to automating Dependabot merges. The first uses Dependabot's built-in merge commands. The second uses GitHub Actions with conditional logic based on update type.

### Option 1: Dependabot auto-merge (built-in)

See the GitHub documentation on managing Dependabot pull requests (including merge commands): [Managing pull requests for dependency updates](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/managing-pull-requests-for-dependency-updates).

This option does not filter by update type on its own. If you enable auto-merge or issue merge commands on major updates, those majors can merge too unless you explicitly block them.

#### How auto-merge actually works

Auto-merge is a pull request feature, not a Dependabot feature. There are two ways it gets triggered:

- You enable auto-merge on the PR (manual action or workflow).
- You use a Dependabot comment command to request a merge.

Here is the command Dependabot supports on its own pull requests:

```text
@dependabot merge
```

Either path still requires required checks and branch protections to pass. The command is not fully automatic on its own because it requires a human or automation to post it. That is why workflows often enable auto-merge via the GitHub CLI, then let checks gate the actual merge.

#### Why you may not want auto-merge

Auto-merge trades review time for faster drift correction. That is fine if your dependency updates are low risk and your checks are strong, but it is a bad fit in a few common cases:

- Your CI does not cover integration edges or production config
- You have a history of ecosystem breakage despite SemVer
- You rely on manual QA or release windows

In those cases, keep auto-merge disabled and treat Dependabot as a queue, not a conveyor belt.

**Tradeoffs:**

Pros:

- Minimal setup (no workflow files needed)
- Tight integration with Dependabot metadata
- Works with comment commands for manual control

Cons:

- No built-in filtering by update type (major vs minor)
- Limited control over conditional logic and labeling
- Harder to extend for organization-wide policies

### Option 2: GitHub Actions + `dependabot/fetch-metadata`

This approach uses a workflow that runs on every Dependabot PR, checks the update type, and conditionally enables auto-merge only for minor and patch updates.

**Tradeoffs:**

Pros:

- Precise control over update types (can block major)
- Easy to add labels, comments, and custom rules
- Scales across organization with shared workflows

Cons:

- Requires workflow maintenance
- Needs deliberate permissions configuration
- Adds complexity to repository setup

## Implementation

The following steps implement Option 2 (GitHub Actions with conditional logic). This approach gives you granular control over which updates get auto-merged.

### Step 1: Configure Dependabot update cadence

Create `.github/dependabot.yml` so you control the update frequency and keep PR volume predictable.

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 10
```

### Step 2: Auto-merge minor and patch updates in Actions

Add the workflow above and let it run on a Dependabot patch or minor pull request. Open the **Actions** tab to confirm that the merge step ran. If required checks are still pending, the pull request should show auto-merge enabled. On a major update, check that GitHub Actions skipped the merge step and the pull request stayed open for review.

## Summary

Auto-merge only works if your checks are a real gate, not a suggestion. Without a strong CI pipeline and branch protections, automation accelerates failures instead of reducing toil.

Use Option 1 if you want minimal setup and you are comfortable with GitHub's built-in controls and manual merge commands. Use Option 2 if you need policy-level control, automated filtering by update type, or organization-wide consistency.

Start with patch updates only. Validate your signal for a few weeks, then expand to minor once you trust your check coverage.
