---
title: "When Git’s Index Checksum Breaks LibGit2Sharp"
description: "Find out why feature.manyFiles can trigger a LibGit2Sharp checksum error and how to rewrite Git’s index without losing staged changes."
publishDate: 2026-12-17
draft: false
category: Developer Experience
tags: ["git"]
---

`git status` can read a repository just fine while a tool using LibGit2Sharp fails with this error.

```text
LibGit2Sharp.LibGit2SharpException:
invalid data in index - calculated checksum does not match expected
```

In this case, the clue was at the end of the index file. Every byte in the checksum field was zero. Git had deliberately skipped computing the checksum, and the library reading the index expected a checksum it could verify.

## How `feature.manyFiles` skips the checksum

The index is where Git stores the staged snapshot for the next commit. When Git writes that file, it normally appends a checksum of the preceding bytes. With `index.skipHash=true`, Git fills the checksum field with zeros to save time on index writes. [Git’s documentation for `index.skipHash`](https://git-scm.com/docs/git-config#Documentation/git-config.txt-indexskipHash).

The only relevant setting in the repository’s local config was `feature.manyFiles`.

```ini
[feature]
    manyFiles = true
```

That setting changes several defaults for repositories with large working trees, including setting `index.skipHash` to true. To see which of the two settings are explicitly configured and where they come from, run this from the repository root.

```bash
git config --show-origin --get-regexp '^(feature\.manyfiles|index\.skiphash)$'
```

If the output shows `feature.manyfiles true` and no explicit `index.skiphash` value, checksum skipping can still be active. The command lists configuration entries, while Git applies the bundled default when it writes the index. [Git’s documentation for `feature.manyFiles`](https://git-scm.com/docs/git-config#Documentation/git-config.txt-featuremanyFiles).

Current Git recognizes the zero-filled field as a skipped checksum. Older libgit2 builds can compare those bytes to the computed checksum and reject the index. The fix shipped in libgit2 1.8.0. If an application still produces this error, its bundled native libgit2 version is worth checking. [libgit2’s compatibility fix](https://github.com/libgit2/libgit2/pull/6738).

## Restore the checksum without restaging files

From the repository root, set a local override and force Git to write the index again.

```bash
git config --local index.skipHash false
git update-index --force-write-index
```

The first command keeps `feature.manyFiles` enabled and overrides its checksum default. The second applies the setting to the index on disk immediately. `--force-write-index` writes the existing index even when there are no pending index changes, so there's no need to specify a different index format version. Keep the index file in place so Git can carry the staged entries forward. [Git’s implementation of `--force-write-index`](https://github.com/git/git/blob/v2.40.0/builtin/update-index.c).

If you prefer to disable the entire bundle, run the following instead. This also removes the defaults for index version 4 on newly created indexes and for the untracked cache. If `index.skipHash` is explicitly set to true in your configuration, apply the local override above as well.

```bash
git config --local feature.manyFiles false
git update-index --force-write-index
```

Run `git diff --cached` to confirm that the staged changes you expect are still there, then retry the operation that failed in LibGit2Sharp.
