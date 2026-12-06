import React from 'react';
import RequestBrowser from '../../shared/request-browser/request-browser.component';
import {
  allRequests,
  bloodRequests,
  clothesRequests,
  foodRequests,
  medicalRequests,
  schoolRequests,
  toyRequests,
} from '../../data/donation-requests';
import { appointmentRequests, organizations, teachingRequests } from '../../data/volunteer-requests';

const GOVERNORATE = { key: 'governorate', label: 'Governorate' };
const AREA = { key: 'area', label: 'Area' };
const AGE = { key: 'age', label: 'Age' };
const GENDER = { key: 'gender', label: 'Gender' };

export const AllRequests = () => (
  <RequestBrowser
    items={allRequests}
    searchKey="category"
    placeholder="Search by category: Food, School Supplies, Medical, Blood, Clothes or Toys"
  />
);

export const FoodRequests = () => (
  <RequestBrowser items={foodRequests} searchKey="subcategory" placeholder="Search by food type...." />
);

export const SchoolRequests = () => (
  <RequestBrowser items={schoolRequests} searchKey="subcategory" placeholder="Search for books or stationery...." />
);

export const ClothesRequests = () => (
  <RequestBrowser
    items={clothesRequests}
    searchKey="name"
    placeholder="Search By Name...."
    filterControl="select"
    filterFields={[AGE, GENDER, { key: 'season', label: 'Season' }]}
  />
);

export const ToyRequests = () => (
  <RequestBrowser
    items={toyRequests}
    searchKey="name"
    placeholder="Search By Name...."
    filterControl="select"
    filterFields={[AGE, GENDER, { key: 'subcategory', label: 'Category' }]}
  />
);

export const MedicalRequests = () => (
  <RequestBrowser
    items={medicalRequests}
    searchKey="name"
    placeholder="Search By Name...."
    filterFields={[{ key: 'subcategory', label: 'Category' }, { key: 'medicationType', label: 'Medication Type' }]}
  />
);

export const BloodRequests = () => (
  <RequestBrowser
    items={bloodRequests}
    searchKey="name"
    placeholder="Search By Hospital Name...."
    filterFields={[GOVERNORATE, AREA]}
  />
);

export const Appointments = () => (
  <RequestBrowser
    items={appointmentRequests}
    searchKey="specialty"
    placeholder="Search By Medical Specialty...."
    filterFields={[GOVERNORATE, AREA, { key: 'organization', label: 'Organization' }]}
  />
);

export const TeachingRequests = () => (
  <RequestBrowser
    items={teachingRequests}
    searchKey="name"
    placeholder="Search By Name...."
    filterControl="select"
    filterFields={[{ key: 'subject', label: 'Subject' }, AREA, GOVERNORATE]}
  />
);

export const Organizations = () => (
  <RequestBrowser
    items={organizations}
    searchKey="name"
    placeholder="Search By Name...."
    filterFields={[GOVERNORATE, AREA, { key: 'organizationType', label: 'Organization Type' }]}
  />
);
