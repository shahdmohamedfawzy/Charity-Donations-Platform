import { ROLES } from './role-matrix.service';
import { getRole, logIn, logOut } from './authentication.service';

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
