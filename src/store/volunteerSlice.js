import { createSlice } from '@reduxjs/toolkit';

/**
 * volunteerSlice (Redux Toolkit)
 *
 * Holds the "Volunteer Passport" state that many components share:
 *  - pledged volunteer roles + total monthly hours (Home, Navbar badge, Pledge modal, Portal)
 *  - volunteer profile preferences (role, city, notes)
 *  - the Volunteer Portal login session (used by ProtectedRoute)
 *  - whether the Pledge modal is open
 *
 * createSlice automatically creates the action creators and the reducer.
 * Redux Toolkit uses Immer, so we can write "mutating" code like
 * state.pledgedActivities.push(...) and it is converted to an immutable update.
 */

export const VOLUNTEER_ROLES = [
  'Student / Youth Volunteer',
  'Corporate Mentor',
  'Medical / Health Volunteer',
  'Educator / Curriculum Designer'
];

export const PREFERRED_CITIES = [
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Jaipur',
  'Remote / Online'
];

// Default state for a first-time visitor
export const initialVolunteerState = {
  pledgedActivities: [
    {
      id: 'v-act-1',
      title: 'Weekend Remedial Reading',
      category: 'Education',
      hoursPerMonth: 8,
      location: 'Delhi Community Centre',
      iconName: 'BookOpen'
    }
  ],
  volunteerRole: 'Student / Youth Volunteer',
  preferredCity: 'Delhi NCR',
  pledgeNotes: '',
  isPledgeModalOpen: false,
  isVolunteerSignedIn: false,
  volunteerAccount: null
};

// Turns any activity object into the shape we store in the passport
function toPledge(activity) {
  return {
    id: activity.id,
    title: activity.title,
    category: activity.category || 'Child Welfare',
    hoursPerMonth: activity.hoursPerMonth || 6,
    location: activity.location || 'Local Chapter',
    iconName: activity.iconName || 'Heart'
  };
}

const volunteerSlice = createSlice({
  name: 'volunteer',
  initialState: initialVolunteerState,
  reducers: {
    // ----- Login session -----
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
    },

    // ----- Pledge modal -----
    openPledgeModal(state) {
      state.isPledgeModalOpen = true;
    },
    closePledgeModal(state) {
      state.isPledgeModalOpen = false;
    },

    // ----- Pledges -----
    addPledge(state, action) {
      const activity = action.payload;
      const alreadyPledged = state.pledgedActivities.some((item) => item.id === activity.id);
      if (!alreadyPledged) {
        state.pledgedActivities.push(toPledge(activity));
      }
    },
    removePledge(state, action) {
      const id = action.payload;
      state.pledgedActivities = state.pledgedActivities.filter((item) => item.id !== id);
    },
    togglePledge(state, action) {
      const activity = action.payload;
      const alreadyPledged = state.pledgedActivities.some((item) => item.id === activity.id);
      if (alreadyPledged) {
        state.pledgedActivities = state.pledgedActivities.filter((item) => item.id !== activity.id);
      } else {
        state.pledgedActivities.push(toPledge(activity));
      }
    },
    clearAllPledges(state) {
      state.pledgedActivities = [];
    },

    // ----- Profile (role / city / notes) -----
    setVolunteerProfile(state, action) {
      // payload is a partial object, e.g. { preferredCity: 'Mumbai' }
      Object.assign(state, action.payload);
    }
  }
});

// Action creators - used with dispatch(), e.g. dispatch(openPledgeModal())
export const {
  signInVolunteer,
  signOutVolunteer,
  openPledgeModal,
  closePledgeModal,
  addPledge,
  removePledge,
  togglePledge,
  clearAllPledges,
  setVolunteerProfile
} = volunteerSlice.actions;

// Selectors - used with useSelector(), e.g. useSelector(selectTotalHours)
export const selectVolunteer = (state) => state.volunteer;
export const selectPledgedActivities = (state) => state.volunteer.pledgedActivities;
export const selectIsSignedIn = (state) => state.volunteer.isVolunteerSignedIn;
export const selectTotalHours = (state) =>
  state.volunteer.pledgedActivities.reduce((sum, act) => sum + (act.hoursPerMonth || 0), 0);

export default volunteerSlice.reducer;
