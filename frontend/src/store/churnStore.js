
import { create } from "zustand";

const useChurnStore = create((set) => ({
  data: null,
  loading: false,
  error: null,
  source: "Existing CSV",

  setData: (data) => set({ data }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setSource: (source) => set({ source }),

  reset: () =>
    set({
      data: null,
      error: null,
      loading: false,
      source: "Existing CSV",
    }),
}));

export default useChurnStore;
