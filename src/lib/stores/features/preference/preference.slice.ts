import { type Locale } from '@/i18n-config';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface PreferenceType {
  lang: Locale;
}

const initialState: PreferenceType = {
  lang: 'en',
};

const preferenceSlice = createSlice({
  name: 'preference',
  initialState,
  reducers: {
    setPreference: (state, action: PayloadAction<Locale>) => {
      state.lang = action.payload;
    },
  },
});

export const { setPreference } = preferenceSlice.actions;
export default preferenceSlice.reducer;
