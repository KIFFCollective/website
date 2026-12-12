---
title: Hoard
description: Keep large files in Git repos on Cloudflare Artifacts, with plain git and git-lfs.
sidebar:
  order: 2
project:
  pitch: Keep large files in Git repos on Cloudflare Artifacts, using plain git and git-lfs.
  status: Experimental
  license: AGPL-3.0-or-later
  runsOn: Cloudflare Workers, Artifacts, R2, D1 and Containers (Workers Paid)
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
B-. File contents .->R2
</pre>

- Normal Git traffic passes through to Artifacts unchanged.
- Git LFS traffic is answered by Hoard, which keeps the file contents in R2.
- File contents go straight between your computer and R2. They never pass through the Worker.
- Each repo has one URL and one credential, used for both Git and LFS.
- If the operator sets up a template repo, new repos start with a `.gitattributes` that lists common large file types, so you do not need to run `git lfs track`.
- A weekly job finds large files that no branch or tag uses any more. By default it only reports them. When the operator turns removal on, they are kept in a trash area for 30 days.

```sh
git clone https://<hoard-host>/git/<namespace>/cheese.git
cd cheese
cp ~/renders/wheel.psd .
git add wheel.psd
git commit -m "add the wheel"
git push
```

Hoard stores no credentials. It asks Artifacts whether your own token could clone or push the repo, and answers LFS requests on that basis.

Operators create, fork and delete repos and manage tokens through admin routes. Coding agents can do much of this through an MCP server with their own limited token, but they cannot delete repos.

## Status

Hoard is an experiment. It is not finished, and we are not sure we will finish it. We are releasing it to build in public. Artifacts itself is in open beta, so do not keep data in Hoard that exists nowhere else.

You need a Cloudflare account on the Workers Paid plan, because Artifacts and Containers require it. To deploy your own copy you also need Docker once, to build the image for the weekly cleanup job.

## Get started

The [README](https://github.com/KIFFCollective/Hoard#readme) covers deploying Hoard, the admin routes, limits and costs. The design is in [`docs/SPEC.md`](https://github.com/KIFFCollective/Hoard/blob/main/docs/SPEC.md).
