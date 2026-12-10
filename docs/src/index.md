---
layout: home
title: 'xGlob'
titleTemplate: 'Fast glob matching for any JavaScript engine'
hero:
  name: 'xGlob'
  text: 'Globs compiled once, matched fast'
  tagline: Compile glob patterns into anchored regular expressions and match paths against include and exclude sets, in a browser, Deno, Bun, Node.js, or any other JavaScript engine.
  actions:
    - theme: brand
      text: Get Started
      link: /guide
    - theme: alt
      text: Pattern Syntax
      link: /patterns
    - theme: alt
      text: View on GitHub
      link: https://github.com/remotex-labs/xGlob
  image:
    src: /logo.png
    alt: 'xGlob logo'
features:
  - icon: ⚡
    title: Compiled once
    details: A whole set of patterns becomes one anchored RegExp, so a match is a single regex test, faster than picomatch.
  - icon: 🧩
    title: Full syntax
    details: '*, ?, **, character classes, braces, and the extglobs @(), ?(), *(), +(), and !().'
  - icon: 🙈
    title: Dotfile rules
    details: Wildcards skip names that start with a dot unless the pattern spells the dot out, or dot is set.
  - icon: 🚫
    title: Include and exclude
    details: A leading ! excludes, and a set of only exclusions matches everything else.
  - icon: 🌍
    title: Any engine
    details: The matcher imports nothing, so it runs in a browser, Deno, Bun, Node.js, or a remote runner. The file walk lives in its own Node.js entry.
  - icon: ✅
    title: Checked against the references
    details: Tested on more than 750,000 pattern and path pairs against picomatch and minimatch, with bash deciding where they disagree.
  - icon: 🪶
    title: Small
    details: About 3.4 KB minified, with no dependencies.
---
