import auth from './auth';
import profile from './profile';

//settings
import user from './settings/user';

export const endpoints = {
  auth,
  profile,

  settings: {
    user,
  },
};
