// Sample accounts for the admin pages
import andalusia from '../assets/images/AndalusiaImg.jpg';
import andalusiaMap from '../assets/images/Andalusia.webp';
import foodBank from '../assets/images/ta3am.jpg';
import foodBankMap from '../assets/images/ta3amloc.webp';
import magdyYacoub from '../assets/images/magdy.jpg';
import magdyYacoubMap from '../assets/images/magdyloc.webp';
import misr from '../assets/images/MisrImg.webp';
import misrMap from '../assets/images/Misr.webp';
import misrElkheir from '../assets/images/elkher.webp';
import misrElkheirMap from '../assets/images/elkherloc.webp';
import resala from '../assets/images/Resala.jpeg';
import resalaMap from '../assets/images/resalaloc.webp';

const organization = (name, section, total, address, phone, image, locationImage) => ({
  name, section, image, locationImage,
  totalLabel: `Total requests: ${total}`,
  details: [['Address', address], ['Phone Number', phone]],
});

const volunteer = (name, section, total, gender, email) => ({
  name, section,
  image: null,
  totalLabel: `Total donations: ${total}`,
  details: [['Name', name], ['Gender', gender], ['Email', email], ['Job', section]],
});

export const accounts = [
  organization('Andalusia Hospital', 'Blood', 12, '4G/6, Sayed Anbar, Ezbet Fahmy, Maadi, Cairo Governorate, Egypt', '16781', andalusia, andalusiaMap),
  organization('Misr International Hospital', 'Blood', 2, '42 Abd El-Raheem Sabry, Ad Doqi A, Dokki, Giza', '0216010', misr, misrMap),
  organization('Magdy Yacoub Heart Foundation', 'Health', 34, 'St. off, 7 Aziz Abaza, 26 July St, Zamalek, Cairo', '19731', magdyYacoub, magdyYacoubMap),
  organization('Food Bank in Egypt', 'Food', 3, '44 Gamal Abd Al Naser Axis, New Cairo 3, Cairo', '0227586200', foodBank, foodBankMap),
  organization('Resala Foundation', 'Orphan Care', 5, 'Mosaddeq street in front of ibn sina hospital and el-ezaby, Dokki, Giza', '19450', resala, resalaMap),
  organization('Misr Al-Kheir Foundation', 'Education', 8, '29 Al-Iqbal Street, Loran, next to McDonald’s - Loran, Alexandria', '15024', misrElkheir, misrElkheirMap),
  volunteer('Ahmed Saleh', 'Teacher', 18, 'Male', 'ahmed@gmail.com'),
  volunteer('Khaled Amr', 'Doctor', 6, 'Male', 'khaled@gmail.com'),
  volunteer('Sarrah El Gazzar', 'Doctor', 10, 'Female', 'sarrah@gmail.com'),
  volunteer('Mohamed Walid', 'Doctor', 1, 'Male', 'Mohamed@gmail.com'),
  volunteer('Shahd Mohamed', 'Doctor', 10, 'Female', 'shahd@gmail.com'),
  volunteer('Ali Hani', 'Teacher', 4, 'Male', 'ali@gmail.com'),
].map((account, index) => ({ id: index + 1, ...account }));
