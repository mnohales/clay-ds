// ── Hex palette ──────────────────────────────────────────────────────────────
export const HEX = {
  'neutral-white':'#ffffff','neutral-black':'#000000',
  'coolgray-10':'#f2f4f8','coolgray-20':'#dde1e6','coolgray-30':'#c1c7cd','coolgray-40':'#a2a9b0',
  'coolgray-50':'#878d96','coolgray-60':'#697077','coolgray-70':'#4d5358','coolgray-80':'#343a3f',
  'coolgray-90':'#21272a','coolgray-100':'#121619',
  'gray-10':'#f4f4f4','gray-20':'#e0e0e0','gray-30':'#c6c6c6','gray-40':'#a8a8a8',
  'gray-50':'#8d8d8d','gray-60':'#6f6f6f','gray-70':'#525252','gray-80':'#393939',
  'gray-90':'#262626','gray-100':'#161616',
  'red-10':'#fff1f1','red-20':'#ffd7d9','red-30':'#ffb3b8','red-40':'#ff8389',
  'red-50':'#fa4d56','red-60':'#da1e28','red-70':'#a2191f','red-80':'#750e13',
  'red-90':'#520408','red-100':'#2d0709',
  'blue-10':'#edf5ff','blue-20':'#d0e2ff','blue-30':'#a6c8ff','blue-40':'#78a9ff',
  'blue-50':'#4589ff','blue-60':'#0f62fe','blue-70':'#0043ce','blue-80':'#002d9c',
  'blue-90':'#001d6c','blue-100':'#001141',
  'orange-10':'#fff2e8','orange-20':'#ffd9be','orange-30':'#ffb784','orange-40':'#ff832b',
  'orange-50':'#eb6200','orange-60':'#ba4e00','orange-70':'#8a3800','orange-80':'#5e2900',
  'orange-90':'#3e1a00','orange-100':'#231000',
  'yellow-10':'#fcf4d6','yellow-20':'#fddc69','yellow-30':'#f1c21b','yellow-40':'#d2a106',
  'yellow-50':'#b28600','yellow-60':'#8e6a00','yellow-70':'#684e00','yellow-80':'#483700',
  'yellow-90':'#302400','yellow-100':'#1c1500',
  'green-10':'#defbe6','green-20':'#a7f0ba','green-30':'#6fdc8c','green-40':'#42be65',
  'green-50':'#24a148','green-60':'#198038','green-70':'#0e6027','green-80':'#044317',
  'green-90':'#022d0d','green-100':'#071908',
  'teal-10':'#d9fbfb','teal-20':'#9ef0f0','teal-30':'#3ddbd9','teal-40':'#08bdba',
  'teal-50':'#009d9a','teal-60':'#007d79','teal-70':'#005d5d','teal-80':'#004144',
  'teal-90':'#022b30','teal-100':'#081a1c',
  'purple-10':'#f6f2ff','purple-20':'#e8daff','purple-30':'#d4bbff','purple-40':'#be95ff',
  'purple-50':'#a56eff','purple-60':'#8a3ffc','purple-70':'#6929c4','purple-80':'#491d8b',
  'purple-90':'#31135e','purple-100':'#1c0f30',
};

// ── Semantic map ──────────────────────────────────────────────────────────────
export const SEMANTIC_MAP = { scheme: {}, light: {}, dark: {} };

// Brand primary
['10','20','30','40','50','60','70','80','90','100'].forEach(s => {
  SEMANTIC_MAP.scheme[`clay-color-brand-primary-${s}`] = `coolgray-10`;
  SEMANTIC_MAP.light[`clay-color-brand-primary-${s}`]  = `blue-${s}`;
  SEMANTIC_MAP.dark[`clay-color-brand-primary-${s}`]   = `blue-${110-parseInt(s)}`;
});

// Brand secondary
['10','20','30','40','50','60','70','80','90','100'].forEach(s => {
  SEMANTIC_MAP.scheme[`clay-color-brand-secondary-${s}`] = `coolgray-10`;
  SEMANTIC_MAP.light[`clay-color-brand-secondary-${s}`]  = `yellow-${s}`;
  SEMANTIC_MAP.dark[`clay-color-brand-secondary-${s}`]   = `yellow-${110-parseInt(s)}`;
});

// Support
const SUPPORT_MAP = { danger:'red', warning:'orange', success:'green', info:'blue' };
const SUPPORT_STEPS = {
  '':               {scheme:'coolgray-50', light_step:60, dark_step:50},
  '-hover':         {scheme:'coolgray-60', light_step:70, dark_step:40},
  '-subtle':        {scheme:'coolgray-20', light_step:10, dark_step:100},
  '-subtle-hover':  {scheme:'coolgray-30', light_step:20, dark_step:90},
  '-inverse':       {scheme:'coolgray-60', light_step:80, dark_step:30},
  '-inverse-hover': {scheme:'coolgray-70', light_step:90, dark_step:20},
};
Object.entries(SUPPORT_MAP).forEach(([name, pal]) => {
  Object.entries(SUPPORT_STEPS).forEach(([suffix, cfg]) => {
    const key = `clay-color-support-${name}${suffix}`;
    SEMANTIC_MAP.scheme[key] = cfg.scheme;
    SEMANTIC_MAP.light[key]  = `${pal}-${cfg.light_step}`;
    SEMANTIC_MAP.dark[key]   = `${pal}-${cfg.dark_step}`;
  });
});

