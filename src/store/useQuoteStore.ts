import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { QuoteState, QuoteActions, QuoteItem, Deliverable, Project } from '@/types';
import { generateId } from '@/utils/format';

const STORAGE_KEY = 'illustrator-quote-data';

const defaultProject: Project = {
  clientName: '',
  projectName: '',
  usage: '',
  authorization: '',
  deadline: '',
  contact: '',
  contactInfo: '',
  notes: '',
};

const defaultQuoteItems: QuoteItem[] = [
  {
    id: generateId(),
    name: '草图设计',
    description: '提供3个草图方案供选择',
    unitPrice: 500,
    quantity: 1,
    category: 'sketch',
  },
  {
    id: generateId(),
    name: '线稿绘制',
    description: '精细线稿，可用于上色',
    unitPrice: 800,
    quantity: 1,
    category: 'lineart',
  },
  {
    id: generateId(),
    name: '上色渲染',
    description: '全彩插画，包含光影效果',
    unitPrice: 1500,
    quantity: 1,
    category: 'color',
  },
  {
    id: generateId(),
    name: '免费修改',
    description: '包含2轮免费修改',
    unitPrice: 0,
    quantity: 2,
    category: 'revision',
  },
];

const defaultDeliverables: Deliverable[] = [
  {
    id: generateId(),
    name: '最终插画文件',
    format: 'PSD + PNG',
    size: '3000×3000px，300DPI',
    quantity: 1,
    namingRule: '项目名_最终稿_v1.0',
    description: '含分层源文件与高清导出图',
  },
];

const useQuoteStore = create<QuoteState & QuoteActions>()(
  persist(
    (set, get) => ({
      project: defaultProject,
      quoteItems: defaultQuoteItems,
      deliverables: defaultDeliverables,
      previewMode: 'detailed',
      currency: '¥',

      setProject: (updates) =>
        set((state) => ({
          project: { ...state.project, ...updates },
        })),

      addQuoteItem: (item) =>
        set((state) => ({
          quoteItems: [
            ...state.quoteItems,
            {
              id: generateId(),
              name: item?.name || '新条目',
              description: item?.description || '',
              unitPrice: item?.unitPrice ?? 0,
              quantity: item?.quantity ?? 1,
              category: item?.category || 'other',
            },
          ],
        })),

      updateQuoteItem: (id, updates) =>
        set((state) => ({
          quoteItems: state.quoteItems.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        })),

      removeQuoteItem: (id) =>
        set((state) => ({
          quoteItems: state.quoteItems.filter((item) => item.id !== id),
        })),

      addDeliverable: (item) =>
        set((state) => ({
          deliverables: [
            ...state.deliverables,
            {
              id: generateId(),
              name: item?.name || '新交付物',
              format: item?.format || '',
              size: item?.size || '',
              quantity: item?.quantity ?? 1,
              namingRule: item?.namingRule || '',
              description: item?.description || '',
            },
          ],
        })),

      updateDeliverable: (id, updates) =>
        set((state) => ({
          deliverables: state.deliverables.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        })),

      removeDeliverable: (id) =>
        set((state) => ({
          deliverables: state.deliverables.filter((item) => item.id !== id),
        })),

      setPreviewMode: (mode) => set({ previewMode: mode }),

      setCurrency: (currency) => set({ currency }),

      saveToLocal: () => {
        const state = get();
        const data = {
          project: state.project,
          quoteItems: state.quoteItems,
          deliverables: state.deliverables,
          currency: state.currency,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      },

      loadFromLocal: () => {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
          try {
            const parsed = JSON.parse(data);
            set({
              project: parsed.project || defaultProject,
              quoteItems: parsed.quoteItems || [],
              deliverables: parsed.deliverables || [],
              currency: parsed.currency || '¥',
            });
            return true;
          } catch {
            return false;
          }
        }
        return false;
      },

      exportToFile: () => {
        const state = get();
        const data = {
          project: state.project,
          quoteItems: state.quoteItems,
          deliverables: state.deliverables,
          currency: state.currency,
          exportTime: new Date().toISOString(),
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], {
          type: 'application/json',
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const fileName = state.project.projectName || '插画报价单';
        a.download = `${fileName}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      },

      importFromFile: async (file: File) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            try {
              const text = e.target?.result as string;
              const data = JSON.parse(text);
              set({
                project: data.project || defaultProject,
                quoteItems: data.quoteItems || [],
                deliverables: data.deliverables || [],
                currency: data.currency || '¥',
              });
              resolve(true);
            } catch {
              resolve(false);
            }
          };
          reader.onerror = () => resolve(false);
          reader.readAsText(file);
        });
      },

      resetAll: () =>
        set({
          project: defaultProject,
          quoteItems: defaultQuoteItems,
          deliverables: defaultDeliverables,
          previewMode: 'detailed',
          currency: '¥',
        }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        project: state.project,
        quoteItems: state.quoteItems,
        deliverables: state.deliverables,
        currency: state.currency,
      }),
    }
  )
);

export default useQuoteStore;
