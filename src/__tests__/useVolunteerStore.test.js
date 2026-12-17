import { describe, it, expect, beforeEach } from 'vitest';
import { useVolunteerStore } from '../store/useVolunteerStore';

describe('useVolunteerStore (Unit Tests)', () => {
  beforeEach(() => {
    localStorage.clear();
    useVolunteerStore.setState({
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
      isVolunteerSignedIn: false,
      volunteerAccount: null
    });
  });

  it('computes total pledged hours accurately', () => {
    expect(useVolunteerStore.getState().getTotalHours()).toBe(8);
  });

  it('adds and prevents duplicate pledges', () => {
    const store = useVolunteerStore.getState();
    const added = store.addPledge({
      id: 'v-act-2',
      title: 'Mobile Health Camp',
      category: 'Healthcare',
      hoursPerMonth: 6
    });
    expect(added).toBe(true);
    expect(useVolunteerStore.getState().pledgedActivities).toHaveLength(2);
    expect(useVolunteerStore.getState().getTotalHours()).toBe(14);

    const duplicate = store.addPledge({ id: 'v-act-2', title: 'Mobile Health Camp' });
    expect(duplicate).toBe(false);
  });

  it('toggles pledge addition and removal', () => {
    const store = useVolunteerStore.getState();
    const added = store.togglePledge({ id: 'v-act-3', title: 'Art Therapy', hoursPerMonth: 4 });
    expect(added).toBe(true);
    expect(useVolunteerStore.getState().isPledged('v-act-3')).toBe(true);

    const removed = useVolunteerStore.getState().togglePledge({ id: 'v-act-3' });
    expect(removed).toBe(false);
    expect(useVolunteerStore.getState().isPledged('v-act-3')).toBe(false);
  });

  it('manages volunteer authentication state for protected routes', () => {
    useVolunteerStore.getState().signInVolunteer({
      name: 'Jasmeen',
      email: 'jasmeen@udaan.org',
      role: 'Youth Lead'
    });
    expect(useVolunteerStore.getState().isVolunteerSignedIn).toBe(true);
    expect(useVolunteerStore.getState().volunteerAccount.name).toBe('Jasmeen');

    useVolunteerStore.getState().signOutVolunteer();
    expect(useVolunteerStore.getState().isVolunteerSignedIn).toBe(false);
    expect(useVolunteerStore.getState().volunteerAccount).toBeNull();
  });
});
