import React, { lazy } from 'react';
import AddToPhotosIcon from '@mui/icons-material/AddToPhotos';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import ViewCarouselIcon from '@mui/icons-material/ViewCarousel';
import { can, PERMISSIONS as P } from '../services/role-matrix.service';

// Each page's code is downloaded the first time the page is opened.
const AdminAccount = lazy(() => import('../pages/admin-account/admin-account.component'));
const CreatePost = lazy(() => import('../pages/create-post/create-post.component'));
const DonationOffers = lazy(() => import('../pages/donation-offers/donation-offers.component'));
const FulfilledPosts = lazy(() => import('../pages/fulfilled-posts/fulfilled-posts.component'));
const ManagePosts = lazy(() => import('../pages/manage-posts/manage-posts.component'));
const PendingAccounts = lazy(() => import('../pages/pending-accounts/pending-accounts.component'));
const Profile = lazy(() => import('../pages/profile/profile.component'));
const RegisteredUsers = lazy(() => import('../pages/registered-users/registered-users.component'));
const ReviewPosts = lazy(() => import('../pages/review-posts/review-posts.component'));
const SelectCategory = lazy(() => import('../pages/select-category/select-category.component'));
const TrackDonations = lazy(() => import('../pages/track-donations/track-donations.component'));

// These pages share one file, so they are downloaded together.
const lazyRequestPage = (name) =>
  lazy(() => import('../pages/request-lists/request-lists.component').then((pages) => ({ default: pages[name] })));
const AllRequests = lazyRequestPage('AllRequests');
const Appointments = lazyRequestPage('Appointments');
const BloodRequests = lazyRequestPage('BloodRequests');
const ClothesRequests = lazyRequestPage('ClothesRequests');
const FoodRequests = lazyRequestPage('FoodRequests');
const MedicalRequests = lazyRequestPage('MedicalRequests');
const Organizations = lazyRequestPage('Organizations');
const SchoolRequests = lazyRequestPage('SchoolRequests');
const TeachingRequests = lazyRequestPage('TeachingRequests');
const ToyRequests = lazyRequestPage('ToyRequests');

// Every signed-in page and the permission it needs.
// `nav` adds the page to that role's home page and side menu, in this order.
// `homeOnly` leaves it out of the side menu, which already has a profile button.
export const PROTECTED_ROUTES = [
  // Donors, teachers and doctors
  { path: '/allrequests', permission: P.BROWSE_REQUESTS, element: <AllRequests />, nav: { label: 'View All Donation Requests', Icon: AddToPhotosIcon } },
  { path: '/category', permission: P.BROWSE_REQUESTS, element: <SelectCategory />, nav: { label: 'Choose Donation Category', Icon: ManageSearchIcon } },
  { path: '/appointments', permission: P.VOLUNTEER_MEDICAL, element: <Appointments />, nav: { label: 'View Medical Appointments Requests', Icon: ViewCarouselIcon } },
  { path: '/registeredOrg', permission: P.VIEW_ORGANIZATIONS, element: <Organizations />, nav: { label: 'View Registered Organization', Icon: ViewCarouselIcon } },
  { path: '/teaching', permission: P.VOLUNTEER_TEACHING, element: <TeachingRequests />, nav: { label: 'View Teaching Lessons Requests', Icon: ViewCarouselIcon } },
  { path: '/tracking', permission: P.TRACK_DONATIONS, element: <TrackDonations />, nav: { label: 'Track Donation Orders', Icon: ViewCarouselIcon } },
  { path: '/RegularProfile', permission: P.EDIT_DONOR_PROFILE, element: <Profile type="donor" />, nav: { label: 'Manage Account', Icon: ViewCarouselIcon, homeOnly: true } },
  { path: '/DoctorProfile', permission: P.EDIT_DOCTOR_PROFILE, element: <Profile type="doctor" />, nav: { label: 'Manage Account', Icon: ViewCarouselIcon, homeOnly: true } },
  { path: '/food', permission: P.BROWSE_REQUESTS, element: <FoodRequests /> },
  { path: '/schoolsupplies', permission: P.BROWSE_REQUESTS, element: <SchoolRequests /> },
  { path: '/cloth', permission: P.BROWSE_REQUESTS, element: <ClothesRequests /> },
  { path: '/toy', permission: P.BROWSE_REQUESTS, element: <ToyRequests /> },
  { path: '/medical', permission: P.BROWSE_REQUESTS, element: <MedicalRequests /> },
  { path: '/blood', permission: P.BROWSE_REQUESTS, element: <BloodRequests /> },

  // Organizations
  { path: '/PostForm', permission: P.CREATE_POSTS, element: <CreatePost />, nav: { label: 'Create Post', Icon: AddToPhotosIcon } },
  { path: '/ManageRequests', permission: P.MANAGE_OWN_POSTS, element: <ManagePosts />, nav: { label: 'Manage My Posts', Icon: ManageSearchIcon } },
  { path: '/FulfilledRequests', permission: P.MANAGE_OWN_POSTS, element: <FulfilledPosts />, nav: { label: 'View Fulfilled Requests', Icon: ViewCarouselIcon } },
  { path: '/TrackOrg', permission: P.REVIEW_DONATION_OFFERS, element: <DonationOffers /> },
  { path: '/AccountDetails', permission: P.EDIT_ORGANIZATION_PROFILE, element: <Profile type="organization" /> },

  // Admins
  { path: '/Pending_accounts', permission: P.REVIEW_ACCOUNTS, element: <PendingAccounts />, nav: { label: 'View Pending Organisations and Donors', Icon: AddToPhotosIcon } },
  { path: '/Manage_requests', permission: P.REVIEW_POSTS, element: <ReviewPosts />, nav: { label: 'Manage Organisations and Donors Requests', Icon: ManageSearchIcon } },
  { path: '/Account', permission: P.EDIT_ADMIN_ACCOUNT, element: <AdminAccount />, nav: { label: 'Account Settings', Icon: ViewCarouselIcon, homeOnly: true } },
  { path: '/Registered_users', permission: P.MANAGE_USERS, element: <RegisteredUsers />, nav: { label: 'View Registered Organisations & Donors', Icon: ViewCarouselIcon } },
];

export const getNavItems = (role) =>
  PROTECTED_ROUTES.filter(({ nav, permission }) => nav && can(role, permission)).map(
    ({ path, nav }) => ({ path, ...nav })
  );
