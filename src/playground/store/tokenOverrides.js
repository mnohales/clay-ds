const overrides = {};

export function setOverride(token, value) {
  overrides[token] = value;
}

export function clearOverrides() {
  Object.keys(overrides).forEach(k => delete overrides[k]);
}

export function getOverrides() {
  return { ...overrides };
}

export function hasOverrides() {
  return Object.keys(overrides).length > 0;
}

export function exportPatch() {
  const blob = new Blob([JSON.stringify(overrides, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tokens-patch.json';
  a.click();
  URL.revokeObjectURL(url);
}
