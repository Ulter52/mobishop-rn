import service from '@services/index';
import EncryptedStorage from 'react-native-encrypted-storage';
import Config from 'react-native-config';

  interface ProfileParams {
    first_name?: string;
    last_name?: string;
    gender?: string;
    birth_date?: string;
    mobile_no?: string;
  }

  interface UserData {
    first_name: string;
    last_name: string;
    gender: string;
    birth_date: string;
    mobile: string;
  }

const AuthService = {
  login: async (params: {username: string; password: string}) => {
    try {
      const res = await service.post(Config.LOGIN!, params);
      if (res.data?.status_code === 200) {
        service.defaults.headers.common.Authorization = `Bearer ${
          res?.data?.data?.auth_key || ''
        }`;
        await EncryptedStorage.setItem(
          'auth-access-token',
          res?.data?.data?.auth_key || '',
        );
        await EncryptedStorage.setItem(
          'user',
          JSON.stringify({
            email: res.data?.data?.email,
            name: res.data?.data?.full_name,
            first_name: res.data?.data?.first_name,
            last_name: res.data?.data?.last_name,
            gender: res.data?.data?.gender,
            birth_date: res.data?.data?.birth_date,
            username: res.data?.data?.username,
            mobile: res.data?.data?.mobile_no,
          }),
        );
      }
      return res?.data;
    } catch (error: any) {
      return error;
    }
  },
  register: async (params: {
    email: string;
    first_name: string;
    last_name: string;
    gender: string;
    birth_date: string;
    password: string;
    mobile_number: string;
  }) => {
    try {
      const res = await service.post(Config.SIGNUP!, params);
      if (res.data?.status_code === 200) {
        await EncryptedStorage.setItem(
          'auth-access-token',
          res?.data?.data?.auth_key || '',
        );
        await EncryptedStorage.setItem(
          'user',
          JSON.stringify({
            email: res.data?.data?.email,
            first_name: res.data?.data?.first_name,
            last_name: res.data?.data?.last_name,
            username: res.data?.data?.username,
            mobile: res.data?.data?.mobile_no,
            gender: res.data?.data?.gender,
            birth_date: res.data?.data?.birth_date,

          }),
        );
      }
      return res?.data;
    } catch (error) {
      return error;
    }
  },
  getProfile: async () => {
    try {
      const res = await service.get(Config.PROFILE!);
      if (res?.data?.status_code === 200) {
        await EncryptedStorage.setItem('user', JSON.stringify(res?.data?.data));
        return res?.data;
      } else {
        throw new Error('Something went wrong');
      }
    } catch (error) {
      return error;
    }
  },


  updateProfile: async (params: ProfileParams) => {
    try {
      // 1. Filter out only the changed fields
      const changedFields: ProfileParams = {};
      for (const key in params) {
        if (params[key] !== undefined) {
          changedFields[key] = params[key];
        }
      }

      // 2. Check if there are any changes to send
      if (Object.keys(changedFields).length === 0) {
        return { message: "No changes to update." };
      }

      // 3. Check if the API endpoint is defined
      if (!Config.UPDATE_PROFILE) {
        throw new Error("Update profile endpoint is not configured.");
      }

      const res = await service.put(Config.UPDATE_PROFILE, changedFields);

      if (res?.data?.status_code === 200) {
        // Update user data
        const updatedUserData: UserData = {
          first_name: res.data.data.first_name,
          last_name: res.data.data.last_name,
          gender: res.data.data.gender,
          birth_date: res.data.data.birth_date,
          mobile: res.data.data.mobile_no,
        };
        await EncryptedStorage.setItem('user', JSON.stringify(updatedUserData));

        return res.data;
      } else {
        // Handle non-200 status codes
        throw new Error(`Profile update failed with status code: ${res?.data?.status_code}`);
      }
    } catch (error) {
      // More specific error handling
      if (error instanceof Error) {
        return { error: error.message };
      } else {
        return { error: "An unknown error occurred." };
      }
    }
  },

  changePassword: async (params: {
    username: string;
    old_password: string;
    password: string;
    re_password: string;
  }) => {
    try {
      const res = await service.put(Config.CHANGE_PASSWORD!, params);
      if (res?.data) {
        return res.data;
      } else {
        throw new Error('something went wrong');
      }
    } catch (error) {
      return error;
    }
  },
  forgotPassword: async (params: {username: string}) => {
    try {
      const res = await service.put(Config.FORGOT_PASSWORD!, params);
      if (res?.data) {
        return res.data;
      } else {
        throw new Error('something went wrong');
      }
    } catch (error) {
      return error;
    }
  },
  forgotPasswordverifyOtp: async (params: {username: string; otp: string}) => {
    try {
      const res = await service.put(Config.FORGOT_PASSWORD_VERIFY_OTP!, params);
      if (res?.data) {
        return res.data;
      } else {
        throw new Error('something went wrong');
      }
    } catch (error) {
      return error;
    }
  },
  resetPassword: async (params: {
    username: string;
    token: string;
    password: string;
    re_password: string;
  }) => {
    try {
      const res = await service.put(Config.RESET_PASSWORD!, params);
      if (res?.data) {
        return res.data;
      } else {
        throw new Error('something went wrong');
      }
    } catch (error) {
      return error;
    }
  },
  logout: async () => {
    try {
      await service.post(Config.LOGOUT!);
      service.defaults.headers.common.Authorization = '';
      await EncryptedStorage.clear();
      return true;
    } catch (error) {
      await EncryptedStorage.clear();
      return error;
    }
  },
  deleteAccount: async (username: string) => {
    try {
      const res = await service.post(Config.DELETE_ACCOUNT!, {username});
      if (res?.data) {
        if (res?.data?.status_code === 200) {
          service.defaults.headers.common.Authorization = '';
          await EncryptedStorage.clear();
        }
        return res.data;
      } else {
        throw new Error('something went wrong');
      }
    } catch (error) {
      return error;
    }
  },
};

export default AuthService;
