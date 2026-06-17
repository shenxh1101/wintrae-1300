import type { QuoteItem, Deliverable, Project, PreviewMode } from '@/types';

export const formatPrice = (price: number, currency: string = '¥'): string => {
  return `${currency}${price.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const calculateSubtotal = (item: QuoteItem): number => {
  return item.unitPrice * item.quantity;
};

export const calculateTotal = (items: QuoteItem[]): number => {
  return items.reduce((sum, item) => sum + calculateSubtotal(item), 0);
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const formatDate = (dateStr: string): string => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const generateQuoteText = (
  project: Project,
  quoteItems: QuoteItem[],
  deliverables: Deliverable[],
  mode: PreviewMode,
  currency: string
): string => {
  const lines: string[] = [];
  
  lines.push('═══════════════════════════════════');
  lines.push('           插 画 报 价 单');
  lines.push('═══════════════════════════════════');
  lines.push('');
  
  if (project.clientName) {
    lines.push(`客户名称：${project.clientName}`);
  }
  if (project.projectName) {
    lines.push(`项目名称：${project.projectName}`);
  }
  if (project.usage) {
    lines.push(`项目用途：${project.usage}`);
  }
  if (project.authorization) {
    lines.push(`授权范围：${project.authorization}`);
  }
  if (project.deadline) {
    lines.push(`截止日期：${formatDate(project.deadline)}`);
  }
  if (project.contact) {
    lines.push(`联 系 人：${project.contact}`);
  }
  if (project.contactInfo) {
    lines.push(`联系方式：${project.contactInfo}`);
  }
  
  lines.push('');
  lines.push('───────────────────────────────────');
  lines.push('              报 价 明 细');
  lines.push('───────────────────────────────────');
  lines.push('');
  
  let total = 0;
  quoteItems.forEach((item, index) => {
    const subtotal = calculateSubtotal(item);
    total += subtotal;
    lines.push(`${index + 1}. ${item.name}`);
    lines.push(`   单价：${formatPrice(item.unitPrice, currency)} × ${item.quantity}`);
    if (mode === 'detailed' && item.description) {
      lines.push(`   说明：${item.description}`);
    }
    lines.push(`   小计：${formatPrice(subtotal, currency)}`);
    lines.push('');
  });
  
  lines.push('───────────────────────────────────');
  lines.push(`总  价：${formatPrice(total, currency)}`);
  lines.push('');
  
  if (deliverables.length > 0) {
    lines.push('───────────────────────────────────');
    lines.push('             交 付 清 单');
    lines.push('───────────────────────────────────');
    lines.push('');
    
    deliverables.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.name}`);
      if (item.format) {
        lines.push(`   格式：${item.format}`);
      }
      if (item.size) {
        lines.push(`   尺寸：${item.size}`);
      }
      if (item.quantity > 0) {
        lines.push(`   数量：${item.quantity}`);
      }
      if (mode === 'detailed' && item.namingRule) {
        lines.push(`   命名：${item.namingRule}`);
      }
      if (mode === 'detailed' && item.description) {
        lines.push(`   说明：${item.description}`);
      }
      lines.push('');
    });
  }
  
  if (mode === 'detailed' && project.notes) {
    lines.push('───────────────────────────────────');
    lines.push('              备  注');
    lines.push('───────────────────────────────────');
    lines.push(project.notes);
    lines.push('');
  }
  
  lines.push('═══════════════════════════════════');
  
  return lines.join('\n');
};

export const categoryLabels: Record<string, string> = {
  sketch: '草图',
  lineart: '线稿',
  color: '上色',
  revision: '修改轮次',
  rush: '加急费',
  other: '其他',
};

export const categoryColors: Record<string, string> = {
  sketch: 'bg-amber-100 text-amber-700',
  lineart: 'bg-slate-100 text-slate-700',
  color: 'bg-rose-100 text-rose-700',
  revision: 'bg-sky-100 text-sky-700',
  rush: 'bg-red-100 text-red-700',
  other: 'bg-gray-100 text-gray-700',
};
