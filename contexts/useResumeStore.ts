import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import isEqual from 'lodash/isEqual';
import { ResumeType } from '@/sections/resume/formSchema';
import { updateResumeById } from '@/actions/resume';

const cleanData = (data: ResumeType) => JSON.parse(JSON.stringify(data));

interface ResumeStoreState {
  resumeData: ResumeType & {userId: string} | null;
  loading: boolean;
  updateResume: (updatedResume: ResumeType, resumeId: string) => void;
  initializeResumeData: (data: ResumeType) => void;
  clearLocalStorage: () => void;
}

const useResumeStore = create<ResumeStoreState>()(
  persist(
    (set, get) => ({
      resumeData: null,
      loading: false,

      // ✅ Store initial data once from server
      initializeResumeData: (data: ResumeType) => {
        set({ resumeData: cleanData(data) });
      },

      // ✅ Only update resume if it changed
      updateResume: async (updatedResume: ResumeType, resumeId: string) => {
        const current = get().resumeData;
        if (isEqual(current, updatedResume)) return;

        const cleanedData = cleanData(updatedResume);
        set({ loading: true, resumeData: cleanedData });

        try {
          const res = await updateResumeById(resumeId, cleanedData);
          if (!res.success) {
            throw new Error(res.message || 'Failed to update resume');
          }
        } catch (error) {
          console.error('Error updating resume:', error);
        } finally {
          set({ loading: false });
        }
      },

      // ✅ Full clear
      clearLocalStorage: () => {
        set({ loading: true, resumeData: null });
        localStorage.removeItem('resume-store');
        set({ loading: false });
      },
    }),
    {
      name: 'resume-store',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useResumeStore;
