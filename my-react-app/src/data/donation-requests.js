// Sample requests for things people can donate.
// `kind` matches an entry in components/requests/requestTypes.js.
import andalusia from '../assets/images/AndalusiaImg.jpg';
import andalusiaMap from '../assets/images/Andalusia.webp';
import apple from '../assets/images/Apples.webp';
import aspirin from '../assets/images/aspirin.jpg';
import babyBoy from '../assets/images/boybaby.jpg';
import babyGirl from '../assets/images/girlbaby.jpg';
import banana from '../assets/images/Banana.webp';
import barbie from '../assets/images/Barbie2.jpg';
import beans from '../assets/images/beans.jpeg';
import bear from '../assets/images/stuffedtoy.jpg';
import bloodPressure from '../assets/images/bloodpressure.webp';
import bowling from '../assets/images/bowling.jpg';
import bread from '../assets/images/Bread.jpeg';
import calculator from '../assets/images/calculator.webp';
import car from '../assets/images/CAR.jpg';
import carrot from '../assets/images/Carrot.webp';
import chess from '../assets/images/chess.jpg';
import chicken from '../assets/images/top-view-grilled-chicken-with-vegetables-isolated-on-white-background-free-photo.webp';
import chickpeaCurry from '../assets/images/Chickpea curry with brown rice.webp';
import croissants from '../assets/images/Croissants.webp';
import cucumbers from '../assets/images/cucumbers.webp';
import donuts from '../assets/images/Dounts.jpeg';
import electricCar from '../assets/images/electriCar.jpg';
import elite from '../assets/images/EliteImg.jpg';
import eliteMap from '../assets/images/Elite.webp';
import englishBook from '../assets/images/englishbook.webp';
import football from '../assets/images/Football.jpg';
import frenchBook from '../assets/images/frenchbook.webp';
import germanBook from '../assets/images/Germanbook.png';
import gloves from '../assets/images/IMG8.jpg';
import glue from '../assets/images/gluestick.webp';
import grapes from '../assets/images/Grapes.jpeg';
import hat from '../assets/images/IMG7.jpg';
import jacket from '../assets/images/IMG6.jpg';
import kiwi from '../assets/images/kiwi.webp';
import maalox from '../assets/images/maloox.webp';
import macaroni from '../assets/images/Macaroni and cheese with broccoli canned.jpeg';
import mango from '../assets/images/mango.webp';
import misr from '../assets/images/MisrImg.webp';
import misrMap from '../assets/images/Misr.webp';
import muffins from '../assets/images/Blueberry muffins.webp';
import nile from '../assets/images/NileImg.webp';
import nileMap from '../assets/images/Nile.webp';
import notebook from '../assets/images/notebook1.jpg';
import onion from '../assets/images/onion.webp';
import panadol from '../assets/images/panadol.webp';
import pencils from '../assets/images/pencils.jpeg';
import pens from '../assets/images/pens.webp';
import pepper from '../assets/images/coloredpepper.jpg';
import pie from '../assets/images/Pie.jpeg';
import potato from '../assets/images/potatoes-box.webp';
import pullover from '../assets/images/IMG9.jpg';
import salmon from '../assets/images/Baked salmon with quinoa and roasted asparagus.webp';
import schoolBags from '../assets/images/schoolbags.jpeg';
import shorts from '../assets/images/IMG3.jpg';
import skirt from '../assets/images/IMG5.jpg';
import soccerBall from '../assets/images/Soccorball.jpg';
import soup from '../assets/images/canned soup.webp';
import stethoscope from '../assets/images/sama3at2.webp';
import sweatpants from '../assets/images/IMG10.jpg';
import syringe from '../assets/images/siringe.jpg';
import thermometer from '../assets/images/thermometer2.webp';
import trampoline from '../assets/images/trampoline.jpg';
import tshirt from '../assets/images/IMG1.jpg';
import tshirtKids from '../assets/images/Img4.jpg';

const asRequests = (kind, category, rows) =>
  rows.map((row, index) => ({ id: `${kind}-${index + 1}`, kind, category, ...row }));

