import { can, isRole, PERMISSIONS, ROLE_MATRIX, ROLE_PATHS, ROLES } from './roles';
import { getRole, logIn, logOut } from './session';

const roles = Object.values(ROLES);
const allowedFor = (role) => Object.values(PERMISSIONS).filter((p) => can(role, p)).sort();

describe('role matrix', () => {
  test('has one row per permission, using only known roles', () => {
    expect(Object.keys(ROLE_MATRIX).sort()).toEqual(Object.values(PERMISSIONS).sort());
    Object.values(ROLE_MATRIX).forEach((allowed) => {
      expect(allowed.length).toBeGreaterThan(0);
      expect(allowed.every(isRole)).toBe(true);
    });
  });

  test('every role has a home page and a profile page', () => {
    roles.forEach((role) => {
      expect(ROLE_PATHS[role].home).toMatch(/^\//);
      expect(ROLE_PATHS[role].profile).toMatch(/^\//);
    });
  });

  test('only the right volunteers can take volunteer requests', () => {
    expect(roles.filter((r) => can(r, PERMISSIONS.VOLUNTEER_TEACHING))).toEqual([ROLES.TEACHER]);
    expect(roles.filter((r) => can(r, PERMISSIONS.VOLUNTEER_MEDICAL))).toEqual([ROLES.DOCTOR]);
  });

  test('admin, organization and donor permissions do not overlap', () => {
    const admin = allowedFor(ROLES.ADMIN);
    const org = allowedFor(ROLES.ORGANIZATION);
    const donor = allowedFor(ROLES.DONOR);
    expect(admin.filter((p) => org.includes(p) || donor.includes(p))).toEqual([]);
    expect(org.filter((p) => donor.includes(p))).toEqual([]);
  });

  test('denies unknown roles and permissions', () => {
    [null, undefined, '', 'superuser', 'constructor'].forEach((role) =>
      expect(can(role, PERMISSIONS.DONATE)).toBe(false)
    );
    [undefined, 'NOT_A_PERMISSION', 'toString'].forEach((permission) =>
      expect(can(ROLES.ADMIN, permission)).toBe(false)
    );
  });
});

describe('session', () => {
  beforeEach(() => localStorage.clear());

  test('logs in, remembers the role and logs out', () => {
    expect(logIn(' admin@gmail.com ', '1')).toBe(ROLES.ADMIN);
    expect(getRole()).toBe(ROLES.ADMIN);
    logOut();
    expect(getRole()).toBeNull();
  });

  test('rejects wrong details', () => {
    expect(logIn('admin@gmail.com', 'wrong')).toBeNull();
    expect(logIn('toString', '1')).toBeNull();
    expect(getRole()).toBeNull();
  });

  test('ignores a stored value that is not a role', () => {
    localStorage.setItem('userType', 'superuser');
    expect(getRole()).toBeNull();
  });
});
