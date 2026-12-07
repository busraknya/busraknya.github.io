---
title: "Home Lab #2: What does the VM have?"
date: "2026-11-29"
description: "Before downloading a model, I check the VM's CPU, memory and disk; which model fits depends on them."
category: "Home Lab"
tags: ["Ubuntu", "LLM", "Linux"]
series: "Home Lab"
part: 2
language: "en"
draft: true
---

<!-- A draft to show how the series and code blocks look. Fill in your own results or replace it entirely. -->

A model's weights have to fit in memory before it can run. So before downloading anything, I will check what the virtual machine actually has.

## Commands I will check

```bash
lsb_release -a   # Ubuntu version
nproc            # cores given to the VM
free -h          # total and free memory
df -h /          # free disk space
```

## Results

| Resource | Value |
| --- | --- |
| Ubuntu | — |
| Cores | — |
| Memory | — |
| Free disk | — |

<!-- Paste the command output here. -->

## Next step

- [x] Check the resources
- [ ] Pick a model that fits in memory
