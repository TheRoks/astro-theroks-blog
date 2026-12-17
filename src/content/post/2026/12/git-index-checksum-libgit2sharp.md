---
title: "When Git’s Index Checksum Breaks LibGit2Sharp"
description: "Find out why feature.manyFiles can trigger a LibGit2Sharp checksum error and how to rewrite Git’s index without losing staged changes."
publishDate: 2026-12-17
draft: false
category: Developer Experience
tags: ["git"]
---

```text
LibGit2Sharp.LibGit2SharpException:
invalid data in index - calculated checksum does not match expected
```

Git could still read the index. The clue was at the end of the file, where every byte in the checksum field was zero. The repository had `feature.manyFiles` enabled, so Git was skipping the checksum when it wrote the index. The version of libgit2 reading it still expected a checksum it could verify.

## Restore the checksum without restaging files

From the repository root, turn off checksum skipping and rewrite the index.

```bash
git config --local index.skipHash false
git update-index --force-write-index
```

The config change takes effect the next time Git writes the index. `--force-write-index` makes that happen immediately, even when there are no pending index changes. Git carries forward the existing staged entries and index format. See [Git’s implementation of `--force-write-index`](https://github.com/git/git/blob/v2.40.0/builtin/update-index.c).

## Why `index.skipHash` can be missing from the config

The index holds the staged snapshot for the next commit. Git normally appends a checksum when it writes that snapshot. With `index.skipHash=true`, Git saves time by filling the checksum field with zeros. See [Git’s documentation for `index.skipHash`](https://git-scm.com/docs/git-config#Documentation/git-config.txt-indexskipHash).

Run this from the repository root to see where either setting is configured.

```bash
git config --show-origin --get-regexp '^(feature\.manyfiles|index\.skiphash)$'
```

You may see just one line.

```text
file:.git/config    feature.manyfiles true
```

Git lists the explicit setting here. When it writes the index, it gets `index.skipHash=true` from the defaults bundled with `feature.manyFiles`. Setting `index.skipHash=false` overrides just that default. If you also want to turn off the rest of the bundle, use `git config --local feature.manyFiles false` and keep the checksum override and rewrite steps above. See [Git’s documentation for `feature.manyFiles`](https://git-scm.com/docs/git-config#Documentation/git-config.txt-featuremanyFiles).

## Verify the fix

Run `git diff --cached` to check your staged changes, then retry the operation that raised the exception. If it still fails, check which native libgit2 version the application ships. Support for the zero-filled checksum landed in libgit2 1.8.0. See the [libgit2 compatibility fix](https://github.com/libgit2/libgit2/pull/6738).
