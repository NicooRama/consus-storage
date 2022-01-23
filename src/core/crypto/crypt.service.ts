import bcrypt from 'bcrypt';
const BCRYPT_SALT_ROUNDS = 10;

export const cryptPassword = (password: string): Promise<string> => {
  return bcrypt
    .hash(password, BCRYPT_SALT_ROUNDS)
    .then((hash: string, err: Error): string => {
      if (err) {
        console.error(err);
      }
      return hash;
    })
    .catch((err: Error) => {
      console.error(err);
    });
};

export const comparePassword = (plainPass: string, hashword: string): Promise<boolean> => {
  return bcrypt
    .compare(plainPass, hashword)
    .then((password: string) => {
      return password;
    })
    .catch((err: Error) => {
      console.error(err);
    });
};
