import {useContext, useEffect, useState} from 'react';
import {Platform} from 'react-native';
import * as Yup from 'yup';
import {useDebouncedCallback} from 'use-debounce';
import {FormikHelpers, useFormik} from 'formik';
import {useAppDispatch, useAppSelector} from '@src/store/hooks';
import {clearError, signup} from '@src/store/slices/user';
import {ModalCtx} from '@components/modalStructure';
import {useNavigation} from '@react-navigation/native';
import showToast from '@src/utils/showToast';
import {ROUTER} from '@src/navigations/routes';

interface Values {
  email: string;
  first_name: string;
  last_name: string;
  gender: string;
  birth_date: string;
  mobile_number: string;
  password: string;
}

function useSignupState() {
  const {error, loading, signupErrors} = useAppSelector(state => state.user);
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const ModalCtxConsumer = useContext(ModalCtx);
  const navigation = useNavigation();
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  // --- 2. THE NEW onChange HANDLER FOR THE NATIVE PICKER ---
  const onDateChange = (event: any, selectedDate?: Date) => {
    // On Android, the picker is dismissed after selection. On iOS, we need to hide it manually.
    setDatePickerVisibility(Platform.OS === 'ios');

    if (selectedDate && event.type === 'set') {
      const formattedDate = selectedDate.toISOString().split('T')[0]; // Format to "YYYY-MM-DD"
      setFieldValue('birth_date', formattedDate);
    }
  };

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const SignupSchema = Yup.object().shape({
    email: Yup.string()
      .matches(
        /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/,
        'Please enter a valid email',
      )
      .required('Email is Required'),
    password: Yup.string()
      .matches(
        /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[$@#%])(?!.* ).{6,20}$/,
        "Password Should have at least one number, one uppercase and one lowercase character, one special symbol('$', '@', '#', '%') and between 6 to 20 characters long.",
      )
      .required('Password is Required'),
    first_name: Yup.string()
      .matches(/^[\w][\w\'\-]*( \w[\w\'\-]*)*$/, 'Please enter a valid first name')
      .required('First Name is Required'),
    last_name: Yup.string()
      .matches(/^[\w][\w\'\-]*( \w[\w\'\-]*)*$/, 'Please enter a valid last name')
      .required('Last Name is Required'),
    gender: Yup.string()
      .oneOf(['Male', 'Female', 'Other'], 'Invalid gender')
      .required('Gender is Required'),
    birth_date: Yup.string().required('Birth Date is Required'),
    mobile_number: Yup.string()
      .matches(
        /([0-9\ \+\_\-\,\.\*\#\(\)]){1,20}$/,
        'Please enter a valid Phone number',
      )
      .required('MobileNumber is Required'),
  });

  const onSubmit = async (
    values: Values,
    {setSubmitting, resetForm}: FormikHelpers<Values>,
  ) => {
    dispatch(clearError());
    const params = {
      email: values.email,
      first_name: values.first_name,
      last_name: values.last_name,
      gender: values.gender,
      birth_date: values.birth_date,
      mobile_number: values.mobile_number,
      password: values.password,
    };
    const resultAction = await dispatch(signup(params));
    if (signup.fulfilled.match(resultAction)) {
      showToast('Account created successfully!');
      resetForm();
      navigation.replace(ROUTER.HOME_NAV);
    }
    setSubmitting(false);
  };

  const debouncedSubmit = useDebouncedCallback(onSubmit, 300);

  const {
    handleChange,
    setFieldTouched,
    values,
    handleSubmit,
    touched,
    errors,
    setFieldValue,
    setErrors,
  } = useFormik({
    initialValues: {
      email: '',
      first_name: '',
      last_name: '',
      gender: '',
      birth_date: '',
      password: '',
      mobile_number: '',
    },
    validationSchema: SignupSchema,
    onSubmit: debouncedSubmit,
  });

  useEffect(() => {
    if (Object.keys(signupErrors).length > 0) {
      let err = signupErrors;
      setErrors(err);
      dispatch(clearError());
    }
  }, [dispatch, signupErrors, setErrors]);

  // --- 3. EXPORT THE UPDATED HANDLERS ---
  return {
    showPassword,
    setShowPassword,
    isDatePickerVisible,
    showDatePicker,
    onDateChange, // Export the new handler
    loading,
    error,
    handleChange,
    setFieldTouched,
    values,
    handleSubmit,
    touched,
    errors,
    setFieldValue,
    dispatch,
  };
}

export default useSignupState;
