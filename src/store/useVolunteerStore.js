import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * useVolunteerStore
 * 
 * Demonstrates:
 * - Zustand for lightweight, reactive global client state management
 * - State architecture: Global vs Local State
 * - Redux/Zustand pattern with atomic state selectors and actions
 * - Middleware: LocalStorage synchronization via `persist`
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

export const useVolunteerStore = create(
  persist(
    (set, get) => ({
      // State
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

      // Lightweight Volunteer Session Auth (for ProtectedRoute Demo)
      isVolunteerSignedIn: false,
      volunteerAccount: null,

      // Auth Actions
      signInVolunteer: ({ name, email, role }) => {
        set({
          isVolunteerSignedIn: true,
          volunteerAccount: {
            name: name?.trim() || 'Udaan Volunteer',
            email: email?.trim() || 'volunteer@udaanfoundation.org',
            role: role || 'Community Mentor',
            signedInAt: new Date().toISOString()
          }
        });
      },

      signOutVolunteer: () => {
        set({
          isVolunteerSignedIn: false,
          volunteerAccount: null
        });
      },

      // Actions
      openPledgeModal: () => set({ isPledgeModalOpen: true }),
      closePledgeModal: () => set({ isPledgeModalOpen: false }),

      addPledge: (activity) => {
        const current = get().pledgedActivities;
        if (!current.some((item) => item.id === activity.id)) {
          set({
            pledgedActivities: [
              ...current,
              {
                id: activity.id,
                title: activity.title,
                category: activity.category || 'Child Welfare',
                hoursPerMonth: activity.hoursPerMonth || 6,
                location: activity.location || 'Local Chapter',
                iconName: activity.iconName || 'Heart'
              }
            ]
          });
          return true; // Successfully added
        }
        return false; // Already pledged
      },

      removePledge: (id) => {
        set({
          pledgedActivities: get().pledgedActivities.filter((item) => item.id !== id)
        });
      },

      togglePledge: (activity) => {
        const isAlreadyPledged = get().pledgedActivities.some((i) => i.id === activity.id);
        if (isAlreadyPledged) {
          get().removePledge(activity.id);
          return false;
        } else {
          get().addPledge(activity);
          return true;
        }
      },

      isPledged: (id) => {
        return get().pledgedActivities.some((item) => item.id === id);
      },

      setVolunteerProfile: (profile) => {
        set((state) => ({ ...state, ...profile }));
      },

      clearAllPledges: () => {
        set({ pledgedActivities: [] });
      },

      // Computed getter helper
      getTotalHours: () => {
        return get().pledgedActivities.reduce((sum, act) => sum + (act.hoursPerMonth || 0), 0);
      }
    }),
    {
      name: 'udaan_volunteer_store',
      partialize: (state) => ({
        pledgedActivities: state.pledgedActivities,
        volunteerRole: state.volunteerRole,
        preferredCity: state.preferredCity,
        pledgeNotes: state.pledgeNotes,
        isVolunteerSignedIn: state.isVolunteerSignedIn,
        volunteerAccount: state.volunteerAccount
      })
    }
  )
);
