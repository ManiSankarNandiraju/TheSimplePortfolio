// What belongs to which side of the Professional / Personal switch.
// Professional is the software work in the resume; everything else is Personal.
export type Mode = 'professional' | 'personal';

const PERSONAL_SERVICES = ['Graphic Design', 'Video Editing'];
const PERSONAL_SKILLS = ['Graphic Design', 'Video Editing', 'Arduino'];
// Counts on both sides, so it appears in both graphs
const SHARED_SKILLS = ['UI/UX and Graphic Design'];

export const workMode = (category: string): Mode => (category === 'fullstack' || category === 'uiux' ? 'professional' : 'personal');
export const serviceMode = (title: string): Mode => (PERSONAL_SERVICES.includes(title) ? 'personal' : 'professional');
export const skillMode = (name: string): Mode => (PERSONAL_SKILLS.includes(name) ? 'personal' : 'professional');
export const inMode = (name: string, mode: Mode) => SHARED_SKILLS.includes(name) || skillMode(name) === mode;
// Social links that are only shown in Personal mode
const PERSONAL_SOCIAL = ['Instagram', 'YouTube', 'Behance'];
export const socialOnly = (name: string): Mode | undefined => (PERSONAL_SOCIAL.includes(name) ? 'personal' : undefined);
