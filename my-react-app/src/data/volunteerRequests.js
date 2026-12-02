// Sample requests for teachers and doctors, and the organizations people can look up.
import alexAcademy from '../assets/images/ALex Academy.jpg';
import alexAcademyMap from '../assets/images/alex.webp';
import campus51 from '../assets/images/51Campus.jpeg';
import campus51Map from '../assets/images/51center.webp';
import elhamd from '../assets/images/elhamd.jpeg';
import elhamdMap from '../assets/images/Elhamd Center.webp';
import eraaSoft from '../assets/images/EraaSoft.jpeg';
import eraaSoftMap from '../assets/images/EraaSoftCS.webp';
import finoon from '../assets/images/FinoonCenter2.png';
import finoonMap from '../assets/images/Elnozhaa.webp';
import foodBank from '../assets/images/ta3am.jpg';
import foodBankMap from '../assets/images/ta3amloc.webp';
import internationalHouse from '../assets/images/InternationalHouseCairo.jpeg';
import internationalHouseMap from '../assets/images/Giza .webp';
import magdyYacoub from '../assets/images/magdy.jpg';
import magdyYacoubLogo from '../assets/images/magdy.png';
import magdyYacoubMap from '../assets/images/magdyloc.webp';
import misrElkheir from '../assets/images/elkher.webp';
import misrElkheirMap from '../assets/images/elkherloc.webp';
import resala from '../assets/images/Resala.jpeg';
import resalaBuilding from '../assets/images/Resala.webp';
import resalaMap from '../assets/images/resalaloc.webp';

const withIds = (kind, rows) => rows.map((row, index) => ({ id: `${kind}-${index + 1}`, kind, ...row }));

export const teachingRequests = withIds('teaching', [
  { name: 'Centre El-Hamd', students: 20, subject: 'Physics', area: 'New Cairo 1', governorate: 'Cairo', address: 'Elhamd, New Cairo 1, Cairo, Egypt', image: elhamd, locationImage: elhamdMap },
  { name: 'Alex Academy for Training', students: 5, subject: 'Computer Science', area: 'El Raml 2', governorate: 'Alexandria', address: '23 Mohammed Basha Mohsen, Al Qasaei Bahri, El Raml 2', image: alexAcademy, locationImage: alexAcademyMap },
  { name: 'EraaSoft', students: 30, subject: 'Computer Science', area: 'Doqi', governorate: 'Giza', address: '17 Boulos Hanna, Ad Doqi A, Dokki', image: eraaSoft, locationImage: eraaSoftMap },
  { name: 'International House Cairo', students: 15, subject: 'English', area: 'Doqi', governorate: 'Giza', address: '5 Mossadak Ad Doqi, 5 Mossadak, street, Dokki', image: internationalHouse, locationImage: internationalHouseMap },
  { name: '51 Campus', students: 6, subject: 'German', area: 'New Cairo 1', governorate: 'Cairo', address: '90 Street, tolip elnarges, gate 4, New Cairo 1', image: campus51, locationImage: campus51Map },
  { name: 'Finoon Center', students: 3, subject: 'Music', area: 'El Nozha', governorate: 'Cairo', address: '61 Abd El-Aziz Fahmy, El-Nozha, El Nozha', image: finoon, locationImage: finoonMap },
]);

const MAGDY_YACOUB = {
  organization: 'Magdy Yacoub Heart Foundation', governorate: 'Cairo', area: 'Zamalek',
  address: 'St. off, 7 Aziz Abaza, 26 July St, Zamalek, Cairo', image: magdyYacoub,
};
const MISR_ELKHEIR = {
  organization: 'Misr Al-Kheir Foundation', governorate: 'Alexandria', area: 'Smouha',
  address: '29 Al-Iqbal Street, Loran, next to McDonald’s - Loran, Alexandria', image: misrElkheir,
};
const RESALA = {
  organization: 'Resala Foundation', governorate: 'Giza', area: 'Dokki',
  address: 'Mosaddeq street in front of ibn sina hospital and el-ezaby', image: resala,
};

export const appointmentRequests = withIds('appointment', [
  { ...MAGDY_YACOUB, patient: 'Mohamed Walid', age: 22, gender: 'Male', weight: '90 kg', specialty: 'Cardiology', description: 'The patient has a high heart rate' },
  { ...MISR_ELKHEIR, patient: 'Shahd Mohamed', age: 22, gender: 'Female', weight: '60 kg', specialty: 'Cardiology', description: 'The patient has a high heart rate' },
  { ...RESALA, patient: 'Ahmed mahmoud', age: 22, gender: 'Male', weight: '90 kg', specialty: 'Dermatology', description: 'The patient has severe burns on the arms and legs' },
  { ...MISR_ELKHEIR, patient: 'Abbas Mahmoud', age: 40, gender: 'Male', weight: '110 kg', specialty: 'Dermatology', description: 'The patient has severe acne on the face' },
  { ...RESALA, patient: 'Samah labib', age: 35, gender: 'Female', weight: '70 kg', specialty: 'General Surgery', description: 'The patient needs a kidney transplant' },
  { ...MAGDY_YACOUB, patient: 'Bellingham mahmoud', age: 20, gender: 'Male', weight: '80 kg', specialty: 'General Surgery', description: 'The patient needs open heart surgery' },
].map((request, index) => ({ name: `Medical case ${index + 1}`, ...request })));

export const organizations = withIds('organization', [
  { ...MAGDY_YACOUB, name: MAGDY_YACOUB.organization, phone: '19731', organizationType: 'Health', image: magdyYacoubLogo, locationImage: magdyYacoubMap },
  { name: 'Food Bank in Egypt', governorate: 'Cairo', area: 'Third Settlement', phone: '16060', address: '44 Gamal Abd Al Naser Axis, New Cairo 3, Cairo', organizationType: 'Food', image: foodBank, locationImage: foodBankMap },
  { ...RESALA, name: RESALA.organization, phone: '19450', organizationType: 'Orphan Care', image: resalaBuilding, locationImage: resalaMap },
  { ...MISR_ELKHEIR, name: MISR_ELKHEIR.organization, phone: '16140', organizationType: 'Education', locationImage: misrElkheirMap },
]);