// Background
const BG = {
  'clay-color-background':                      {s:'neutral-white', l:'neutral-white', d:'coolgray-90'},
  'clay-color-background-inverse':              {s:'coolgray-90',   l:'coolgray-90',   d:'neutral-white'},
  'clay-color-background-brand':                {s:'coolgray-60',   l:'blue-60',       d:'blue-50'},
  'clay-color-background-brand-hover':          {s:'coolgray-70',   l:'blue-70',       d:'blue-40'},
  'clay-color-background-brand-active':         {s:'coolgray-80',   l:'blue-80',       d:'blue-30'},
  'clay-color-background-brand-selected':       {s:'coolgray-60',   l:'blue-60',       d:'blue-50'},
  'clay-color-background-brand-disabled':       {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-background-input':                {s:'neutral-white', l:'coolgray-10',   d:'coolgray-80'},
  'clay-color-background-input-hover':          {s:'neutral-white', l:'coolgray-10',   d:'coolgray-70'},
  'clay-color-background-input-disabled':       {s:'coolgray-10',   l:'coolgray-10',   d:'coolgray-70'},
  'clay-color-background-neutral':              {s:'coolgray-10',   l:'coolgray-10',   d:'coolgray-80'},
  'clay-color-background-neutral-hover':        {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-background-neutral-subtle':       {s:'coolgray-10',   l:'coolgray-10',   d:'coolgray-80'},
  'clay-color-background-neutral-subtle-hover': {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-background-neutral-strong':       {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-background-neutral-strong-hover': {s:'coolgray-30',   l:'coolgray-30',   d:'coolgray-60'},
  'clay-color-background-danger':               {s:'coolgray-60',   l:'red-60',        d:'red-50'},
  'clay-color-background-danger-hover':         {s:'coolgray-70',   l:'red-70',        d:'red-40'},
};
Object.entries(BG).forEach(([k,v]) => {
  SEMANTIC_MAP.scheme[k] = v.s; SEMANTIC_MAP.light[k] = v.l; SEMANTIC_MAP.dark[k] = v.d;
});

// Accent backgrounds
export const ACCENT_PALS = ['teal','purple','red','yellow','orange','green','blue'];
ACCENT_PALS.forEach(p => {
  SEMANTIC_MAP.scheme[`clay-color-background-accent-${p}`]              = 'coolgray-20';
  SEMANTIC_MAP.light[`clay-color-background-accent-${p}`]               = `${p}-20`;
  SEMANTIC_MAP.dark[`clay-color-background-accent-${p}`]                = `${p}-80`;
  SEMANTIC_MAP.scheme[`clay-color-background-accent-${p}-hover`]        = 'coolgray-30';
  SEMANTIC_MAP.light[`clay-color-background-accent-${p}-hover`]         = `${p}-30`;
  SEMANTIC_MAP.dark[`clay-color-background-accent-${p}-hover`]          = `${p}-70`;
  SEMANTIC_MAP.scheme[`clay-color-background-accent-${p}-subtle`]       = 'coolgray-10';
  SEMANTIC_MAP.light[`clay-color-background-accent-${p}-subtle`]        = `${p}-10`;
  SEMANTIC_MAP.dark[`clay-color-background-accent-${p}-subtle`]         = `${p}-90`;
  SEMANTIC_MAP.scheme[`clay-color-background-accent-${p}-subtle-hover`] = 'coolgray-20';
  SEMANTIC_MAP.light[`clay-color-background-accent-${p}-subtle-hover`]  = `${p}-20`;
  SEMANTIC_MAP.dark[`clay-color-background-accent-${p}-subtle-hover`]   = `${p}-80`;
});

// Layer
const LAYERS = {
  'clay-color-layer-01':             {s:'coolgray-10',   l:'coolgray-10',   d:'coolgray-80'},
  'clay-color-layer-01-hover':       {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-layer-01-active':      {s:'coolgray-30',   l:'coolgray-30',   d:'coolgray-60'},
  'clay-color-layer-01-selected':    {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-layer-02':             {s:'neutral-white', l:'neutral-white', d:'coolgray-90'},
  'clay-color-layer-02-hover':       {s:'coolgray-10',   l:'coolgray-10',   d:'coolgray-80'},
  'clay-color-layer-02-active':      {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-layer-02-selected':    {s:'coolgray-10',   l:'coolgray-10',   d:'coolgray-80'},
  'clay-color-layer-03':             {s:'coolgray-10',   l:'coolgray-10',   d:'coolgray-80'},
  'clay-color-layer-03-hover':       {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-layer-03-active':      {s:'coolgray-30',   l:'coolgray-30',   d:'coolgray-60'},
  'clay-color-layer-03-selected':    {s:'coolgray-20',   l:'coolgray-20',   d:'coolgray-70'},
  'clay-color-layer-brand-01':       {s:'coolgray-10',   l:'blue-20',       d:'blue-80'},
  'clay-color-layer-brand-01-hover': {s:'coolgray-20',   l:'blue-30',       d:'blue-70'},
  'clay-color-layer-brand-02':       {s:'coolgray-10',   l:'blue-10',       d:'blue-90'},
  'clay-color-layer-brand-02-hover': {s:'coolgray-20',   l:'blue-20',       d:'blue-80'},
  'clay-color-layer-brand-03':       {s:'coolgray-10',   l:'blue-20',       d:'blue-80'},
  'clay-color-layer-brand-03-hover': {s:'coolgray-20',   l:'blue-30',       d:'blue-70'},
};
Object.entries(LAYERS).forEach(([k,v]) => {
  SEMANTIC_MAP.scheme[k] = v.s; SEMANTIC_MAP.light[k] = v.l; SEMANTIC_MAP.dark[k] = v.d;
});

// Text
const TEXT = {
  'clay-color-text-primary':            {s:'coolgray-100', l:'neutral-black', d:'coolgray-10'},
  'clay-color-text-primary-disabled':   {s:'coolgray-30',  l:'coolgray-30',   d:'coolgray-70'},
  'clay-color-text-primary-selected':   {s:'coolgray-100', l:'neutral-black', d:'coolgray-10'},
  'clay-color-text-secondary':          {s:'coolgray-70',  l:'coolgray-70',   d:'coolgray-30'},
  'clay-color-text-secondary-disabled': {s:'coolgray-30',  l:'coolgray-30',   d:'coolgray-70'},
  'clay-color-text-tertiary':           {s:'coolgray-50',  l:'coolgray-50',   d:'coolgray-50'},
  'clay-color-text-tertiary-disabled':  {s:'coolgray-30',  l:'coolgray-30',   d:'coolgray-70'},
  'clay-color-text-inverse':            {s:'neutral-white',l:'neutral-white', d:'neutral-black'},
  'clay-color-text-inverse-disabled':   {s:'coolgray-60',  l:'coolgray-60',   d:'coolgray-50'},
  'clay-color-text-brand':              {s:'coolgray-60',  l:'blue-60',       d:'blue-40'},
  'clay-color-text-brand-disabled':     {s:'coolgray-30',  l:'coolgray-30',   d:'coolgray-70'},
  'clay-color-text-on-color':           {s:'neutral-white',l:'neutral-white', d:'neutral-black'},
  'clay-color-text-on-color-disabled':  {s:'coolgray-40',  l:'coolgray-40',   d:'coolgray-60'},
  'clay-color-text-danger':             {s:'coolgray-50',  l:'red-60',        d:'red-50'},
  'clay-color-text-warning':            {s:'coolgray-50',  l:'orange-60',     d:'orange-50'},
  'clay-color-text-success':            {s:'coolgray-50',  l:'green-60',      d:'green-50'},
  'clay-color-text-info':               {s:'coolgray-50',  l:'blue-60',       d:'blue-50'},
};
Object.entries(TEXT).forEach(([k,v]) => {
  SEMANTIC_MAP.scheme[k] = v.s; SEMANTIC_MAP.light[k] = v.l; SEMANTIC_MAP.dark[k] = v.d;
});

// Border
const BORDER = {
  'clay-color-border':                 {s:'coolgray-30',l:'coolgray-20',d:'coolgray-50'},
  'clay-color-border-subtle':          {s:'coolgray-20',l:'coolgray-10',d:'coolgray-70'},
  'clay-color-border-strong':          {s:'coolgray-50',l:'coolgray-30',d:'coolgray-40'},
  'clay-color-border-inverse':         {s:'coolgray-60',l:'coolgray-60',d:'coolgray-50'},
  'clay-color-border-brand':           {s:'coolgray-60',l:'blue-60',    d:'blue-40'},
  'clay-color-border-brand-selected':  {s:'coolgray-60',l:'blue-60',    d:'blue-40'},
  'clay-color-border-brand-focus':     {s:'coolgray-70',l:'blue-60',    d:'blue-40'},
  'clay-color-border-input':           {s:'coolgray-40',l:'coolgray-40',d:'coolgray-50'},
  'clay-color-border-input-focus':     {s:'coolgray-70',l:'blue-60',    d:'blue-40'},
  'clay-color-border-input-disabled':  {s:'coolgray-20',l:'coolgray-20',d:'coolgray-70'},
  'clay-color-border-danger':          {s:'coolgray-50',l:'red-60',     d:'red-50'},
  'clay-color-border-danger-subtle':   {s:'coolgray-20',l:'red-10',     d:'red-100'},
  'clay-color-border-success':         {s:'coolgray-50',l:'green-60',   d:'green-50'},
  'clay-color-border-success-subtle':  {s:'coolgray-20',l:'green-10',   d:'green-100'},
  'clay-color-border-warning':         {s:'coolgray-50',l:'orange-60',  d:'orange-50'},
  'clay-color-border-warning-subtle':  {s:'coolgray-20',l:'orange-10',  d:'orange-100'},
  'clay-color-border-info':            {s:'coolgray-50',l:'blue-60',    d:'blue-50'},
  'clay-color-border-info-subtle':     {s:'coolgray-20',l:'blue-10',    d:'blue-100'},
};
Object.entries(BORDER).forEach(([k,v]) => {
  SEMANTIC_MAP.scheme[k] = v.s; SEMANTIC_MAP.light[k] = v.l; SEMANTIC_MAP.dark[k] = v.d;
});

// Link
const LINK = {
  'clay-color-link':                 {s:'coolgray-100',l:'blue-60',    d:'blue-40'},
  'clay-color-link-hover':           {s:'coolgray-80', l:'blue-70',    d:'blue-30'},
  'clay-color-link-pressed':         {s:'coolgray-80', l:'blue-70',    d:'blue-30'},
  'clay-color-link-focus':           {s:'coolgray-100',l:'blue-60',    d:'blue-40'},
  'clay-color-link-visited':         {s:'coolgray-60', l:'purple-60',  d:'purple-40'},
  'clay-color-link-visited-hover':   {s:'coolgray-70', l:'purple-70',  d:'purple-30'},
  'clay-color-link-visited-pressed': {s:'coolgray-70', l:'purple-70',  d:'purple-30'},
  'clay-color-link-disabled':        {s:'coolgray-30', l:'coolgray-30',d:'coolgray-70'},
};
Object.entries(LINK).forEach(([k,v]) => {
  SEMANTIC_MAP.scheme[k] = v.s; SEMANTIC_MAP.light[k] = v.l; SEMANTIC_MAP.dark[k] = v.d;
});

// Icon
const ICON = {
  'clay-color-icon':                   {s:'coolgray-80',  l:'coolgray-80',  d:'coolgray-20'},
  'clay-color-icon-disabled':          {s:'coolgray-30',  l:'coolgray-30',  d:'coolgray-70'},
  'clay-color-icon-inverse':           {s:'neutral-white',l:'neutral-white',d:'neutral-black'},
  'clay-color-icon-inverse-disabled':  {s:'coolgray-60',  l:'coolgray-60',  d:'coolgray-50'},
  'clay-color-icon-brand':             {s:'coolgray-60',  l:'blue-60',      d:'blue-40'},
  'clay-color-icon-brand-selected':    {s:'coolgray-80',  l:'blue-60',      d:'blue-40'},
  'clay-color-icon-subtle':            {s:'coolgray-50',  l:'coolgray-50',  d:'coolgray-50'},
  'clay-color-icon-subtle-disabled':   {s:'coolgray-30',  l:'coolgray-30',  d:'coolgray-70'},
  'clay-color-icon-on-color':          {s:'neutral-white',l:'neutral-white',d:'neutral-black'},
  'clay-color-icon-on-color-disabled': {s:'coolgray-40',  l:'coolgray-40',  d:'coolgray-60'},
  'clay-color-icon-danger':            {s:'coolgray-50',  l:'red-60',       d:'red-50'},
  'clay-color-icon-danger-disabled':   {s:'coolgray-30',  l:'coolgray-30',  d:'coolgray-70'},
  'clay-color-icon-warning':           {s:'coolgray-50',  l:'orange-60',    d:'orange-50'},
  'clay-color-icon-warning-disabled':  {s:'coolgray-30',  l:'coolgray-30',  d:'coolgray-70'},
  'clay-color-icon-success':           {s:'coolgray-50',  l:'green-60',     d:'green-50'},
  'clay-color-icon-success-disabled':  {s:'coolgray-30',  l:'coolgray-30',  d:'coolgray-70'},
  'clay-color-icon-info':              {s:'coolgray-50',  l:'blue-60',      d:'blue-50'},
  'clay-color-icon-info-disabled':     {s:'coolgray-30',  l:'coolgray-30',  d:'coolgray-70'},
};
Object.entries(ICON).forEach(([k,v]) => {
  SEMANTIC_MAP.scheme[k] = v.s; SEMANTIC_MAP.light[k] = v.l; SEMANTIC_MAP.dark[k] = v.d;
});

// ── WCAG calculation ──────────────────────────────────────────────────────────
function hexToRgb(hex) {
  const h = hex.replace('#','');
  return { r: parseInt(h.substring(0,2),16), g: parseInt(h.substring(2,4),16), b: parseInt(h.substring(4,6),16) };
}
function linearize(c) {
  const s = c/255;
  return s <= 0.04045 ? s/12.92 : Math.pow((s+0.055)/1.055, 2.4);
}
function luminance(rgb) {
  return 0.2126*linearize(rgb.r) + 0.7152*linearize(rgb.g) + 0.0722*linearize(rgb.b);
}
function contrast(h1, h2) {
  const l1 = luminance(hexToRgb(h1)), l2 = luminance(hexToRgb(h2));
  return (Math.max(l1,l2)+0.05) / (Math.min(l1,l2)+0.05);
}
export function wcagLevel(r) {
  if (r >= 7)   return {cls:'wAAA', label:'AAA'};
  if (r >= 4.5) return {cls:'wAA',  label:'AA'};
  if (r >= 3)   return {cls:'wAA18',label:'AA (large)'};
  return {cls:'wFail', label:'Fail'};
}

export function getHex(token, mode) {
  const palKey = token.replace('clay-palette-','').replace('clay-color-','');
  if (HEX[palKey]) return HEX[palKey];
  const ref = SEMANTIC_MAP[mode] && SEMANTIC_MAP[mode][token];
  if (ref) return HEX[ref] || null;
  return null;
}

export function makePair(desc, fgToken, bgToken, mode) {
  const fg = getHex(fgToken, mode);
  const bg = getHex(bgToken, mode);
  if (!fg || !bg) return null;
  const ratio = contrast(fg, bg);
  const level = wcagLevel(ratio);
  return { desc, fg, bg, ratio, level };
}

export function getWcagSections(mode) {
  const mp = (desc, fg, bg) => makePair(desc, fg, bg, mode);
  return {
    buttons: [
      mp('Primary: texto / fondo',           'clay-color-text-on-color',         'clay-color-background-brand'),
      mp('Primary: fondo / background',       'clay-color-background-brand',      'clay-color-background'),
      mp('Primary: fondo / layer-01',         'clay-color-background-brand',      'clay-color-layer-01'),
      mp('Primary: fondo / layer-02',         'clay-color-background-brand',      'clay-color-layer-02'),
      mp('Secondary: texto / fondo',          'clay-color-text-brand',            'clay-color-background-neutral'),
      mp('Secondary: borde / background',     'clay-color-border-brand',          'clay-color-background'),
      mp('Secondary: borde / layer-01',       'clay-color-border-brand',          'clay-color-layer-01'),
      mp('Ghost: texto / background',         'clay-color-text-secondary',        'clay-color-background'),
      mp('Ghost: borde / background',         'clay-color-border',                'clay-color-background'),
      mp('Ghost: borde / layer-01',           'clay-color-border',                'clay-color-layer-01'),
      mp('Danger: texto / fondo',             'clay-color-text-on-color',         'clay-color-background-danger'),
      mp('Danger: fondo / background',        'clay-color-background-danger',     'clay-color-background'),
      mp('Disabled: texto / fondo',           'clay-color-text-on-color-disabled','clay-color-background-brand-disabled'),
    ],
    inputs: [
      mp('Default: texto / fondo',            'clay-color-text-primary',          'clay-color-background-input'),
      mp('Default: fondo / background',       'clay-color-background-input',      'clay-color-background'),
      mp('Default: borde / background',       'clay-color-border-input',          'clay-color-background'),
      mp('Default: borde / layer-01',         'clay-color-border-input',          'clay-color-layer-01'),
      mp('Error: borde / background',         'clay-color-border-danger',         'clay-color-background'),
      mp('Error: borde / layer-01',           'clay-color-border-danger',         'clay-color-layer-01'),
      mp('Success: borde / background',       'clay-color-border-success',        'clay-color-background'),
      mp('Disabled: texto / fondo',           'clay-color-text-primary-disabled', 'clay-color-background-input-disabled'),
      mp('Disabled: borde / background',      'clay-color-border-input-disabled', 'clay-color-background'),
    ],
    alerts: [
      mp('Danger: texto / fondo subtle',      'clay-color-text-danger',           'clay-color-support-danger-subtle'),
      mp('Danger: borde / fondo subtle',      'clay-color-border-danger',         'clay-color-support-danger-subtle'),
      mp('Success: texto / fondo subtle',     'clay-color-text-success',          'clay-color-support-success-subtle'),
      mp('Success: borde / fondo subtle',     'clay-color-border-success',        'clay-color-support-success-subtle'),
      mp('Warning: texto / fondo subtle',     'clay-color-text-warning',          'clay-color-support-warning-subtle'),
      mp('Warning: borde / fondo subtle',     'clay-color-border-warning',        'clay-color-support-warning-subtle'),
      mp('Info: texto / fondo subtle',        'clay-color-text-info',             'clay-color-support-info-subtle'),
      mp('Info: borde / fondo subtle',        'clay-color-border-info',           'clay-color-support-info-subtle'),
    ],
    badges: [
      ...ACCENT_PALS.map(p => mp(`${p}: texto / subtle`,       'clay-color-text-secondary', `clay-color-background-accent-${p}-subtle`)),
      ...ACCENT_PALS.map(p => mp(`${p}: texto / subtle-hover`, 'clay-color-text-secondary', `clay-color-background-accent-${p}-subtle-hover`)),
    ],
    text: [
      mp('Primary / background',              'clay-color-text-primary',          'clay-color-background'),
      mp('Primary / layer-01',                'clay-color-text-primary',          'clay-color-layer-01'),
      mp('Primary / layer-02',                'clay-color-text-primary',          'clay-color-layer-02'),
      mp('Secondary / background',            'clay-color-text-secondary',        'clay-color-background'),
      mp('Secondary / layer-01',              'clay-color-text-secondary',        'clay-color-layer-01'),
      mp('Secondary / layer-02',              'clay-color-text-secondary',        'clay-color-layer-02'),
      mp('Tertiary / background',             'clay-color-text-tertiary',         'clay-color-background'),
      mp('Tertiary / layer-01',               'clay-color-text-tertiary',         'clay-color-layer-01'),
      mp('Brand / background',                'clay-color-text-brand',            'clay-color-background'),
      mp('Brand / layer-01',                  'clay-color-text-brand',            'clay-color-layer-01'),
      mp('Disabled / background',             'clay-color-text-primary-disabled', 'clay-color-background'),
    ],
    links: [
      mp('Default / background',              'clay-color-link',                  'clay-color-background'),
      mp('Default / layer-01',                'clay-color-link',                  'clay-color-layer-01'),
      mp('Hover / background',                'clay-color-link-hover',            'clay-color-background'),
      mp('Pressed / background',              'clay-color-link-pressed',          'clay-color-background'),
      mp('Visited / background',              'clay-color-link-visited',          'clay-color-background'),
      mp('Visited hover / background',        'clay-color-link-visited-hover',    'clay-color-background'),
      mp('Visited pressed / background',      'clay-color-link-visited-pressed',  'clay-color-background'),
      mp('Disabled / background',             'clay-color-link-disabled',         'clay-color-background'),
    ],
    layers: [
      mp('Texto secondary / background',      'clay-color-text-secondary',        'clay-color-background'),
      mp('Texto secondary / layer-01',        'clay-color-text-secondary',        'clay-color-layer-01'),
      mp('Texto secondary / layer-02',        'clay-color-text-secondary',        'clay-color-layer-02'),
      mp('Texto secondary / layer-03',        'clay-color-text-secondary',        'clay-color-layer-03'),
      mp('layer-01 / background',             'clay-color-layer-01',              'clay-color-background'),
      mp('layer-02 / layer-01',               'clay-color-layer-02',              'clay-color-layer-01'),
      mp('layer-03 / layer-02',               'clay-color-layer-03',              'clay-color-layer-02'),
    ],
    brandLayers: [
      mp('Primary / brand-layer-01',          'clay-color-text-primary',          'clay-color-layer-brand-01'),
      mp('Primary / brand-layer-02',          'clay-color-text-primary',          'clay-color-layer-brand-02'),
      mp('Primary / brand-layer-03',          'clay-color-text-primary',          'clay-color-layer-brand-03'),
      mp('Secondary / brand-layer-01',        'clay-color-text-secondary',        'clay-color-layer-brand-01'),
      mp('Secondary / brand-layer-02',        'clay-color-text-secondary',        'clay-color-layer-brand-02'),
      mp('brand-layer-01 / background',       'clay-color-layer-brand-01',        'clay-color-background'),
      mp('brand-layer-02 / background',       'clay-color-layer-brand-02',        'clay-color-background'),
    ],
    icons: [
      mp('Default / background',              'clay-color-icon',                  'clay-color-background'),
      mp('Default / layer-01',                'clay-color-icon',                  'clay-color-layer-01'),
      mp('Default / layer-02',                'clay-color-icon',                  'clay-color-layer-02'),
      mp('Brand / background',                'clay-color-icon-brand',            'clay-color-background'),
      mp('Brand / layer-01',                  'clay-color-icon-brand',            'clay-color-layer-01'),
      mp('Subtle / background',               'clay-color-icon-subtle',           'clay-color-background'),
      mp('Subtle / layer-01',                 'clay-color-icon-subtle',           'clay-color-layer-01'),
      mp('Inverse / background-inverse',      'clay-color-icon-inverse',          'clay-color-background-inverse'),
      mp('On-color / background-brand',       'clay-color-icon-on-color',         'clay-color-background-brand'),
      mp('Danger / background',               'clay-color-icon-danger',           'clay-color-background'),
      mp('Danger / support-danger-subtle',    'clay-color-icon-danger',           'clay-color-support-danger-subtle'),
      mp('Warning / background',              'clay-color-icon-warning',          'clay-color-background'),
      mp('Success / background',              'clay-color-icon-success',          'clay-color-background'),
      mp('Info / background',                 'clay-color-icon-info',             'clay-color-background'),
      mp('Disabled / background',             'clay-color-icon-disabled',         'clay-color-background'),
      mp('Disabled / layer-01',               'clay-color-icon-disabled',         'clay-color-layer-01'),
    ],
    accent: [
      ...ACCENT_PALS.map(p => mp(`accent-${p} / background`,        `clay-color-background-accent-${p}`,        'clay-color-background')),
      ...ACCENT_PALS.map(p => mp(`accent-${p}-subtle / background`,  `clay-color-background-accent-${p}-subtle`, 'clay-color-background')),
      ...ACCENT_PALS.map(p => mp(`texto / accent-${p}-subtle`,       'clay-color-text-secondary',                `clay-color-background-accent-${p}-subtle`)),
    ],
  };
}

// ── Icons ─────────────────────────────────────────────────────────────────────
export const ICONS_SVG = {
  home:      '<path d="M16 3.293L28.293 15.5H26v12H18v-8h-4v8H6v-12H3.707L16 3.293zm0-2.586L1 15.5h3v13h10v-8h4v8h10v-13h3L16 .707z"/>',
  user:      '<path d="M16 16a6 6 0 100-12 6 6 0 000 12zm0 2c-5.33 0-16 2.67-16 8v2h32v-2c0-5.33-10.67-8-16-8z"/>',
  settings:  '<path d="M27 16.76V15.24l1.92-1.68-2-3.46-2.49.9a7.23 7.23 0 00-1.31-.76L22.76 7.5h-3.51l-.36 2.74a7.22 7.22 0 00-1.31.76l-2.49-.9-2 3.46 1.92 1.68v1.52l-1.92 1.68 2 3.46 2.49-.9a7.22 7.22 0 001.31.76l.36 2.74h3.51l.36-2.74a7.23 7.23 0 001.31-.76l2.49.9 2-3.46L27 16.76zM21 19a3 3 0 110-6 3 3 0 010 6zM8 12H2v2h6v-2zM8 6H2v2h6V6zM8 18H2v2h6v-2z"/>',
  warning:   '<path d="M16 2L0 30h32L16 2zm-1 11h2v8h-2v-8zm1 12a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"/>',
  checkmark: '<path d="M13 21.2l-7-7.1-1.4 1.4 8.4 8.5 16-15.9-1.4-1.4z"/>',
  close:     '<path d="M24 9.4L22.6 8 16 14.6 9.4 8 8 9.4l6.6 6.6L8 22.6 9.4 24l6.6-6.6 6.6 6.6 1.4-1.4-6.6-6.6z"/>',
  search:    '<path d="M29 27.6L21 19.6a11 11 0 10-1.4 1.4l8 8L29 27.6zM13 22a9 9 0 110-18 9 9 0 010 18z"/>',
  info:      '<path d="M17 22v-8h-4v2h2v6h-2v2h6v-2zM16 7a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM16 2a14 14 0 100 28A14 14 0 0016 2zm0 26a12 12 0 110-24 12 12 0 010 24z"/>',
};

export const ICON_DEFS = [
  { label:'default',  token:'clay-color-icon',          bg:'var(--clay-color-background)',         icon:'home'      },
  { label:'brand',    token:'clay-color-icon-brand',    bg:'var(--clay-color-background)',         icon:'settings'  },
  { label:'subtle',   token:'clay-color-icon-subtle',   bg:'var(--clay-color-background)',         icon:'search'    },
  { label:'inverse',  token:'clay-color-icon-inverse',  bg:'var(--clay-color-background-inverse)', icon:'user'      },
  { label:'on-color', token:'clay-color-icon-on-color', bg:'var(--clay-color-background-brand)',   icon:'checkmark' },
  { label:'danger',   token:'clay-color-icon-danger',   bg:'var(--clay-color-background)',         icon:'warning'   },
  { label:'warning',  token:'clay-color-icon-warning',  bg:'var(--clay-color-background)',         icon:'warning'   },
  { label:'success',  token:'clay-color-icon-success',  bg:'var(--clay-color-background)',         icon:'checkmark' },
  { label:'info',     token:'clay-color-icon-info',     bg:'var(--clay-color-background)',         icon:'info'      },
  { label:'disabled', token:'clay-color-icon-disabled', bg:'var(--clay-color-background)',         icon:'close'     },
];

// ── Primitive palette ─────────────────────────────────────────────────────────
export const PAL_DATA = [
  { g:'Neutral', tokens:[
    {n:'clay-palette-neutral-white', ok:'oklch(1 0 0)',            hex:'#ffffff', rgb:'rgb(255,255,255)'},
    {n:'clay-palette-neutral-black', ok:'oklch(0 0 0)',            hex:'#000000', rgb:'rgb(0,0,0)'},
  ]},
  { g:'Cool Gray', tokens:[
    {n:'clay-palette-coolgray-10',  ok:'oklch(0.967 0.006 264.5)',hex:'#f2f4f8',rgb:'rgb(242,244,248)'},
    {n:'clay-palette-coolgray-20',  ok:'oklch(0.908 0.008 253.9)',hex:'#dde1e6',rgb:'rgb(221,225,230)'},
    {n:'clay-palette-coolgray-30',  ok:'oklch(0.827 0.011 248.0)',hex:'#c1c7cd',rgb:'rgb(193,199,205)'},
    {n:'clay-palette-coolgray-40',  ok:'oklch(0.731 0.013 248.0)',hex:'#a2a9b0',rgb:'rgb(162,169,176)'},
    {n:'clay-palette-coolgray-50',  ok:'oklch(0.641 0.015 258.4)',hex:'#878d96',rgb:'rgb(135,141,150)'},
    {n:'clay-palette-coolgray-60',  ok:'oklch(0.542 0.014 248.1)',hex:'#697077',rgb:'rgb(105,112,119)'},
    {n:'clay-palette-coolgray-70',  ok:'oklch(0.439 0.011 243.0)',hex:'#4d5358',rgb:'rgb(77,83,88)'},
    {n:'clay-palette-coolgray-80',  ok:'oklch(0.345 0.012 243.2)',hex:'#343a3f',rgb:'rgb(52,58,63)'},
    {n:'clay-palette-coolgray-90',  ok:'oklch(0.268 0.010 229.3)',hex:'#21272a',rgb:'rgb(33,39,42)'},
    {n:'clay-palette-coolgray-100', ok:'oklch(0.197 0.009 240.4)',hex:'#121619',rgb:'rgb(18,22,25)'},
  ]},
  { g:'Gray', tokens:[
    {n:'clay-palette-gray-10',  ok:'oklch(0.967 0 0)',hex:'#f4f4f4',rgb:'rgb(244,244,244)'},
    {n:'clay-palette-gray-20',  ok:'oklch(0.907 0 0)',hex:'#e0e0e0',rgb:'rgb(224,224,224)'},
    {n:'clay-palette-gray-30',  ok:'oklch(0.827 0 0)',hex:'#c6c6c6',rgb:'rgb(198,198,198)'},
    {n:'clay-palette-gray-40',  ok:'oklch(0.732 0 0)',hex:'#a8a8a8',rgb:'rgb(168,168,168)'},
    {n:'clay-palette-gray-50',  ok:'oklch(0.643 0 0)',hex:'#8d8d8d',rgb:'rgb(141,141,141)'},
    {n:'clay-palette-gray-60',  ok:'oklch(0.542 0 0)',hex:'#6f6f6f',rgb:'rgb(111,111,111)'},
    {n:'clay-palette-gray-70',  ok:'oklch(0.439 0 0)',hex:'#525252',rgb:'rgb(82,82,82)'},
    {n:'clay-palette-gray-80',  ok:'oklch(0.345 0 0)',hex:'#393939',rgb:'rgb(57,57,57)'},
    {n:'clay-palette-gray-90',  ok:'oklch(0.269 0 0)',hex:'#262626',rgb:'rgb(38,38,38)'},
    {n:'clay-palette-gray-100', ok:'oklch(0.200 0 0)',hex:'#161616',rgb:'rgb(22,22,22)'},
  ]},
  { g:'Red', tokens:[
    {n:'clay-palette-red-10', ok:'oklch(0.964 0.014 17.6)',hex:'#fff1f1',rgb:'rgb(255,241,241)'},
    {n:'clay-palette-red-20', ok:'oklch(0.904 0.042 17.8)',hex:'#ffd7d9',rgb:'rgb(255,215,217)'},
    {n:'clay-palette-red-30', ok:'oklch(0.820 0.075 18.2)',hex:'#ffb3b8',rgb:'rgb(255,179,184)'},
    {n:'clay-palette-red-40', ok:'oklch(0.714 0.113 18.9)',hex:'#ff8389',rgb:'rgb(255,131,137)'},
    {n:'clay-palette-red-50', ok:'oklch(0.609 0.155 20.1)',hex:'#fa4d56',rgb:'rgb(250,77,86)'},
    {n:'clay-palette-red-60', ok:'oklch(0.497 0.165 21.7)',hex:'#da1e28',rgb:'rgb(218,30,40)'},
    {n:'clay-palette-red-70', ok:'oklch(0.390 0.139 22.4)',hex:'#a2191f',rgb:'rgb(162,25,31)'},
    {n:'clay-palette-red-80', ok:'oklch(0.299 0.107 22.1)',hex:'#750e13',rgb:'rgb(117,14,19)'},
    {n:'clay-palette-red-90', ok:'oklch(0.220 0.079 21.3)',hex:'#520408',rgb:'rgb(82,4,8)'},
    {n:'clay-palette-red-100',ok:'oklch(0.148 0.048 18.6)',hex:'#2d0709',rgb:'rgb(45,7,9)'},
  ]},
  { g:'Blue', tokens:[
    {n:'clay-palette-blue-10', ok:'oklch(0.965 0.022 245.1)',hex:'#edf5ff',rgb:'rgb(237,245,255)'},
    {n:'clay-palette-blue-20', ok:'oklch(0.909 0.050 244.8)',hex:'#d0e2ff',rgb:'rgb(208,226,255)'},
    {n:'clay-palette-blue-30', ok:'oklch(0.827 0.086 244.2)',hex:'#a6c8ff',rgb:'rgb(166,200,255)'},
    {n:'clay-palette-blue-40', ok:'oklch(0.731 0.119 244.6)',hex:'#78a9ff',rgb:'rgb(120,169,255)'},
    {n:'clay-palette-blue-50', ok:'oklch(0.631 0.155 253.5)',hex:'#4589ff',rgb:'rgb(69,137,255)'},
    {n:'clay-palette-blue-60', ok:'oklch(0.514 0.214 261.2)',hex:'#0f62fe',rgb:'rgb(15,98,254)'},
    {n:'clay-palette-blue-70', ok:'oklch(0.411 0.188 263.9)',hex:'#0043ce',rgb:'rgb(0,67,206)'},
    {n:'clay-palette-blue-80', ok:'oklch(0.323 0.153 264.7)',hex:'#002d9c',rgb:'rgb(0,45,156)'},
    {n:'clay-palette-blue-90', ok:'oklch(0.237 0.111 264.9)',hex:'#001d6c',rgb:'rgb(0,29,108)'},
    {n:'clay-palette-blue-100',ok:'oklch(0.162 0.071 265.1)',hex:'#001141',rgb:'rgb(0,17,65)'},
  ]},
  { g:'Orange', tokens:[
    {n:'clay-palette-orange-10', ok:'oklch(0.965 0.022 60.2)',hex:'#fff2e8',rgb:'rgb(255,242,232)'},
    {n:'clay-palette-orange-20', ok:'oklch(0.899 0.059 55.8)',hex:'#ffd9be',rgb:'rgb(255,217,190)'},
    {n:'clay-palette-orange-30', ok:'oklch(0.816 0.103 51.3)',hex:'#ffb784',rgb:'rgb(255,183,132)'},
    {n:'clay-palette-orange-40', ok:'oklch(0.709 0.152 45.2)',hex:'#ff832b',rgb:'rgb(255,131,43)'},
    {n:'clay-palette-orange-50', ok:'oklch(0.613 0.163 40.1)',hex:'#eb6200',rgb:'rgb(235,98,0)'},
    {n:'clay-palette-orange-60', ok:'oklch(0.500 0.137 38.4)',hex:'#ba4e00',rgb:'rgb(186,78,0)'},
    {n:'clay-palette-orange-70', ok:'oklch(0.392 0.107 37.6)',hex:'#8a3800',rgb:'rgb(138,56,0)'},
    {n:'clay-palette-orange-80', ok:'oklch(0.298 0.077 36.9)',hex:'#5e2900',rgb:'rgb(94,41,0)'},
    {n:'clay-palette-orange-90', ok:'oklch(0.219 0.053 35.8)',hex:'#3e1a00',rgb:'rgb(62,26,0)'},
    {n:'clay-palette-orange-100',ok:'oklch(0.146 0.033 34.7)',hex:'#231000',rgb:'rgb(35,16,0)'},
  ]},
  { g:'Yellow', tokens:[
    {n:'clay-palette-yellow-10', ok:'oklch(0.963 0.045 98.3)',hex:'#fcf4d6',rgb:'rgb(252,244,214)'},
    {n:'clay-palette-yellow-20', ok:'oklch(0.893 0.125 93.8)',hex:'#fddc69',rgb:'rgb(253,220,105)'},
    {n:'clay-palette-yellow-30', ok:'oklch(0.829 0.159 88.5)',hex:'#f1c21b',rgb:'rgb(241,194,27)'},
    {n:'clay-palette-yellow-40', ok:'oklch(0.714 0.148 80.2)',hex:'#d2a106',rgb:'rgb(210,161,6)'},
    {n:'clay-palette-yellow-50', ok:'oklch(0.613 0.131 74.8)',hex:'#b28600',rgb:'rgb(178,134,0)'},
    {n:'clay-palette-yellow-60', ok:'oklch(0.503 0.107 69.4)',hex:'#8e6a00',rgb:'rgb(142,106,0)'},
    {n:'clay-palette-yellow-70', ok:'oklch(0.392 0.082 64.1)',hex:'#684e00',rgb:'rgb(104,78,0)'},
    {n:'clay-palette-yellow-80', ok:'oklch(0.297 0.059 58.3)',hex:'#483700',rgb:'rgb(72,55,0)'},
    {n:'clay-palette-yellow-90', ok:'oklch(0.217 0.040 53.2)',hex:'#302400',rgb:'rgb(48,36,0)'},
    {n:'clay-palette-yellow-100',ok:'oklch(0.146 0.024 47.8)',hex:'#1c1500',rgb:'rgb(28,21,0)'},
  ]},
  { g:'Green', tokens:[
    {n:'clay-palette-green-10', ok:'oklch(0.963 0.056 155.4)',hex:'#defbe6',rgb:'rgb(222,251,230)'},
    {n:'clay-palette-green-20', ok:'oklch(0.907 0.104 152.7)',hex:'#a7f0ba',rgb:'rgb(167,240,186)'},
    {n:'clay-palette-green-30', ok:'oklch(0.832 0.139 148.9)',hex:'#6fdc8c',rgb:'rgb(111,220,140)'},
    {n:'clay-palette-green-40', ok:'oklch(0.733 0.152 147.2)',hex:'#42be65',rgb:'rgb(66,190,101)'},
    {n:'clay-palette-green-50', ok:'oklch(0.625 0.143 146.1)',hex:'#24a148',rgb:'rgb(36,161,72)'},
    {n:'clay-palette-green-60', ok:'oklch(0.516 0.119 145.3)',hex:'#198038',rgb:'rgb(25,128,56)'},
    {n:'clay-palette-green-70', ok:'oklch(0.407 0.095 145.1)',hex:'#0e6027',rgb:'rgb(14,96,39)'},
    {n:'clay-palette-green-80', ok:'oklch(0.302 0.068 145.0)',hex:'#044317',rgb:'rgb(4,67,23)'},
    {n:'clay-palette-green-90', ok:'oklch(0.218 0.046 144.9)',hex:'#022d0d',rgb:'rgb(2,45,13)'},
    {n:'clay-palette-green-100',ok:'oklch(0.146 0.027 145.2)',hex:'#071908',rgb:'rgb(7,25,8)'},
  ]},
  { g:'Teal', tokens:[
    {n:'clay-palette-teal-10', ok:'oklch(0.963 0.052 191.4)',hex:'#d9fbfb',rgb:'rgb(217,251,251)'},
    {n:'clay-palette-teal-20', ok:'oklch(0.904 0.090 189.7)',hex:'#9ef0f0',rgb:'rgb(158,240,240)'},
    {n:'clay-palette-teal-30', ok:'oklch(0.827 0.122 188.1)',hex:'#3ddbd9',rgb:'rgb(61,219,217)'},
    {n:'clay-palette-teal-40', ok:'oklch(0.727 0.122 188.5)',hex:'#08bdba',rgb:'rgb(8,189,186)'},
    {n:'clay-palette-teal-50', ok:'oklch(0.620 0.104 188.9)',hex:'#009d9a',rgb:'rgb(0,157,154)'},
    {n:'clay-palette-teal-60', ok:'oklch(0.510 0.085 189.4)',hex:'#007d79',rgb:'rgb(0,125,121)'},
    {n:'clay-palette-teal-70', ok:'oklch(0.402 0.066 189.8)',hex:'#005d5d',rgb:'rgb(0,93,93)'},
    {n:'clay-palette-teal-80', ok:'oklch(0.304 0.047 193.1)',hex:'#004144',rgb:'rgb(0,65,68)'},
    {n:'clay-palette-teal-90', ok:'oklch(0.220 0.032 198.4)',hex:'#022b30',rgb:'rgb(2,43,48)'},
    {n:'clay-palette-teal-100',ok:'oklch(0.148 0.019 200.7)',hex:'#081a1c',rgb:'rgb(8,26,28)'},
  ]},
  { g:'Purple', tokens:[
    {n:'clay-palette-purple-10', ok:'oklch(0.964 0.024 308.4)',hex:'#f6f2ff',rgb:'rgb(246,242,255)'},
    {n:'clay-palette-purple-20', ok:'oklch(0.903 0.060 307.9)',hex:'#e8daff',rgb:'rgb(232,218,255)'},
    {n:'clay-palette-purple-30', ok:'oklch(0.822 0.103 306.8)',hex:'#d4bbff',rgb:'rgb(212,187,255)'},
    {n:'clay-palette-purple-40', ok:'oklch(0.729 0.143 305.4)',hex:'#be95ff',rgb:'rgb(190,149,255)'},
    {n:'clay-palette-purple-50', ok:'oklch(0.625 0.177 301.8)',hex:'#a56eff',rgb:'rgb(165,110,255)'},
    {n:'clay-palette-purple-60', ok:'oklch(0.513 0.205 296.7)',hex:'#8a3ffc',rgb:'rgb(138,63,252)'},
    {n:'clay-palette-purple-70', ok:'oklch(0.404 0.174 291.9)',hex:'#6929c4',rgb:'rgb(105,41,196)'},
    {n:'clay-palette-purple-80', ok:'oklch(0.309 0.133 289.4)',hex:'#491d8b',rgb:'rgb(73,29,139)'},
    {n:'clay-palette-purple-90', ok:'oklch(0.223 0.093 288.1)',hex:'#31135e',rgb:'rgb(49,19,94)'},
    {n:'clay-palette-purple-100',ok:'oklch(0.148 0.054 286.7)',hex:'#1c0f30',rgb:'rgb(28,15,48)'},
  ]},
];

export const CHART_H = [60, 45, 75, 35, 55, 65, 50];
