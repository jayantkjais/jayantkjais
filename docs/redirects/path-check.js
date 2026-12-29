const dynamicToken = /\*|:([A-Za-z]\w*)/gu;
const escapePattern = (value) => value.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');

export function isRequestPath(value) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//')
    && !/[?#\\\s\p{Cc}]/u.test(value);
}

/** Inspect a pathname against the supported rules in file order, without making requests. */
export function checkPath(rules, path) {
  const matches = [];
  const unmodeledLines = [];
  for (const rule of rules) {
    if (!isRequestPath(rule.source)) {
      unmodeledLines.push(rule.line);
      continue;
    }
    if (!rule.dynamic) {
      if (rule.source === path) matches.push(rule);
      continue;
    }

    // Keep at most one capture per segment so the matcher never has adjacent
    // variable-length captures fighting over the same path characters.
    const hasCombinedCaptures = rule.source.split('/').some((part) => [...part.matchAll(dynamicToken)].length > 1);
    const hasSplatNameConflict = rule.source.includes('*') && /:splat(?!\w)/u.test(rule.source);
    if (hasCombinedCaptures || hasSplatNameConflict) {
      unmodeledLines.push(rule.line);
      continue;
    }

    const names = [];
    let pattern = '^';
    let start = 0;
    for (const token of rule.source.matchAll(dynamicToken)) {
      const splat = token[0] === '*';
      pattern += escapePattern(rule.source.slice(start, token.index));
      pattern += splat ? '(.*)' : '([^/]+)';
      names.push(splat ? 'splat' : token[1]);
      start = token.index + token[0].length;
    }
    pattern += `${escapePattern(rule.source.slice(start))}$`;
    const captured = new RegExp(pattern, 'u').exec(path);
    if (!captured) continue;

    const values = new Map(names.map((name, index) => [name, captured[index + 1]]));
    const base = rule.destination.match(/^https?:\/\/[^/?#]*/iu)?.[0] ?? '';
    const destination = base + rule.destination.slice(base.length)
      .replace(/:([A-Za-z]\w*)/gu, (token, name) => values.get(name) ?? token);
    matches.push({ ...rule, destination });
  }
  return { path, matches, unmodeledLines };
}
