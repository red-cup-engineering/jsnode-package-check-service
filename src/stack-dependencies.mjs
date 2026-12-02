import { isBuiltin } from "node:module";

// Module identities named by Engineering's semiotic Node.js stack article.
// These observations count uses. Whether a use belongs in this package depends on its role.
const ALTERNATIVES = new Set(["zod", "ajv", "yaml", "@trpc/server", "@trpc/client", "ethers", "viem", "jose"]);
const SUPPLIERS = new Set([
  "@red-cup-engineering/metrologic",
  "@red-cup-engineering/signcell",
  "@red-cup-engineering/signchain",
  "@red-cup-engineering/signgraph",
  "@red-cup-engineering/signcraft",
  "@red-cup-engineering/typed-content",
  "@red-cup-engineering/semiotic-content-address-system",
  "@red-cup-engineering/json-engine",
  "@red-cup-engineering/json-schema-engineering-services-section",
  "@red-cup-engineering/yaml-engine",
  "@red-cup-engineering/cryptographic-computer-data-engineering-services-section",
  "@red-cup-engineering/computer-file-engineering-services-section",
]);
const NODE_MODULES = new Set(["crypto", "path", "fs"]);
const FIELDS = ["dependencies", "devDependencies", "optionalDependencies", "peerDependencies"];

function packageName(specifier) {
  return specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
}

export function stackImport(specifier) {
  const name = packageName(specifier);
  const builtin = name.replace(/^node:/u, "");
  if (NODE_MODULES.has(builtin) && isBuiltin(specifier)) return { predicate: "imports-stack-node-module", object: `node:${builtin}` };
  if (SUPPLIERS.has(name)) return { predicate: "imports-stack-supplier", object: name };
  if (isAlternative(name)) return { predicate: "imports-stack-alternative", object: name };
  return null;
}

function isAlternative(name) {
  return ALTERNATIVES.has(name) || name.startsWith("@noble/");
}

export function* declaredStackAlternatives(manifest) {
  for (const field of FIELDS) {
    const entries = manifest[field];
    if (entries === null || typeof entries !== "object" || Array.isArray(entries)) continue;
    for (const [name, specifier] of Object.entries(entries)) {
      if (typeof specifier !== "string") continue;
      // npm aliases can name a different provider than the dependency key.
      const provider = specifier.startsWith("npm:")
        ? /^npm:((?:@[a-z0-9_.-]+\/)?[a-z0-9_.-]+)(?:@.+)?$/u.exec(specifier)?.[1]
        : name;
      if (provider && isAlternative(provider)) yield { field, name, provider };
    }
  }
}
