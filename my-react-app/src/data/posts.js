// Sample posts created by organizations. `kind` matches an entry in components/posts/postTypes.js.
import apples from '../assets/images/Apples.webp';
import appointment from '../assets/images/MedApp.jpeg';
import blood from '../assets/images/Blood.jpg';
import car from '../assets/images/bmw.jpg';
import croissants from '../assets/images/Croissants.webp';
import doll from '../assets/images/girlbaby.jpg';
import englishBook from '../assets/images/englishbook.webp';
import panadol from '../assets/images/panadol.webp';
import pens from '../assets/images/pens.webp';
import session from '../assets/images/Session.jpeg';
import shirt from '../assets/images/shirt.jpg';
import stethoscope from '../assets/images/sama3at2.webp';
import sweatpants from '../assets/images/IMG10.jpg';

export const posts = [
  { id: 1, kind: 'clothes', type: 'T-shirt', season: 'Summer', gender: 'Woman', size: 'XL', ageRange: 'Above 18', material: 'Cotton', quantity: 60, donated: 1, image: shirt },
  { id: 2, kind: 'clothes', type: 'Sweatpants', season: 'Winter', gender: 'Male', size: 'M', ageRange: '12 to 18', material: 'Cotton', quantity: 100, donated: 1, image: sweatpants },
  { id: 3, kind: 'food', type: 'Fruit', item: 'Apple', quantity: 40, unit: 'KG', donated: 2, image: apples },
  { id: 4, kind: 'food', type: 'Baked goods', item: 'Croissants', quantity: 55, donated: 55, image: croissants },
  {
    id: 5, kind: 'book', title: 'The Boy Who Harnessed the Wind', author: 'William Kamkwamba and Bryan Mealer',
    language: 'English', edition: 'Young Readers Edition (2015)', quantity: 80, donated: 80, image: englishBook,
    summary: 'Tells the inspiring true story of William Kamkwamba, a young Malawian boy who built a windmill to bring electricity to his village.',
  },
  { id: 6, kind: 'supplies', title: 'Pens', quantity: 100, donated: 30, image: pens },
  { id: 7, kind: 'toy', toyCategory: 'cars', gender: 'Boy', age: '4 to 8', quantity: 5, donated: 5, image: car },
  { id: 8, kind: 'toy', toyCategory: 'dolls', gender: 'Girl', age: '1 to 4', quantity: 8, donated: 2, image: doll },
  { id: 9, kind: 'medication', use: 'Headache and Fever', name: 'Panadol', quantity: 20, donated: 1, image: panadol },
  { id: 10, kind: 'equipment', use: 'Measuring body heartbeat', name: 'Stethoscope', quantity: 2, donated: 1, image: stethoscope },
  {
    id: 11, kind: 'blood', name: 'Khaled', bloodType: 'A+', hospital: 'Cleopatra', area: 'masr el gedida', gov: 'cairo',
    address: 'ard el golf, masr el gedida, cairo', quantity: 2, unit: 'liters', donated: 0, image: blood,
  },
  {
    id: 12, kind: 'session', subject: 'Math', area: 'tagmo3', gov: 'cairo', students: 5,
    mapLink: 'googlemaps.com/tagmo3', quantity: 3, unit: 'sessions', donated: 3, image: session,
    volunteer: { title: 'Teacher Details', details: [['Name', 'Wael'], ['Contact Number', '01227272']] },
  },
  {
    id: 13, kind: 'appointment', name: 'ahmad', age: '26', gender: 'M', weight: 90, specialty: 'Heart',
    description: 'I have severe heartache when i breathe', area: 'tagmo3', gov: 'cairo',
    address: 'tagmo3,90 shamaly, cairo', mapLink: 'gm.com/ahmad', quantity: 1, donated: 1, image: appointment,
    volunteer: {
      title: 'Doctor Details',
      details: [
        ['Name', 'Mohamed'], ['Specialty', 'Heart'], ['Contact Number', '01227272'],
        ['Clinic Address', 'tagmo3, new cairo'], ['Clinic Google Maps Link', 'gm.com/clinic'],
      ],
    },
  },
];

// Donors who offered to fulfill a post
const OFFER_DONORS = {
  1: 'khaled', 2: 'sarah', 3: 'shahd', 4: 'mohamed', 5: 'ahmad', 6: 'Rodrygo',
  7: 'Kroos', 8: 'Modric', 9: 'Joselu', 11: 'lunin', 12: 'Vinicius', 13: 'saif',
};

export const donationOffers = posts
  .filter(({ id }) => OFFER_DONORS[id])
  .map((post) => ({ id: post.id, donor: OFFER_DONORS[post.id], post }));
