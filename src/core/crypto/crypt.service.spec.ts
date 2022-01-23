import { cryptPassword, comparePassword } from './crypt.service';
const password = 'Test-password';
const newRandomPassword = 'sarasa12345';
let crypted = '';

beforeEach(async () => {
  crypted = await cryptPassword(password);
});

describe('Crypt Service', () => {
  test('try to crypt some password', async () => {
    expect(crypted).toBeTruthy();
  });

  test('check compare password', async () => {
    const result = await comparePassword(password, crypted);
    expect(result).toBeTruthy();
  });

  test('Compare not true password', async () => {
    const result = await comparePassword(newRandomPassword, crypted);
    expect(result).toBeFalsy();
  });

  test('check crypted strings are diferent', async () => {
    const newCrypted = await cryptPassword(newRandomPassword);
    expect(newCrypted).not.toBe(crypted);
  });
});
