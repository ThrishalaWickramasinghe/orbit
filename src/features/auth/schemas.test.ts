import { loginSchema, registerSchema } from './schemas';

// Returns the first error message for each field, e.g. { username: '...' }.
function fieldErrors(result: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }) {
  const errors: Record<string, string> = {};
  for (const issue of result.error?.issues ?? []) {
    const field = String(issue.path[0]);
    errors[field] ??= issue.message;
  }
  return errors;
}

describe('loginSchema', () => {
  it('accepts a valid username and password', () => {
    const result = loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' });
    expect(result.success).toBe(true);
  });

  it('asks for both fields when they are empty', () => {
    const result = loginSchema.safeParse({ username: '', password: '' });
    expect(fieldErrors(result)).toEqual({
      username: 'Enter your username',
      password: 'Enter your password',
    });
  });

  it('trims spaces around the username', () => {
    const result = loginSchema.safeParse({ username: '  emilys ', password: 'emilyspass' });
    expect(result.success && result.data.username).toBe('emilys');
  });
});

describe('registerSchema', () => {
  const validUser = {
    firstName: 'Ada',
    lastName: 'Lovelace',
    username: 'ada_l',
    email: 'ada@example.com',
    password: 'orbit2026',
    confirmPassword: 'orbit2026',
  };

  it('accepts a valid new user', () => {
    expect(registerSchema.safeParse(validUser).success).toBe(true);
  });

  it('rejects an invalid email address', () => {
    const result = registerSchema.safeParse({ ...validUser, email: 'not-an-email' });
    expect(fieldErrors(result).email).toBe('Enter a valid email address');
  });

  it('requires a number in the password', () => {
    const result = registerSchema.safeParse({
      ...validUser,
      password: 'onlyletters',
      confirmPassword: 'onlyletters',
    });
    expect(fieldErrors(result).password).toBe('Password must include a number');
  });

  it('shows the mismatch error on the confirm field', () => {
    const result = registerSchema.safeParse({ ...validUser, confirmPassword: 'different1' });
    expect(fieldErrors(result)).toEqual({ confirmPassword: "Passwords don't match" });
  });
});
