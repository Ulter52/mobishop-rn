import { useTheme, useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import OptimizedScene from '@components/optimizedScene';
import useCommonStyles from '@config/useCommonStyles';
import { useAppSelector } from '@store/hooks';
import useStyles from './useStyles';
import useScale from '@utils/useScale';
import useProfileState from './useProfileState';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';

const Profile: React.FC<any> = props => {
  const { colors } = useTheme();
  const styles = useStyles();
  const commonStyles = useCommonStyles();
  const { theme } = useAppSelector(state => state.other);
  const { ms } = useScale();
  const { goBack } = useNavigation();

  const {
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
  } = useProfileState();

  const handleSavePress = () => {
    updateProfile();
  };

  return (
    <>
      <DynamicHeader background={{ type: 'solid', color: colors.primary }}>
        <CommonHeader title="Profile" />
      </DynamicHeader>
      <OptimizedScene>
        <View style={[styles.container]}>
          <View style={[styles.innerContainer]}>
            <Text style={styles.label}>First Name</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons
                name="person"
                size={ms(20)}
                color={colors.text}
                style={styles.icon}
              />
              <TextInput
                style={styles.input}
                value={firstName}
                onChangeText={setFirstName}
                placeholder="First Name"
              />
            </View>

            <Text style={styles.label}>Last Name</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons
                name="person"
                size={ms(20)}
                color={colors.text}
                style={styles.icon}
              />
              <TextInput
                style={styles.input}
                value={lastName}
                onChangeText={setLastName}
                placeholder="Last Name"
              />
            </View>

            <Text style={styles.label}>Mobile Number</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons
                name="phone"
                size={ms(20)}
                color={colors.text}
                style={styles.icon}
              />
              <TextInput
                style={styles.input}
                value={mobileNo}
                onChangeText={setMobileNo}
                placeholder="Mobile Number"
              />
            </View>

            <Text style={styles.label}>Birth Date</Text>
            <View style={styles.inputContainer}>
              <MaterialIcons
                name="date-range"
                size={ms(20)}
                color={colors.text}
                style={styles.icon}
              />
              <TextInput
                style={styles.input}
                value={birthDate}
                onChangeText={setBirthDate}
                placeholder="Birth Date"
              />
            </View>
            <Text style={styles.label}>Gender</Text>
            <View style={styles.genderContainer}>
              <TouchableOpacity
                style={[
                  styles.genderOption,
                  gender?.toLowerCase() === 'male' && styles.genderOptionSelected, // Use gender here
                ]}
                onPress={() => handleGenderChange('Male')}>
                <Text
                  style={[
                    styles.genderText,
                    gender?.toLowerCase() === 'male' && styles.genderTextSelected, // Use gender here
                  ]}>
                  Male
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.genderOption,
                  gender?.toLowerCase() === 'female' && styles.genderOptionSelected, // Use gender here
                ]}
                onPress={() => handleGenderChange('Female')}>
                <Text
                  style={[
                    styles.genderText,
                    gender?.toLowerCase() === 'female' && styles.genderTextSelected, // Use gender here
                  ]}>
                  Female
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleSavePress}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </OptimizedScene>
    </>
  );
};

export default Profile;