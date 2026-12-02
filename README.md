# JSNode package checking

<!-- 561-group-standards:badges:start -->
[![Red Cup Engineering](https://img.shields.io/badge/561%20Group-Red%20Cup%20Engineering-c0392b)](https://github.com/red-cup-engineering)
[![License: MIT](https://img.shields.io/badge/license-MIT-c0392b)](LICENSE)
[![Indigenous data: CARE](https://img.shields.io/badge/Indigenous%20data-CARE-4b6f44)](https://github.com/red-cup-engineering/.github/blob/main/GOVERNANCE.md)
[![Tips welcome](https://img.shields.io/badge/tips-welcome-d4a017)](https://github.com/561-group/.github/blob/main/TIPS.md)
<!-- 561-group-standards:badges:end -->

Observes one Node.js package directory, and the JavaScript files under it, as signcell cells `⟨subject, predicate, object⟩` whose witnesses for and against each name the file, its SHA-256 and the place in it that was read.

- `packageCells({ root, dir, source, organizations })` and `packageNameCells(root, manifests)`: name, scope, repository URL, mount and `bin`/`exports`/`main`/`files`/`scripts` target cells.
- `sourceCells({ root, path, source, packageDir })` from `./source-markers`: environment reads, absolute paths, writes, credential reads and hosts.
- `manifestRepair`, `repositoryPlan`, `importerEdits` and `dependentManifestEdits` from `./package-repairs`: exact edits for cells settled told-false, for `computer-code-engine`'s `applyExactSourceEdits`.

The `software-development measure` command composes these observations.

## Semiotic Node.js stack observations

`sourceCells` emits `imports-stack-supplier`, `imports-stack-node-module` and
`imports-stack-alternative` for the modules named in the
[semiotic Node.js stack article](https://github.com/red-cup-engineering/engineering-services-section/blob/main/content/text/documents/articles/teaching-articles/explanations/semiotic-node-js-stack.md).
It reads literal import and re-export specifiers, including literal dynamic
imports. Each import witness points to the source specifier.
`uses-typescript-source` records the source file type, and the existing
`reads-environment` observation records environment reads. `packageCells` separately
emits `declares-stack-alternative` for the named packages in the four dependency
fields, following the target name of an npm alias. Its witness identifies the
manifest field and dependency key. The requested name is source evidence.
The checker leaves package resolution and provenance to the package installation boundary.

These are observations of source use and declarations. Use package role and the
specific API to assess whether a replacement is appropriate. Computed imports,
CommonJS calls and the resolved install graph are outside these observations.

## Installed service

The development edition is distributed through the Group npm registry. Fabrication
imports `withRepositoryField` from `./manifest-field`, and Software Development
Engine uses the observed cells and exact source repairs. An observed package’s
`private` declaration remains part of its authored manifest. The original checker
reports evidence and proposed edits; its callers select which edits to apply.

Run `npm ci` and `npm run verify` in the source checkout to exercise the installed
interfaces and the Group’s package syntax checker.
