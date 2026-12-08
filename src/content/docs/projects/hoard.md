---
title: Hoard
description: Keep large files in Git repos on Cloudflare Artifacts, with plain git and git-lfs.
sidebar:
  order: 2
project:
  pitch: Keep large files in Git repos on Cloudflare Artifacts, using plain git and git-lfs.
  status: Experimental
  license: AGPL-3.0-or-later
  runsOn: Cloudflare Workers, Cloudflare Artifacts and R2
  repo: https://github.com/KIFFCollective/Hoard
---

Hoard lets you keep large files in Git repos hosted on [Cloudflare Artifacts](https://developers.cloudflare.com/artifacts/). You use only the normal `git` and `git-lfs` tools. There is no special client.

## What it does

Hoard is a Cloudflare Worker that sits in front of Artifacts.

This diagram shows how Git and Git LFS traffic go through Hoard to Artifacts and R2.

<pre class="mermaid">
graph LR;

subgraph Regular Git Commands;
A[Git Operations]
B[Git LFS Operations]
end;

A-->W;
B-->W;

W[Hoard Worker]

ART[Cloudflare Artifacts]
R2[Cloudflare R2]

W-->ART
W-->R2
</pre>

- Normal Git traffic passes through to Artifacts unchanged.
- Git LFS traffic is answered by Hoard, which keeps the file contents in R2.
- File contents go straight between your computer and R2. They never pass through the Worker.
- Each repo has one URL and one credential, used for both Git and LFS.
- New repos can start with a `.gitattributes` that already lists common large file types, so you do not need to run `git lfs track`.

```sh
git clone https://<hoard-host>/git/<namespace>/cheese.git
cd cheese
cp ~/renders/wheel.psd .
git add wheel.psd
git commit -m "add the wheel"
git push
```

Hoard stores no credentials. It asks Artifacts whether your own token could clone or push the repo, and answers LFS requests on that basis.

Operators manage repos and tokens through admin routes. Coding agents can manage repos through an MCP server with their own limited token.

## Status

Hoard is an experiment, and it is not finished. We are releasing it to build in public. Artifacts itself is in open beta, so do not keep data in Hoard that exists nowhere else.

You need a Cloudflare account on the Workers Paid plan, because Artifacts requires it.

## Get started

The [README](https://github.com/KIFFCollective/Hoard#readme) covers deploying Hoard, the admin routes, limits and costs. The design is in [`docs/SPEC.md`](https://github.com/KIFFCollective/Hoard/blob/main/docs/SPEC.md).
