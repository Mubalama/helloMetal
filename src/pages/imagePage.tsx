import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { CustomButton } from "../components/components";
import { useNavigation, NavigationProp } from '@react-navigation/native';


type RootStackParamList = {
  Home: undefined;
};

export default function ImagePage() {
//
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    fetch('https://dog.ceo/api/breeds/image/random')
      .then(response => response.json())
      .then(data => {
        setImageUrl(data.message);
        setLoading(false);
      })
      .catch(error => {
        setError('Error fetching dog image');
        setLoading(false);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loaded image</Text>
      {loading && <Text style={styles.statusText}>Loading...</Text>}
      {error && <Text style={styles.statusText}>{error}</Text>}
      {imageUrl && (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="contain"
        />
      )}
      <CustomButton variant="ghost" label="Back Home" onPress={() => navigation.navigate("Home")} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8F8F8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
    textAlign: 'center',
  },
  statusText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
  },
  image: {
    width: 300,
    height: 300,
    marginVertical: 16,
    borderRadius: 12,
    backgroundColor: '#EEE',
  },
  button: {
    marginTop: 24,
    width: 200,
  },
});
