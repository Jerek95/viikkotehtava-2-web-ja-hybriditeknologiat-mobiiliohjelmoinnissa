import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Pressable, Modal } from 'react-native';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false)

  const showModal = () => {
    setModalVisible(true)
  }

  const hideModal = () => {
    setModalVisible(false)
  }


  return (
    <View style={styles.container}>
      <Pressable onPress={showModal}>
        <Text>Show modal message</Text>
      </Pressable>
      <Modal visible = {modalVisible} style={styles.modal} onRequestClose={hideModal}>
        <Text style={styles.modalText}>This is modal.</Text>
        <Pressable onPress={hideModal}>
          <Text style={styles.modalText}>Close</Text>
        </Pressable>
      </Modal>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modal: {
    flex: 1,
    backgroundColor: '#79767646',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalText: {
    marginBottom: 80,
    marginTop: 80,
    textAlign: 'center',
  }
});