export const foodRequests = asRequests('food', 'Food', [
  { name: 'Apple', subcategory: 'Fruit', quantity: 40, unit: 'KG', donated: 30, image: apple },
  { name: 'Carrot', subcategory: 'Vegetable', quantity: 25, unit: 'KG', donated: 17, image: carrot },
  { name: 'Banana', subcategory: 'Fruit', quantity: 60, unit: 'KG', donated: 30, image: banana },
  { name: 'Cucumbers', subcategory: 'Vegetable', quantity: 20, unit: 'KG', donated: 12, image: cucumbers },
  { name: 'Grapes', subcategory: 'Fruit', quantity: 84, unit: 'KG', donated: 50, image: grapes },
  { name: 'Mango', subcategory: 'Fruit', quantity: 15, unit: 'KG', donated: 11, image: mango },
  { name: 'Canned soup', subcategory: 'Canned foods', quantity: 50, unit: 'cans', donated: 30, image: soup },
  { name: 'Canned beans', subcategory: 'Canned foods', quantity: 90, unit: 'cans', donated: 57, image: beans },
  { name: 'Onion', subcategory: 'Vegetable', quantity: 90, unit: 'KG', donated: 80, image: onion },
  { name: 'Potato', subcategory: 'Vegetable', quantity: 55, unit: 'KG', donated: 30, image: potato },
  { name: 'Grilled chicken breast with steamed vegetables', subcategory: 'Fresh meals', quantity: 20, unit: 'meals', donated: 14, image: chicken },
  { name: 'Macaroni and cheese with broccoli canned', subcategory: 'Canned foods', quantity: 5, unit: 'meals', donated: 3, image: macaroni },
  { name: 'Baked salmon with quinoa and roasted asparagus', subcategory: 'Fresh meals', quantity: 30, unit: 'meals', donated: 15, image: salmon },
  { name: 'Chickpea curry with brown rice', subcategory: 'Fresh meals', quantity: 60, unit: 'meals', donated: 50, image: chickpeaCurry },
  { name: 'Bread', subcategory: 'Baked goods', quantity: 60, unit: 'breads', donated: 40, image: bread },
  { name: 'Croissants', subcategory: 'Baked goods', quantity: 55, unit: 'croissants', donated: 40, image: croissants },
  { name: 'Donuts', subcategory: 'Baked goods', quantity: 20, unit: 'donuts', donated: 14, image: donuts },
  { name: 'Pie', subcategory: 'Baked goods', quantity: 7, unit: 'pies', donated: 5, image: pie },
  { name: 'Blueberry muffins', subcategory: 'Baked goods', quantity: 30, unit: 'muffins', donated: 19, image: muffins },
  { name: 'Colored Pepper', subcategory: 'Vegetable', quantity: 30, unit: 'KG', donated: 19, image: pepper },
  { name: 'Kiwi', subcategory: 'Fruit', quantity: 60, unit: 'KG', donated: 29, image: kiwi },
]);

const bookRequests = asRequests('book', 'School Supplies', [
  {
    name: 'The Boy Who Harnessed the Wind', author: 'William Kamkwamba and Bryan Mealer', language: 'English',
    edition: 'Young Readers Edition (2015)', quantity: 80, donated: 40, image: englishBook,
    summary: 'Tells the inspiring true story of William Kamkwamba, a young Malawian boy who built a windmill to bring electricity to his village.',
  },
  {
    name: 'Le Petit Prince', author: 'Antoine de Saint-Exupéry', language: 'French',
    edition: 'Various editions available', quantity: 30, donated: 15, image: frenchBook,
    summary: 'A beloved novel that tells the story of a young prince who travels from planet to planet, meeting various inhabitants and learning valuable life lessons along the way.',
  },
  {
    name: 'Die Macht der Geographie', author: 'Tim Marshall', language: 'German',
    edition: '1st Edition (2016)', quantity: 70, donated: 20, image: germanBook,
    summary: 'Delves into the geopolitical significance of geography, using ten maps to illustrate key global dynamics.',
  },
].map((book) => ({ ...book, subcategory: 'Books', unit: 'books' })));

