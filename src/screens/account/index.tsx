import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {useTheme} from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {ScrollView} from 'react-native-gesture-handler';
import useStyles from './useStyles';
import useCommonStyles from '@config/useCommonStyles';
import OptimizedScene from '@components/optimizedScene';
import ConfirmModal from '@src/components/confirmModal';
import Item from './item';
import useScale from '@utils/useScale';
import {ROUTER} from '@navigations/routes';
import {deleteAccount, logout} from '@src/store/slices/user';
import {useAppDispatch, useAppSelector} from '@src/store/hooks';
import DynamicHeader from '@components/header';

const AccountHeaderContent = () => {
  const styles = useStyles();
  const {colors} = useTheme();
  const commonStyles = useCommonStyles();
  const {ms} = useScale();
  const {isAuthenticated, user} = useAppSelector(state => state.user);

  return (
    <>
      {isAuthenticated ? (
        <View style={styles.accountCard}>
          <Text style={[commonStyles.headText, styles.accountHeading]}>
            Account
          </Text>
          <View style={styles.profileInfoContainer}>
            <Ionicons
              name="person-circle"
              size={ms(70)}
              color="#fff"
              style={styles.accountIcon}
            />
            <View style={styles.userInfo}>
              <Text style={styles.fullName}>{user?.full_name}</Text>
              <Text style={styles.email}>{user?.email}</Text>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.accountCard}>
          <Text style={[commonStyles.headText, styles.accountHeading]}>
            Guest User
          </Text>
          <View style={styles.profileInfoContainer}>
            <Ionicons
              name="person-circle-outline"
              size={ms(70)}
              color="#fff"
              style={styles.accountIcon}
            />
            <View style={styles.userInfo}>
              <Text style={styles.fullName}>
                Log in to manage your account
              </Text>
            </View>
          </View>
        </View>
      )}
    </>
  );
};
const Account = (props: any) => {
  const {colors} = useTheme();
  const {ms} = useScale();
  const styles = useStyles();
  const commonStyles = useCommonStyles();
  const dispatch = useAppDispatch();
  const {isAuthenticated, user} = useAppSelector(state => state.user);
  const [confirmLogoutVisible, setConfirmLogoutVisible] = useState(false);
  const [deleteAccountModalVisible, setDeleteAccountModalVisible] =
    useState(false);

    // Define the backgrounds for the header; loggedInGradient is temporary
  const loggedInGradient = {
    type: 'gradient' as const,
    colors: [ colors.primary, colors.secondary ],
  };
  const guestGradient = {
    type: 'gradient' as const,
    colors: ['#e0e0e0', '#bdbdbd'],
  };


  const contentList = isAuthenticated
    ? [
        'profile',
        'orders',
        'address',
        'change-password',
        'review',
        'settings',
        'privacy-policy',
        'contact',
        'delete-account',
        'logout',

      ]
    : [ 'login', 'settings', 'privacy-policy', 'contact'];

  const renderContent = (
    key:
      | 'profile'
      | 'orders'
      | 'address'
      | 'change-password'
      | 'review'
      | 'settings'
      | 'privacy-policy'
      | 'contact'
      | 'logout'
      | 'delete-account'
      | 'login',
    index: number,
  ) => {
    switch (key) {
      case 'profile':
         return (
            <Item
               key="profile"
               name="Profile"
               onPress={() => {
                 props.navigation.navigate(ROUTER.PROFILE);
               }}
               icon=""
               index={index}
               alternativeIcon={
                  <MaterialIcons
                     color={colors.primary}
                     name="person"
                     size={ms(25)}
                     style={styles.leftIcon}
                  />
               }
            />
         );

      case 'orders':
        return (
          <Item
            key="orders"
            name="Orders"
            onPress={() => {
              props.navigation.navigate(ROUTER.ORDERS);
            }}
            icon=""
            index={index}
            alternativeIcon={
              <MaterialIcons
                color={colors.primary}
                name="local-mall"
                size={ms(20)}
                style={styles.leftIcon}
              />
            }
          />
        );

      case 'address':
        return (
          <Item
            key="address"
            name="Addresses"
            onPress={() => {
              props.navigation.navigate(ROUTER.ADDRESSES);
            }}
            icon=""
            index={index}
            alternativeIcon={
              <FontAwesome
                color={colors.primary}
                name="address-card"
                size={ms(20)}
                style={styles.leftIcon}
              />
            }
          />
        );
      case 'change-password':
        return (
          <Item
            key="change-password"
            name="Change Password"
            onPress={() => {
              props.navigation.navigate(ROUTER.CHANGE_PASSWORD);
            }}
            icon=""
            index={index}
            alternativeIcon={
              <MaterialCommunityIcons
                color={colors.primary}
                name="key-change"
                size={ms(20)}
                style={styles.leftIcon}
              />
            }
          />
        );
      case 'review':
        return (
          <Item
            key="review"
            name="Reviews"
            onPress={() => {
              props.navigation.navigate(ROUTER.REVIEWS);
            }}
            icon=""
            index={index}
            alternativeIcon={
              <MaterialIcons
                color={colors.primary}
                name="rate-review"
                size={ms(20)}
                style={styles.leftIcon}
              />
            }
          />
        );

      case 'settings':
        return (
          <Item
            key="settings"
            name="Settings"
            onPress={() => {
              props.navigation.navigate(ROUTER.SETTINGS);
            }}
            icon="settings"
            index={index}
          />
        );
      case 'privacy-policy':
        return (
          <Item
            key="privacy-policy"
            name="Privacy Policy"
            onPress={() => {
                props.navigation.navigate(ROUTER.PRIVACY);
            }}
            icon="document-text"
            index={index}
          />
        );
      case 'contact':
        return (
          <Item
            key="contact"
            name="Contact Us"
            onPress={() => {
                            props.navigation.navigate(ROUTER.CONTACT_US);
                        }}
            icon="call"
            index={index}
          />
        );
      case 'login':
        return (
           <Item
              key="login"
              name="Login / Signup"
              onPress={() => {
              // Navigate to the Auth modal, starting with the login screen
                props.navigation.navigate(ROUTER.AUTH, {screen: 'login'});
              }}
              icon="log-in" // Use a suitable Ionicons name
              index={index}
           />
        );
      case 'logout':
        return (
          <Item
            key="logout"
            name="Sign Out"
            onPress={() => setConfirmLogoutVisible(true)}
            icon="log-out"
            index={index}
          />
        );
      case 'delete-account':
        return (
          <Item
            key="delete-account"
            name="Delete Account"
            onPress={() => setDeleteAccountModalVisible(true)}
            icon=""
            index={index}
            alternativeIcon={
              <MaterialCommunityIcons
                color={colors.primary}
                name="account-remove"
                size={ms(20)}
                style={styles.leftIcon}
              />
            }
          />
        );
    }
  };

  return (
    <>
      <ConfirmModal
        key="logout-modal"
        confirmText="Are you sure to Logout? Please confirm to logout of this application."
        onCancel={() => setConfirmLogoutVisible(false)}
        onConfirm={() => {
          setConfirmLogoutVisible(false);
          dispatch(logout());
        }}
        open={confirmLogoutVisible}
        setOpen={setConfirmLogoutVisible}
      />
      <ConfirmModal
          key="delete-modal"
          confirmText="Are you sure to Delete your account? Please confirm to delete your account."
          onCancel={() => setDeleteAccountModalVisible(false)}
          onConfirm={() => {
            setDeleteAccountModalVisible(false);
            if (user?.username) { // Check if username exists
              console.log('Deleting account for username:', user?.username);
              dispatch(deleteAccount(user?.username)); // Pass the username
            } else {
              console.error('Username not found, cannot delete account.');
            }
          }}
          open={deleteAccountModalVisible}
          setOpen={setDeleteAccountModalVisible}
        />
      <OptimizedScene>
        <DynamicHeader
          background={isAuthenticated ? loggedInGradient : guestGradient}
          height={ms(120)} // Adjust height as needed
          paddingBottom={ms(20)}
        >
          <AccountHeaderContent />
        </DynamicHeader>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentContainer}>
          <Text style={commonStyles.headText}>Account Settings</Text>
          <View style={styles.innerContainer}>
            {contentList.map((key, index) => renderContent(key as any, index))}
          </View>
        </ScrollView>
      </OptimizedScene>
    </>
  );
};

export default Account;
