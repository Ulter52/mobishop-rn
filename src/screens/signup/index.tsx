import {useNavigation, useTheme} from '@react-navigation/native';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Platform,
  ScrollView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// --- 1. IMPORT FontAwesome FOR GENDER ICONS ---
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';

// Re-usable components and hooks
import InputStructure from '@components/inputStructure/inputStructure';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';
import useSignupState from './useSignupState';
import useStyles from './useStyles'; // New style file
import useScale from '@utils/useScale';
import {ROUTER} from '@src/navigations/routes';

const SignupScreen: React.FC<any> = () => {
  const {colors} = useTheme();
  const styles = useStyles();
  const {ms} = useScale();
  const navigation = useNavigation();

  // The logic hook is completely reusable, no changes needed here.
  const {
    showPassword,
    setShowPassword,
    isDatePickerVisible,
    showDatePicker,
    onDateChange,
    loading,
    setFieldTouched,
    values,
    handleSubmit,
    touched,
    errors,
    setFieldValue,
  } = useSignupState();


  return (
    <>
      <DynamicHeader background={{type: 'gradient', colors: [colors.primary, colors.secondary]}}>
        <CommonHeader title="Create Account" />
      </DynamicHeader>
      <SafeAreaView style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>

          {/* ... Email, First Name, Last Name Inputs ... */}
          <InputStructure
            label={'Email'}
            error={errors.email && touched.email ? errors.email : ''}>
            <TextInput
              maxFontSizeMultiplier={1}
              placeholder={'Email'}
              style={styles.input}
              keyboardType="email-address"
              placeholderTextColor={colors.border}
              value={values.email}
              onChangeText={(v: string) => setFieldValue('email', v)}
              onBlur={() => setFieldTouched('email')}
            />
          </InputStructure>

          <InputStructure
            label={'First Name'}
            error={errors.first_name && touched.first_name ? errors.first_name : ''}>
            <TextInput
              maxFontSizeMultiplier={1}
              placeholder={'First Name'}
              style={styles.input}
              placeholderTextColor={colors.border}
              value={values.first_name}
              onChangeText={(v: string) => setFieldValue('first_name', v)}
              onBlur={() => setFieldTouched('first_name')}
            />
          </InputStructure>

          <InputStructure
            label={'Last Name'}
            error={errors.last_name && touched.last_name ? errors.last_name : ''}>
            <TextInput
              maxFontSizeMultiplier={1}
              placeholder={'Last Name'}
              style={styles.input}
              placeholderTextColor={colors.border}
              value={values.last_name}
              onChangeText={(v: string) => setFieldValue('last_name', v)}
              onBlur={() => setFieldTouched('last_name')}
            />
          </InputStructure>

          {/* --- 2. REPLACE GENDER INPUTSTRUCTURE WITH ICON SELECTOR --- */}
          <View style={styles.genderIconWrapper}>
            <Text style={styles.genderLabel}>Gender</Text>
            <View style={styles.genderIconContainer}>
              <TouchableOpacity
                style={[styles.genderIconCircle, values.gender === 'Male' && styles.genderIconSelected]}
                onPress={() => setFieldValue('gender', 'Male')}>
                <FontAwesome name="male" size={ms(30)} color={values.gender === 'Male' ? colors.white : colors.primary} />
                <Text style={[styles.genderIconText, values.gender === 'Male' && { color: colors.white, fontWeight: 'bold' }]}>Male</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.genderIconCircle, values.gender === 'Female' && styles.genderIconSelected]}
                onPress={() => setFieldValue('gender', 'Female')}>
                <FontAwesome name="female" size={ms(30)} color={values.gender === 'Female' ? colors.white : colors.primary} />
                <Text style={[styles.genderIconText, values.gender === 'Female' && { color: colors.white, fontWeight: 'bold' }]}>Female</Text>
              </TouchableOpacity>
            </View>
             {errors.gender && touched.gender && <Text style={styles.errorText}>{errors.gender}</Text>}
          </View>
          {/* --- END OF GENDER FIX --- */}

          <InputStructure
            label={'Birth Date'}
            error={errors.birth_date && touched.birth_date ? errors.birth_date : ''}>
            <Pressable onPress={showDatePicker} style={styles.input}>
              <Text style={[styles.datePickerText, !values.birth_date && styles.datePickerPlaceholder]}>
                {values.birth_date || 'Select Birth Date'}
              </Text>
            </Pressable>
          </InputStructure>

          {isDatePickerVisible && (
            <DateTimePicker
              value={values.birth_date ? new Date(values.birth_date) : new Date()}
              mode="date"
              display="default"
              onChange={onDateChange}
              maximumDate={new Date()}
            />
          )}
          {/* ... Rest of the inputs (Mobile, Password) ... */}
          <InputStructure
            label={'Mobile'}
            error={errors.mobile_number && touched.mobile_number ? errors.mobile_number : ''}>
            <TextInput
              maxFontSizeMultiplier={1}
              placeholder={'Mobile'}
              style={styles.input}
              keyboardType="number-pad"
              placeholderTextColor={colors.border}
              value={values.mobile_number}
              onChangeText={(v: string) => setFieldValue('mobile_number', v)}
              onBlur={() => setFieldTouched('mobile_number')}
            />
          </InputStructure>

          <InputStructure
            label={'Password'}
            error={errors.password && touched.password ? errors.password : ''}>
            <View style={styles.passwordContainer}>
              <TextInput
                maxFontSizeMultiplier={1}
                placeholder={'Password'}
                style={styles.passwordInput}
                placeholderTextColor={colors.border}
                value={values.password}
                secureTextEntry={!showPassword}
                onChangeText={v => setFieldValue('password', v)}
                onBlur={() => setFieldTouched('password')}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <MaterialIcons name={showPassword ? 'visibility' : 'visibility-off'} size={ms(22)} color={colors.text} />
              </TouchableOpacity>
            </View>
          </InputStructure>

          <View style={styles.bottom}>
            <Pressable
              style={styles.btnStyle}
              android_ripple={{radius: 20, borderless: true, color: colors.white}}
              disabled={loading}
              onPress={() => handleSubmit()}>
              {loading ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <Text maxFontSizeMultiplier={1} style={styles.btnTitle}>Create Account</Text>
              )}
            </Pressable>
          </View>

          <View style={styles.signUp}>
            <Text maxFontSizeMultiplier={1} style={styles.signupText}>
              Already have an account?{' '}
              <Text
                onPress={() => {
                  navigation.navigate(ROUTER.AUTH, {screen: 'login'});
                }}
                maxFontSizeMultiplier={1}
                style={styles.signUpTextBtn}>
                Login
              </Text>
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default SignupScreen;
