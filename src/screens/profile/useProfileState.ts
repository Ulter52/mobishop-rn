import {useCallback, useEffect, useState} from 'react';
import {useAppDispatch, useAppSelector} from '@src/store/hooks';
import {selectUser, updateUserProfile} from '@src/store/slices/user';
import AuthService from '@src/services/auth.service';
import showToast from '@src/utils/showToast';

function useProfileState() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  const [firstName, setFirstName] = useState(user?.first_name || '');
  const [lastName, setLastName] = useState(user?.last_name || '');
  const [mobileNo, setMobileNo] = useState(user?.mobile_no || '');
  const [birthDate, setBirthDate] = useState(user?.birth_date || '');
  const [gender, setGender] = useState(user?.gender || '');

  const handleGenderChange = useCallback((newGender: string) => {
    setGender(newGender);
  }, []);

  const updateProfile = async () => {
    try {
      const params = {
        first_name: firstName,
        last_name: lastName,
        mobile_no: mobileNo,
        birth_date: birthDate,
        gender: gender,
      };

      const response: any = await AuthService.updateProfile(params);

      if (response?.status_code === 200) {
        // Dispatch the action to update the user in the Redux store.
        // The service now handles saving to EncryptedStorage correctly.
        dispatch(updateUserProfile(response.data));
        showToast('Profile updated successfully!');
      } else {
        throw new Error(response.error || 'Failed to update profile');
      }
    } catch (error: any) {
        console.error('Profile update failed:', error);
      showToast(error.message || 'An unknown error occurred.');
    }
  };

  useEffect(() => {
    if (user) {
      setFirstName(user.first_name || '');
      setLastName(user.last_name || '');
      setMobileNo(user.mobile_no || '');
      setBirthDate(user.birth_date || '');
      setGender(user.gender || '');
    }
  }, [user]);

  return {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    mobileNo,
    setMobileNo,
    birthDate,
    setBirthDate,
    gender,
    handleGenderChange,
    updateProfile,
  };
}

export default useProfileState;
