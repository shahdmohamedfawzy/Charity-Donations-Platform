// Role matrix: the single source of truth for who can do what.
// Values match what is stored as "userType" in localStorage.
export const ROLES = Object.freeze({
  DONOR: 'regular',
  TEACHER: 'teacher',
  DOCTOR: 'doctor',
  ORGANIZATION: 'org',
  ADMIN: 'admin',
});

export const PERMISSIONS = Object.freeze({
  BROWSE_REQUESTS: 'BROWSE_REQUESTS',
  DONATE: 'DONATE',
  VIEW_ORGANIZATIONS: 'VIEW_ORGANIZATIONS',
  TRACK_DONATIONS: 'TRACK_DONATIONS',
  VOLUNTEER_TEACHING: 'VOLUNTEER_TEACHING',
  VOLUNTEER_MEDICAL: 'VOLUNTEER_MEDICAL',
  READ_MESSAGES: 'READ_MESSAGES',
  RECEIVE_DRIVER_UPDATES: 'RECEIVE_DRIVER_UPDATES',
  EDIT_DONOR_PROFILE: 'EDIT_DONOR_PROFILE',
  EDIT_DOCTOR_PROFILE: 'EDIT_DOCTOR_PROFILE',

  CREATE_POSTS: 'CREATE_POSTS',
  MANAGE_OWN_POSTS: 'MANAGE_OWN_POSTS',
  REVIEW_DONATION_OFFERS: 'REVIEW_DONATION_OFFERS',
  EDIT_ORGANIZATION_PROFILE: 'EDIT_ORGANIZATION_PROFILE',

  REVIEW_ACCOUNTS: 'REVIEW_ACCOUNTS',
  REVIEW_POSTS: 'REVIEW_POSTS',
  MANAGE_USERS: 'MANAGE_USERS',
  EDIT_ADMIN_ACCOUNT: 'EDIT_ADMIN_ACCOUNT',
});

const { DONOR, TEACHER, DOCTOR, ORGANIZATION, ADMIN } = ROLES;
const P = PERMISSIONS;

// To change access, edit the roles in a row. Anything not listed is denied.
export const ROLE_MATRIX = Object.freeze({
  [P.BROWSE_REQUESTS]:           [DONOR, TEACHER, DOCTOR],
  [P.DONATE]:                    [DONOR, TEACHER, DOCTOR],
  [P.VIEW_ORGANIZATIONS]:        [DONOR, TEACHER, DOCTOR],
  [P.TRACK_DONATIONS]:           [DONOR, TEACHER, DOCTOR],
  [P.VOLUNTEER_TEACHING]:        [TEACHER],
  [P.VOLUNTEER_MEDICAL]:         [DOCTOR],
  [P.READ_MESSAGES]:             [DONOR, TEACHER, DOCTOR],
  [P.RECEIVE_DRIVER_UPDATES]:    [DONOR, TEACHER, DOCTOR],
  [P.EDIT_DONOR_PROFILE]:        [DONOR, TEACHER], // teachers have no profile page of their own yet
  [P.EDIT_DOCTOR_PROFILE]:       [DOCTOR],

  [P.CREATE_POSTS]:              [ORGANIZATION],
  [P.MANAGE_OWN_POSTS]:          [ORGANIZATION],
  [P.REVIEW_DONATION_OFFERS]:    [ORGANIZATION],
  [P.EDIT_ORGANIZATION_PROFILE]: [ORGANIZATION],

  [P.REVIEW_ACCOUNTS]:           [ADMIN],
  [P.REVIEW_POSTS]:              [ADMIN],
  [P.MANAGE_USERS]:              [ADMIN],
  [P.EDIT_ADMIN_ACCOUNT]:        [ADMIN],
});

export const ROLE_PATHS = Object.freeze({
  [DONOR]:        { home: '/landpageDonor',   profile: '/RegularProfile' },
  [TEACHER]:      { home: '/landpageteacher', profile: '/RegularProfile' },
  [DOCTOR]:       { home: '/LandpageDoctor',  profile: '/DoctorProfile' },
  [ORGANIZATION]: { home: '/OrgHome',         profile: '/AccountDetails' },
  [ADMIN]:        { home: '/AdminLand',       profile: '/Account' },
});

export const isRole = (value) => Object.values(ROLES).includes(value);

export const can = (role, permission) =>
  isRole(role) &&
  Object.prototype.hasOwnProperty.call(ROLE_MATRIX, permission) &&
  ROLE_MATRIX[permission].includes(role);
