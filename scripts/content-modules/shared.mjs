import fs from 'node:fs';
import path from 'node:path';

export const root = process.cwd();
export const docsRoot = path.join(root, 'docs');
export const dataDir = path.join(root, 'data');

export const brands = JSON.parse(fs.readFileSync(path.join(dataDir, 'brands.json'), 'utf8'));
export const plansData = JSON.parse(fs.readFileSync(path.join(dataDir, 'plans.json'), 'utf8'));
export const clients = JSON.parse(fs.readFileSync(path.join(dataDir, 'clients.json'), 'utf8'));
export const aiTools = JSON.parse(fs.readFileSync(path.join(dataDir, 'ai-tools.json'), 'utf8'));
export const resources = JSON.parse(fs.readFileSync(path.join(dataDir, 'resources.json'), 'utf8'));
export const sdTools = JSON.parse(fs.readFileSync(path.join(dataDir, 'short-drama-tools.json'), 'utf8'));
export const sdWorkflows = JSON.parse(fs.readFileSync(path.join(dataDir, 'short-drama-workflows.json'), 'utf8'));
export const evidenceImages = JSON.parse(fs.readFileSync(path.join(dataDir, 'evidence-images.json'), 'utf8'));
export const dataConflicts = JSON.parse(fs.readFileSync(path.join(dataDir, 'data-conflicts.json'), 'utf8'));
export const stats = JSON.parse(fs.readFileSync(path.join(dataDir, 'stats.json'), 'utf8'));
export const questions = JSON.parse(fs.readFileSync(path.join(dataDir, 'questions.json'), 'utf8'));
export const identity = JSON.parse(fs.readFileSync(path.join(root, 'PROJECT_IDENTITY.json'), 'utf8'));

export const CYCLE_ZH = {
  monthly: '月付',
  quarterly: '季付',
  half_yearly: '半年付',
  yearly: '年付',
  multi_year: '多年付',
  one_time: '一次性',
  free_or_trial: '免费 / 试用',
  unknown: '周期未标注',
};

export const TRAFFIC_CYCLE_ZH = {
  monthly_reset: '按月重置',
  yearly: '按年周期',
  one_time_total: '一次性总流量',
  daily: '每日重置',
  total: '总流量',
  unknown: '重置规则待核实',
};

export const VERIFY_ZH = {
  user_supplied: '原始资料待核验',
  vendor_reported: '服务商资料记载',
  historical: '历史记录',
  conflict: '存在资料差异',
  unknown: '状态未知',
  not_tested: '未实测',
};

export function sanitizeMdText(str) {
  if (!str) return '';
  let s = String(str);
  s = s.replace(/(https?:\/\/[^\s)）\]`”"》；;，,。]+)/g, (url) => `[官方参考入口](${url})`);
  const starCount = (s.match(/\*\*/g) || []).length;
  if (starCount % 2 !== 0) {
    s = s.replace(/\*\*/g, '');
  }
  return s;
}

export function yamlStr(str) {
  return JSON.stringify(String(str ?? '').replace(/\s+/g, ' ').trim());
}

export function writePage(relPath, fm, body) {
  const full = path.join(docsRoot, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const lines = ['---'];
  for (const [k, v] of Object.entries(fm)) {
    if (v === undefined) continue;
    if (Array.isArray(v)) {
      lines.push(`${k}:`);
      for (const item of v) {
        if (item && typeof item === 'object') {
          lines.push(`  - q: ${yamlStr(item.q)}`);
          lines.push(`    a: ${yamlStr(item.a)}`);
        } else {
          lines.push(`  - ${yamlStr(item)}`);
        }
      }
    } else if (v && typeof v === 'object') {
      lines.push(`${k}:`);
      for (const [sk, sv] of Object.entries(v)) {
        lines.push(`  ${sk}: ${typeof sv === 'boolean' || typeof sv === 'number' ? sv : yamlStr(sv)}`);
      }
    } else if (typeof v === 'boolean') {
      lines.push(`${k}: ${v}`);
    } else {
      lines.push(`${k}: ${yamlStr(v)}`);
    }
  }
  lines.push('---', '', body.trim(), '');
  fs.writeFileSync(full, lines.join('\n'), 'utf8');
}

export function renderFaqSection(faqs) {
  if (!faqs || faqs.length === 0) return '';
  return [
    '## 常见问题深度解答（FAQ）',
    '',
    ...faqs.flatMap((f) => [`### ${f.q}`, '', sanitizeMdText(f.a), '']),
  ].join('\n');
}

export function countZhChars(str) {
  return (str.match(/[\u4e00-\u9fff]/g) || []).length;
}