const stationeryRequests = asRequests('stationery', 'School Supplies', [
  { name: 'Pens', quantity: 100, unit: 'pens', donated: 50, image: pens },
  { name: 'Pencils', quantity: 150, unit: 'pencils', donated: 70, image: pencils },
  { name: 'Notebooks', quantity: 70, unit: 'notebooks', donated: 40, image: notebook },
  { name: 'Calculator', quantity: 70, unit: 'calculators', donated: 50, image: calculator },
  { name: 'Glue Stick', quantity: 90, unit: 'glue sticks', donated: 75, image: glue },
  { name: 'School Bags', quantity: 110, unit: 'bags', donated: 75, image: schoolBags },
].map((item) => ({ ...item, subcategory: 'Stationery' })));

export const schoolRequests = [...bookRequests, ...stationeryRequests];

export const clothesRequests = asRequests('clothes', 'Clothes', [
  { name: 'T-shirt', gender: 'Woman', season: 'Summer', age: 'Above 18', quantity: 60, unit: 'T-shirts', donated: 29, image: tshirt },
  { name: 'Sweatpants', gender: 'Man', season: 'Winter', age: '12 to 18', quantity: 100, unit: 'sweatpants', donated: 60, image: sweatpants },
  { name: 'Jacket', gender: 'Woman', season: 'Summer', age: '1 to 12', quantity: 70, unit: 'jackets', donated: 50, image: jacket },
  { name: 'Skirt', gender: 'Woman', season: 'Summer', age: 'Above 18', quantity: 150, unit: 'skirts', donated: 90, image: skirt },
  { name: 'Shorts', gender: 'Man', season: 'Summer', age: 'Above 18', quantity: 120, unit: 'shorts', donated: 70, image: shorts },
  { name: 'T-shirt', gender: 'Woman', season: 'Summer', age: '1 to 6', quantity: 160, unit: 'T-shirts', donated: 100, image: tshirtKids },
  { name: 'Pullover', gender: 'Man', season: 'Winter', age: '1 to 6', quantity: 160, unit: 'pullovers', donated: 100, image: pullover },
  { name: 'Winter gloves', gender: 'Man', season: 'Winter', age: 'Above 18', quantity: 90, unit: 'gloves', donated: 60, image: gloves },
  { name: 'Winter Hat', gender: 'Man', season: 'Winter', age: 'Above 18', quantity: 100, unit: 'hats', donated: 80, image: hat },
].map((item) => ({ ...item, material: 'Cotton' })));

export const toyRequests = asRequests('toy', 'Toys', [
  { name: 'Barbie', gender: 'Girl', subcategory: 'Dolls', age: '1 to 4', quantity: 10, donated: 5, image: barbie },
  { name: 'Remote Control Car', gender: 'Boy', subcategory: 'Cars', age: '4 to 8', quantity: 5, donated: 3, image: car },
  { name: 'Chess', gender: 'Both', subcategory: 'Board Games', age: '8 to 12', quantity: 3, donated: 2, image: chess },
  { name: 'Football', gender: 'Boy', subcategory: 'Sports', age: '12 to 16', quantity: 15, donated: 10, image: football },
  { name: 'Baby doll', gender: 'Girl', subcategory: 'Dolls', age: '1 to 4', quantity: 8, donated: 4, image: babyGirl },
  { name: 'Baby doll', gender: 'Boy', subcategory: 'Dolls', age: '1 to 4', quantity: 10, donated: 7, image: babyBoy },
  { name: 'Electric Car', gender: 'Boy', subcategory: 'Cars', age: '12 to 16', quantity: 9, donated: 7, image: electricCar },
  { name: 'Bowling Game', gender: 'Both', subcategory: 'Outdoor', age: '8 to 12', quantity: 4, donated: 2, image: bowling },
  { name: 'Bear', gender: 'Girl', subcategory: 'Stuffed toys', age: '12 to 16', quantity: 4, donated: 2, image: bear },
  { name: 'Soccer Ball', gender: 'Boy', subcategory: 'Sports', age: '12 to 16', quantity: 10, donated: 7, image: soccerBall },
  { name: 'Trampoline', gender: 'Both', subcategory: 'Outdoor', age: '12 to 16', quantity: 6, donated: 4, image: trampoline },
  { name: 'Bear', gender: 'Girl', subcategory: 'Stuffed toys', age: '12 to 16', quantity: 20, donated: 17, image: bear },
].map((item) => ({ ...item, unit: 'toys' })));

