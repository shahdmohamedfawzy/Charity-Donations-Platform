import { PERMISSIONS } from '../services/role-matrix.service';

const DONATE = {
  label: 'Donate',
  permission: PERMISSIONS.DONATE,
  successTitle: 'Donation Successful!!',
  successMessage: 'Thank You for your generous donation!!',
};
const volunteer = (permission) => ({
  label: 'Fulfill',
  permission,
  successTitle: 'Volunteering Confirmed!!',
  successMessage: 'Thank You for your generous volunteering!!',
});

// How each kind of request looks and what people can do with it.
// `summary` is shown on the card and `details` in the dialog, as [label, item key] pairs.
export const REQUEST_TYPES = {
  food: { action: DONATE, summary: [['Category', 'category'], ['Type', 'subcategory']] },
  stationery: { action: DONATE, summary: [['Category', 'category'], ['Type', 'subcategory']] },
  book: {
    action: DONATE,
    summary: [['Category', 'category'], ['Type', 'subcategory']],
    details: [['Language', 'language'], ['Author', 'author'], ['Summary', 'summary'], ['Edition', 'edition']],
  },
  clothes: {
    action: DONATE,
    summary: [['Category', 'category']],
    details: [['Type', 'name'], ['Age', 'age'], ['Gender', 'gender'], ['Season', 'season'], ['Material', 'material']],
  },
  toy: {
    action: DONATE,
    summary: [['Category', 'category']],
    details: [['Type', 'name'], ['Age', 'age'], ['Gender', 'gender'], ['Toy category', 'subcategory']],
  },
  medical: { action: DONATE, summary: [['Category', 'category'], ['Type', 'subcategory'], ['Use', 'use']] },
  blood: {
    action: DONATE,
    summary: [['Category', 'category'], ['Governorate', 'governorate'], ['Area', 'area']],
    details: [
      ['Hospital Name', 'name'], ['Governorate', 'governorate'], ['Area', 'area'],
      ['Name of Patient', 'patient'], ['Address', 'address'], ['Blood (RH) Type', 'bloodType'],
    ],
  },
  appointment: {
    action: volunteer(PERMISSIONS.VOLUNTEER_MEDICAL),
    summary: [['Organization Name', 'organization'], ['Governorate', 'governorate'], ['Area', 'area']],
    details: [
      ['Organization Name', 'organization'], ['Governorate', 'governorate'], ['Area', 'area'],
      ['Name of Patient', 'patient'], ['Address', 'address'], ['Age', 'age'], ['Gender', 'gender'],
      ['Weight', 'weight'], ['Medical Specialization', 'specialty'], ['Description', 'description'],
    ],
  },
  teaching: {
    action: volunteer(PERMISSIONS.VOLUNTEER_TEACHING),
    summary: [['Subject', 'subject'], ['Area', 'area'], ['Governorate', 'governorate']],
    details: [
      ['Number of students', 'students'], ['Address', 'address'], ['Subject', 'subject'],
      ['Area', 'area'], ['Governorate', 'governorate'],
    ],
  },
  organization: {
    imageHeight: 220, // logos need more room than photos
    summary: [
      ['Governorate', 'governorate'], ['Area', 'area'], ['Contact Number', 'phone'],
      ['Address', 'address'], ['Organization Type', 'organizationType'],
    ],
  },
};

export const getDetails = (item, fields = []) => fields.map(([label, key]) => [label, item[key]]);
