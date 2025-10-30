import { create } from "zustand";
import { _resumeMenuList } from "@/sections/resume/components/_resumeMenuList";
import { saveResumeSettings, getResumeSettings } from "@/actions/resumeSettings";

interface PageSize {
  label: string;
  width: number;
}

export interface PageStore {
  selectedFont: string;
  preview: boolean;
  togglePreview: () => void;
  setPreview: (value: boolean) => void;
  pageSize: PageSize;
  setSelectedFont: (resumeId: string, font: string) => void;
  setPageSize: (resumeId: string, size: PageSize) => void;
  resumeList: string[];
  setResumeList: (resumeId: string, list: string[]) => void;
  docName: string;
  setDocName: (resumeId: string, value: string) => void;
  publishedSettings?: {
    selectedFont: string;
    pageSize: PageSize;
    resumeList: string[];
    docName: string;
  };
  loadSettings: (resumeId: string) => Promise<void>;
}

const defaultState = {
  selectedFont: "Poppins",
  pageSize: { label: "A4", width: 595 },
  resumeList: _resumeMenuList,
  docName: "",
  preview: false,
  publishedSettings: {
    selectedFont: "Poppins",
    pageSize: { label: "A4", width: 595 },
    resumeList: _resumeMenuList,
    docName: "",
  },
};

const usePageSettings = create<PageStore>((set, get) => ({
  ...defaultState,

  togglePreview: () => set((state) => ({ preview: !state.preview })),
  setPreview: (value) => set({ preview: value }),

  setSelectedFont: async (resumeId, font) => {
    set({ selectedFont: font });
    await saveResumeSettings(resumeId, { ...get(), selectedFont: font });
  },

  setPageSize: async (resumeId, size) => {
    set({ pageSize: size });
    await saveResumeSettings(resumeId, { ...get(), pageSize: size });
  },

  setResumeList: async (resumeId, list) => {
    set({ resumeList: list });
    await saveResumeSettings(resumeId, { ...get(), resumeList: list });
  },

  setDocName: async (resumeId, value) => {
    set({ docName: value });
    await saveResumeSettings(resumeId, { ...get(), docName: value });
  },

  loadSettings: async (resumeId: string) => {
    const settings = await getResumeSettings(resumeId);

    if (settings) {
      set({
        selectedFont: settings.selectedFont ?? defaultState.selectedFont,
        pageSize: settings.pageSize ?? defaultState.pageSize,
        resumeList: settings.resumeList ?? defaultState.resumeList,
        docName: settings.docName ?? defaultState.docName,
        publishedSettings: settings,
      });
    }
  }
}));

export default usePageSettings;
