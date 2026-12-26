---
layout: projects
title: SourcererJBF
subtitle: A Java Build Framework for Large-Scale Compilation
order: 2
years: 2021–2024
image: /images/projects/sourcererjbf/card.png
tags: [Build Systems, Dataset, Tool]
summary: >-
  A framework that automatically compiles large Java corpora without project-specific
  instructions. It produced JAigantic, a corpus of 117K compiled GitHub projects.
team: Md Rakib Hossain Misu, Rohan Achar, Cristina V. Lopes
links:
  - label: Source code
    url: https://github.com/Mondego/SourcererJBF
papers:
  - title: "SourcererJBF: A Java Build Framework For Large-Scale Compilation"
    venue: ACM TOSEM, 2024
    doi: https://doi.org/10.1145/3635710
---

## Summary

Researchers and tool builders working on dynamic analysis, testing, automated program repair, verification and validation need large corpora of compiled, compilable and executable code. The corpora available publicly are small, not compilable, or not executable, and building one by hand takes a great deal of manual effort.

SourcererJBF (JBF, the **J**ava **B**uild **F**ramework) automatically builds a large Java code corpus without project-specific instructions or human intervention. JBF first creates an offline knowledge base by collecting external dependencies from project directories and from existing build scripts, where available. It then indexes those dependencies so they can be found quickly during compilation.

Once the corpus is built, JBF produces **JAigantic**, a compilable Java corpus containing the compiled projects, their bytecode, dependencies, a normalized build script and a build command. To evaluate JBF's effectiveness, performance and correctness, we ran it on 287K Java projects crawled from GitHub. JBF compiled 117K of them (40.82%), whereas the projects' own build scripts compiled only 72K (25.31%).

## Data

- **JAigantic**: a searchable list of 100K compiled and compilable GitHub Java projects, each linked to its GitHub repository, with its source version, basic repository statistics and the bytecode JBF produced.
- **Java-Corpus.json** (176 MB): metadata for all 287K GitHub Java projects, including links back to GitHub and versions, so that the full corpus can be downloaded and reproduced.
- **JAigantic-bytecode.tar.gz** (4.6 GB): the bytecode of all 100K compiled projects. Each project's archive contains `build/` (class files), `build.xml` (the normalized build script), `build.command`, `build-result.json` (the organized build log) and `ivy.xml`.
- **JAigantic-sample-500.tar.gz** (21 GB): the full collection is about 4.5 TB, so this is a sample of 500 projects with source, dependencies, normalized build script, build command and bytecode. Every sample project can be recompiled by running its normalized build script.

The server that hosted these downloads is offline. To request the data, email [{{ site.email }}](mailto:{{ site.email }}).

### Recompiling a project with its normalized build script

With Java and Apache Ant installed, unzip a project's archive and run its build command:

```sh
cd chibash##gluonj          # owner##repository
unzip chibash##gluonj.zip   # extract the repository source
rm -rf build                # remove existing class files
chmod +x build.command
./build.command
```

The original repository ([chibash/gluonj](https://github.com/chibash/gluonj)) uses Maven; JBF converts it into the normalized form.

## How JBF works

![Overview of the JBF approach: dependency index, FQN index and project compilation](/images/projects/sourcererjbf/approach.png)

**Project dependency index.** JBF processes each project's existing build scripts, where available, to identify external dependencies and download them. It also collects every JAR packaged in the project directories into a central JAR collection, which it uses to build a project dependency index.

![Project dependency index](/images/projects/sourcererjbf/dependency-index.png)

**FQN index.** JBF extracts every fully qualified name (FQN) from each JAR to build an index that maps each FQN to the JARs that provide it.

![FQN index](/images/projects/sourcererjbf/fqn-index.png)

**Project compilation.** Using these indices, JBF quickly resolves external dependencies while compiling. It fixes errors, creates and runs a normalized build script, and stores the build artifacts of every successfully compiled project.

![Corpus building](/images/projects/sourcererjbf/corpus-building.png)

## Features

- **Normalized build.** Every compiled project gets a build script of the same structure and type, packaged with its class files and all required dependencies. Researchers can recompile every project automatically without project-specific knowledge.
- **Controlled build.** JBF stores the output of every build, successful or failed, in a predefined structure and location.
- **Accurate.** We sampled Maven (382), Gradle (370) and Ant (368) projects built both by JBF and by their own build scripts (95% confidence level, 5% margin of error). JBF's output matched the projects' own builds 100% of the time, with the same number of class files and identical checksums.
- **Scalable.** JBF scales linearly from 1 to 100,000 projects, and corpus-building time drops as cores are added.
- **Comprehensive artifacts.** For every build, JBF provides the normalized build script, class files, dependency JARs, the build command, build statistics with the execution log, and the repository's source code.
- **Portable.** Because dependencies are included, a successful build can be recompiled on any machine with Java and Ant, even without internet access.
- **Configurable.** JBF can run only its own build, only the project's build script, or try the project's build first and fall back to JBF. The number of threads, a prebuilt FQN index and the output format and location are all configurable.
