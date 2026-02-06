import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const Accordion = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => setIsOpen(!isOpen)} style={styles.titleContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.indicator}>{isOpen ? '-' : '+'}</Text>
      </Pressable>
      {isOpen && <View style={styles.content}>{children}</View>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#F7F7F7',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  indicator: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    padding: 15,
  },
});

export default Accordion;
