import { createSlice } from '@reduxjs/toolkit';

/**
 * volunteerSlice (Redux Toolkit)
 *
 * Holds the Volunteer Portal login session. It is read by:
 *  - ProtectedRoute   -> blocks /volunteer-portal when signed out
 *  - VolunteerLogin   -> signs the volunteer in
 *  - VolunteerPortal  -> shows the account and signs out
 *  - Navbar           -> shows "(Active)" / "(Protected)" next to the portal link
 *
 * createSlice automatically creates the action creators and the reducer.
 * Redux Toolkit uses Immer, so we can write state.x = y and it is
 * converted to an immutable update for us.
 */

// Default state for a visitor who has not signed in
export const initialVolunteerState = {
  isVolunteerSignedIn: false,
  volunteerAccount: null
};

const volunteerSlice = createSlice({
  name: 'volunteer',
  initialState: initialVolunteerState,
  reducers: {
    signInVolunteer: {
      reducer(state, action) {
        state.isVolunteerSignedIn = true;
        state.volunteerAccount = action.payload;
      },
      // "prepare" builds the payload before the reducer runs
      // (reducers must stay pure, so the date is created here instead)
      prepare({ name, email, role }) {
        return {
          payload: {
            name: name?.trim() || 'Udaan Volunteer',
            email: email?.trim() || 'volunteer@udaanfoundation.org',
            role: role || 'Community Mentor',
            signedInAt: new Date().toISOString()
          }
        };
      }
    },
    signOutVolunteer(state) {
      state.isVolunteerSignedIn = false;
      state.volunteerAccount = null;
    }
  }
});

// Action creators - used with dispatch(), e.g. dispatch(signOutVolunteer())
export const { signInVolunteer, signOutVolunteer } = volunteerSlice.actions;

// Selectors - used with useSelector(), e.g. useSelector(selectIsSignedIn)
export const selectIsSignedIn = (state) => state.volunteer.isVolunteerSignedIn;
export const selectVolunteerAccount = (state) => state.volunteer.volunteerAccount;

export default volunteerSlice.reducer;
