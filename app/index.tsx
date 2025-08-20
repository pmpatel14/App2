import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import ReactNativeModal from 'react-native-modal';

const Home = () => {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Button title="Open Modal" onPress={() => setVisible(true)} />

      <ReactNativeModal
        isVisible={visible}
        onBackdropPress={() => setVisible(false)} 
        onBackButtonPress={() => setVisible(false)}
        animationIn='slideInRight'
        animationOut="slideOutDown"
        useNativeDriver
      >
        <View style={styles.modalBox}>
          <Text style={styles.modalText}>Welcome to the Modal!</Text>
          <Button title="Close Modal" onPress={() => setVisible(false)} />
        </View>
      </ReactNativeModal>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBox: {
    backgroundColor: 'white',
    height: 200,
    borderRadius: 10,
    padding: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
