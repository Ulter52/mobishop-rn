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
import DateTimePicker from '@react-native-community/datetimepicker';

import InputStructure from '../../inputStructure/inputStructure';
import useSignupStyles from './useStyles';

import useSignupState from './useSignupState';
import {ROUTER} from '@src/navigations/routes';
import useScale from '@utils/useScale';

const SignupModal: React.FC<any> = () => {
  const {colors} = useTheme();
  const styles = useSignupStyles();
  const {ms} = useScale();
  const navigation = useNavigation();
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
    // --- 2. REPLACE KeyboardAvoidingView with SafeAreaView ---
    // SafeAreaView handles the top status bar area correctly.
    <SafeAreaView style={styles.container}>
      {/* The ScrollView allows content to move out of the way of the keyboard */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* All your input fields and buttons go inside the ScrollView */}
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
            onChangeText={(v: string) => {
              setFieldValue('email', v);
            }}
            onBlur={() => {
              setFieldTouched('email');
            }}
          />
        </InputStructure>

        <InputStructure
          label={'First Name'}
          error={
            errors.first_name && touched.first_name ? errors.first_name : ''
          }>
          <TextInput
            maxFontSizeMultiplier={1}
            placeholder={'First Name'}
            style={styles.input}
            placeholderTextColor={colors.border}
            value={values.first_name}
            onChangeText={(v: string) => {
              setFieldValue('first_name', v);
            }}
            onBlur={() => {
              setFieldTouched('first_name');
            }}
          />
        </InputStructure>

        <InputStructure
          label={'Last Name'}
          error={
            errors.last_name && touched.last_name ? errors.last_name : ''
          }>
          <TextInput
            maxFontSizeMultiplier={1}
            placeholder={'Last Name'}
            style={styles.input}
            placeholderTextColor={colors.border}
            value={values.last_name}
            onChangeText={(v: string) => {
              setFieldValue('last_name', v);
            }}
            onBlur={() => {
              setFieldTouched('last_name');
            }}
          />
        </InputStructure>

        <InputStructure
          label={'Gender'}
          error={errors.gender && touched.gender ? errors.gender : ''}>
          <View style={styles.genderSelectorContainer}>
            <TouchableOpacity
              style={[
                styles.genderButton,
                values.gender === 'Male' && styles.genderButtonSelected,
              ]}
              onPress={() => setFieldValue('gender', 'Male')}>
              <Text
                style={[
                  styles.genderButtonText,
                  values.gender === 'Male' && styles.genderButtonTextSelected,
                ]}>
                Male
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.genderButton,
                values.gender === 'Female' && styles.genderButtonSelected,
              ]}
              onPress={() => setFieldValue('gender', 'Female')}>
              <Text
                style={[
                  styles.genderButtonText,
                  values.gender === 'Female' && styles.genderButtonTextSelected,
                ]}>
                Female
              </Text>
            </TouchableOpacity>
          </View>
        </InputStructure>

        <InputStructure
          label={'Birth Date'}
          error={
            errors.birth_date && touched.birth_date ? errors.birth_date : ''
          }>
          <Pressable onPress={showDatePicker} style={styles.input}>
            <Text
              style={[
                styles.datePickerText,
                !values.birth_date && styles.datePickerPlaceholder,
              ]}>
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

        <InputStructure
          label={'Mobile'}
          error={
            errors.mobile_number && touched.mobile_number
              ? errors.mobile_number
              : ''
          }>
          <TextInput
            maxFontSizeMultiplier={1}
            placeholder={'Mobile'}
            style={styles.input}
            keyboardType="number-pad"
            placeholderTextColor={colors.border}
            value={values.mobile_number}
            onChangeText={(v: string) => {
              setFieldValue('mobile_number', v);
            }}
            onBlur={() => {
              setFieldTouched('mobile_number');
            }}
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
              onChangeText={v => {
                setFieldValue('password', v);
              }}
              onBlur={() => {
                setFieldTouched('password');
              }}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <MaterialIcons
                name={showPassword ? 'visibility' : 'visibility-off'}
                size={ms(22)}
                color={colors.text}
              />
            </TouchableOpacity>
          </View>
        </InputStructure>

        <View style={styles.bottom}>
          <Pressable
            style={[styles.btnContainer, styles.btnStyle]}
            android_ripple={{
              radius: 20,
              borderless: true,
              color: colors.white,
            }}
            disabled={loading}
            onPress={() => handleSubmit()}>
            {loading ? (
              <ActivityIndicator color={colors.white} size="small" />
            ) : (
              <Text maxFontSizeMultiplier={1} style={[styles.btnTitle]}>
                Signup
              </Text>
            )}
          </Pressable>
        </View>

        <View style={styles.signUp}>
          <Text maxFontSizeMultiplier={1} style={styles.signupText}>
            Already have an account?{' '}
            <Text
              onPress={() => {
                navigation.navigate(ROUTER.AUTH, { screen: 'login' });
              }}
              maxFontSizeMultiplier={1}
              style={styles.signUpTextBtn}>
              Login
            </Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SignupModal;
