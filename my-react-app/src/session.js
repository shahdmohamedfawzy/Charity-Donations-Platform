// Where each kind of donor account lands, and where their profile lives.
// Teachers share the regular donor profile; there is no teacher-specific one yet.
const HOME_PATHS = {
  regular: '/landpageDonor',
  teacher: '/landpageteacher',
  doctor: '/LandpageDoctor',
};

export const getUserType = () => localStorage.getItem('userType');

export const getHomePath = () => HOME_PATHS[getUserType()] || '/';

export const getProfilePath = () =>
  getUserType() === 'doctor' ? '/DoctorProfile' : '/RegularProfile';

export const logOut = () => localStorage.removeItem('userType');
