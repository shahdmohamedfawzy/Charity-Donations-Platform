// Sample profiles. `optional` fields can be cleared.
const person = [
  { key: 'firstName', label: 'First Name', value: 'Khaled' },
  { key: 'lastName', label: 'Last Name', value: 'Amr' },
  { key: 'gender', label: 'Gender', value: 'Male' },
  { key: 'email', label: 'Email', value: 'Khaled@Gmail.com', type: 'email' },
  { key: 'phone', label: 'Contact Number', value: '0123456789', type: 'tel' },
];
const ADDRESS = 'north 90,tagmo3,new cairo,cairo';
const location = [
  { key: 'area', label: 'Area', value: 'tagmo3' },
  { key: 'governorate', label: 'Governorate', value: 'Cairo' },
  { key: 'address', label: 'Address', value: ADDRESS },
];

export const PROFILE_FIELDS = {
  donor: [...person, ...location],
  doctor: [
    ...person,
    ...location,
    { key: 'cases', label: 'Number of Cases', value: '5' },
    { key: 'clinicAddress', label: 'Clinic Address', value: ADDRESS },
    { key: 'clinicArea', label: 'Clinic Area', value: 'Shrouk' },
    { key: 'clinicGovernorate', label: 'Clinic Governorate', value: 'Cairo' },
    { key: 'specialty', label: 'Specialty', value: 'Dentist' },
    { key: 'mapLink', label: 'Google Maps Link', value: 'googlemaps.com/resala' },
  ],
  organization: [
    ...person,
    { key: 'organizationName', label: 'Organization Name', value: 'Resala' },
    { key: 'organizationType', label: 'Organization Type', value: 'Charity', optional: true },
    ...location.map((field) => ({ ...field, optional: true })),
    { key: 'mapLink', label: 'Google Maps Link', value: 'googlemaps.com/resala' },
  ],
};