export const medicalRequests = asRequests('medical', 'Medical', [
  { name: 'Stethoscope', subcategory: 'Medical Equipments', use: 'Measuring body heartbeat', quantity: 100, donated: 80, image: stethoscope },
  { name: 'Syringe', subcategory: 'Medical Equipments', use: 'Giving Injections', quantity: 150, donated: 120, image: syringe },
  { name: 'Thermometer', subcategory: 'Medical Devices', use: 'Measuring body temperature', quantity: 250, donated: 220, image: thermometer },
  { name: 'Blood pressure cuff', subcategory: 'Medical Devices', use: 'Measuring body blood pressure', quantity: 200, donated: 180, image: bloodPressure },
  { name: 'Panadol', subcategory: 'Medications', medicationType: 'Antipyretics', use: 'Headache and Fever', quantity: 250, donated: 200, image: panadol },
  { name: 'Aspirin', subcategory: 'Medications', medicationType: 'Anticoagulant', use: 'Preventing blood clots', quantity: 300, donated: 200, image: aspirin },
  { name: 'Maalox', subcategory: 'Medications', medicationType: 'Antacids', use: 'Neutralizing Acidity', quantity: 190, donated: 120, image: maalox },
]);

const HOSPITALS = {
  andalusia: {
    name: 'Andalusia Hospital', governorate: 'Cairo', area: 'Maadi', image: andalusia, locationImage: andalusiaMap,
    address: 'Nasr Street, Ezbet Fahmy, El Basatin, Cairo Governorate',
  },
  misr: {
    name: 'Misr International Hospital', governorate: 'Giza', area: 'Dokki', image: misr, locationImage: misrMap,
    address: '42 Abd El-Raheem Sabry, Ad Doqi A, Dokki, Giza',
  },
  elite: {
    name: 'Elite Hospital', governorate: 'Alexandria', area: 'ElFillat District', image: elite, locationImage: eliteMap,
    address: 'Entrance of the ring road after downtown, Alexandria.',
  },
  nile: {
    name: 'Nile Hospital', governorate: 'Hurghada', area: 'Airport Road', image: nile, locationImage: nileMap,
    address: 'Nile Hospital, AirPort Road, El-Nasr, Red Sea Governorate',
  },
};

export const bloodRequests = asRequests('blood', 'Blood', [
  { ...HOSPITALS.andalusia, patient: 'Mohamed Walid', bloodType: 'A negative' },
  { ...HOSPITALS.misr, patient: 'Shahd Mohamed', bloodType: 'O positive' },
  { ...HOSPITALS.elite, patient: 'Sarrah Elgazzar', bloodType: 'B negative' },
  { ...HOSPITALS.nile, patient: 'Ahmed Mohamed', bloodType: 'AB negative' },
  { ...HOSPITALS.misr, patient: 'Saif Ahmed', bloodType: 'O negative' },
  { ...HOSPITALS.andalusia, patient: 'Ali Hani', bloodType: 'A positive' },
  { ...HOSPITALS.elite, patient: 'Khaled Amr', bloodType: 'B positive' },
  { ...HOSPITALS.nile, patient: 'Mariam Dahy', bloodType: 'AB positive' },
  { ...HOSPITALS.misr, patient: 'Manal Ahmed', bloodType: 'O negative' },
]);

export const allRequests = [
  ...toyRequests,
  ...clothesRequests,
  ...bloodRequests,
  ...schoolRequests,
  ...foodRequests,
  ...medicalRequests,
];
