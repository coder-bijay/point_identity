import { type Profile } from '@/interfaces/api-response.interface';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type ProfileWithOrg = Profile & {
  orgProfile: {
    companyName: string;
    timezone: string;
    industry: string;
    countryCode: string;
  };
};

// Define the initial state
const initialState: ProfileWithOrg = {
  email: '',
  firstName: '',
  lastName: '',
  phone: '',
  timezone: '',
  orgProfile: {
    companyName: '',
    timezone: '',
    industry: '',
    countryCode: '',
  },
};

if (typeof window !== 'undefined') {
  const storedProfileJSON = localStorage.getItem('profile');
  const orgProfileJSON = localStorage.getItem('orgProfile');

  if (storedProfileJSON && orgProfileJSON) {
    const { email, firstName, lastName, phone, timezone } = JSON.parse(storedProfileJSON) as Profile;
    const orgProfile = JSON.parse(orgProfileJSON) as {
      companyName: string;
      timezone: string;
      industry: string;
      countryCode: string;
    };

    initialState.email = email;
    initialState.firstName = firstName;
    initialState.lastName = lastName;
    initialState.phone = phone;
    initialState.timezone = timezone;
    initialState.orgProfile = orgProfile;
  }
}

// Create the auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<ProfileWithOrg>) => {
      return { ...state, ...action.payload };
    },
    updateProfile: (state, action: PayloadAction<Partial<ProfileWithOrg>>) => {
      return { ...state, ...action.payload };
    },
    resetStore: () => initialState,
  },
});

// Export action creators and reducer
export const { setProfile, resetStore, updateProfile } = authSlice.actions;
export default authSlice.reducer;
