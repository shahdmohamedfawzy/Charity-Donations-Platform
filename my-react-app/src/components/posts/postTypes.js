// The fields of each kind of post. Creating, viewing and editing posts all use this list.
const GENDERS = ['M', 'F'];

const text = (key, label) => ({ key, label });
const number = (key, label) => ({ key, label, type: 'number' });
const select = (key, label, options) => ({ key, label, options });
const quantity = number('quantity', 'Quantity');
const location = [text('area', 'Area'), text('gov', 'Governorate')];

export const POST_TYPES = {
  clothes: {
    label: 'Clothes',
    fields: [
      select('type', 'Clothes Type', ['Half Sleeve T-shirts', 'Long Sleeve T-shirts', 'Shorts', 'Home wear', 'Jeans', 'Cargo', 'Sweatpants', 'Hoodies', 'Crew necks', 'Pullovers']),
      select('season', 'Season', ['Winter', 'Summer', 'Spring', 'Autumn']),
      select('gender', 'Gender', GENDERS),
      select('size', 'Size', ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL']),
      select('ageRange', 'Age Range', ['1 to 6 years', '6 to 12 years', '12 to 18 years', '18+ years']),
      text('material', 'Material'),
      quantity,
    ],
  },
  toy: {
    label: 'Toys',
    hasPicture: true,
    fields: [
      select('toyCategory', 'Toy Category', ['board games', 'stuffed toys', 'dolls', 'sports', 'cars', 'outdoor']),
      select('gender', 'Gender', GENDERS),
      text('age', 'Age'),
      quantity,
    ],
  },
  food: {
    label: 'Food',
    fields: [
      select('type', 'Food Type', ['fruits', 'vegetables', 'canned foods', 'fresh meals', 'baked goods']),
      text('item', 'Item'),
      quantity,
    ],
  },
  device: {
    label: 'Medical Device',
    hasPicture: true,
    fields: [text('name', 'Device Type'), text('use', 'Use'), quantity],
  },
  equipment: {
    label: 'Medical Equipment',
    hasPicture: true,
    fields: [text('name', 'Equipment Name'), text('use', 'Use'), quantity],
  },
  medication: {
    label: 'Medication',
    fields: [text('use', 'Medical Use'), text('name', 'Item Name'), quantity],
  },
  appointment: {
    label: 'Medical Appointment',
    isVolunteering: true,
    fields: [
      text('name', 'Patient Name'),
      text('age', 'Age'),
      select('gender', 'Gender', GENDERS),
      number('weight', 'Weight (KG)'),
      text('specialty', 'Medical Specialty'),
      text('description', 'Case Description'),
      ...location,
      text('address', 'Address'),
      text('mapLink', 'Google Maps Link'),
    ],
  },
  session: {
    label: 'Session',
    isVolunteering: true,
    fields: [
      text('subject', 'Subject'),
      ...location,
      number('students', 'Number of Students'),
      text('mapLink', 'Google Maps Link'),
    ],
  },
  book: {
    label: 'Books',
    hasPicture: true,
    fields: [
      text('title', 'Title'),
      text('author', 'Author'),
      text('language', 'Language'),
      text('edition', 'Edition'),
      text('summary', 'Short Summary'),
      quantity,
    ],
  },
  supplies: {
    label: 'School supplies',
    fields: [text('title', 'Item'), quantity],
  },
  blood: {
    label: 'Blood Donations',
    isVolunteering: true,
    fields: [
      text('name', 'Patient Name'),
      text('bloodType', 'Blood Type'),
      text('hospital', 'Hospital'),
      ...location,
      text('address', 'Hospital Address'),
    ],
  },
};

// The categories on the create-post form. Those with several types ask a second question.
export const POST_CATEGORIES = {
  Clothes: ['clothes'],
  Toys: ['toy'],
  Food: ['food'],
  Medical: ['device', 'equipment', 'medication', 'appointment'],
  School: ['session', 'book', 'supplies'],
  'Blood Donations': ['blood'],
};

export const formatQuantity = ({ quantity: amount, unit }) => [amount, unit].filter(Boolean).join(' ');

export const getPostDetails = (post) => {
  const { label, fields } = POST_TYPES[post.kind];
  return [
    ['Category', label],
    ...fields.map(({ key, label: name }) => [name, key === 'quantity' ? formatQuantity(post) : post[key]]),
  ];
};

export const isBlank = (value) => value === undefined || value === null || String(value).trim() === '';

// Blank, or a number that is not more than 0
export const isInvalid = ({ type }, value) => isBlank(value) || (type === 'number' && !(Number(value) > 0));

export const isFulfilled = ({ donated, quantity: amount }) => donated >= amount;
