import React from "react";
import { View, Text, Vibration, StyleSheet } from "react-native";
import CustomButton from "../components/components";
import { useNavigation } from '@react-navigation/native';


function handleAlert() {
  alert("Hello Metal");
  // Vibrate device on press
  Vibration.vibrate(100);
  console.log("Button pressed!");
}

// NAVIGATE TO IMAGE PAGE
function navigateToImagePage(navigation: any) {
  // This function is used to navigate to the Image Page
  navigation.navigate("Image");
  console.log("Navigate to Image Page");

}


export default function HomePage() {
  // Get navigation hook
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Metallicus</Text>
      <CustomButton label="Hello Metal" onPress={handleAlert} style={styles.button} />
      <CustomButton label="DOG" onPress={() => navigateToImagePage(navigation)} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8F8F8',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 32,
    color: '#222',
    textAlign: 'center',
  },
  button: {
    marginVertical: 10,
    width: 220,
  },
});