import React from 'react';
import {View} from 'react-native';
import {useTheme} from '@react-navigation/native';

import Form from './form';
import useCommonStyles from '@config/useCommonStyles';
import OptimizedScene from '@components/optimizedScene';
import DynamicHeader from '@components/header';
import CommonHeader from '@components/header/commonHeader';


const Settings = () => {
  const {colors} = useTheme();
  const commonStyles = useCommonStyles();
  return (
    <>
      <DynamicHeader background={{type: 'solid', color: colors.background}}>
        <CommonHeader title="Settings" />
      </DynamicHeader>
      <OptimizedScene>
        <View
          style={[
            commonStyles.container,
            {backgroundColor: colors.background},
          ]}>
          <Form />
        </View>
      </OptimizedScene>
    </>
  );
};

export default Settings;
