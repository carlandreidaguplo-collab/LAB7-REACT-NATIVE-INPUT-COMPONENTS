
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [description, setDescription] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const foods = [
    { id: '1', name: 'Adobo' },
    { id: '2', name: 'Sinigang' },
    { id: '3', name: 'Sisig' },
    { id: '4', name: 'Fried Rice' },
    { id: '5', name: 'Lechon' },
  ];

  const theme = darkMode ? styles.dark : styles.light;

  return (
    <SafeAreaView style={[styles.container, theme]}>
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={[styles.food, { color: darkMode ? 'white' : 'black' }]}>
            {item.name}
          </Text>
        )}
        ListHeaderComponent={
          <View>
            <Text style={[styles.title, { color: darkMode ? 'white' : 'black' }]}>
              Lab 7: React Native Input Components
            </Text>

            <Text style={[styles.label, { color: darkMode ? 'white' : 'black' }]}>
              Name
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={name}
              onChangeText={setName}
            />

            <Text style={[styles.greeting, { color: darkMode ? 'white' : 'black' }]}>
              Hello, {name}!
            </Text>

            <Text style={[styles.label, { color: darkMode ? 'white' : 'black' }]}>
              Age
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your age"
              keyboardType="numeric"
              value={age}
              onChangeText={setAge}
            />

            <Text style={[styles.label, { color: darkMode ? 'white' : 'black' }]}>
              Password
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />

            <Text style={[styles.label, { color: darkMode ? 'white' : 'black' }]}>
              Description
            </Text>

            <TextInput
              style={[styles.input, styles.multiline]}
              placeholder="Enter a description"
              multiline={true}
              value={description}
              onChangeText={setDescription}
            />

            <Text style={[styles.sectionTitle, { color: darkMode ? 'white' : 'black' }]}>
              Counter
            </Text>

            <View style={styles.counter}>
              <Button
                title="-"
                onPress={() => setCount(count - 1)}
              />

              <Text style={[styles.count, { color: darkMode ? 'white' : 'black' }]}>
                {count}
              </Text>

              <Button
                title="+"
                onPress={() => setCount(count + 1)}
              />
            </View>

            <Text style={[styles.sectionTitle, { color: darkMode ? 'white' : 'black' }]}>
              Pressable Button
            </Text>

            <Pressable
              onPress={() => setCount(0)}
              style={({ pressed }) => [
                styles.pressable,
                { backgroundColor: pressed ? '#5555cc' : '#2196F3' }
              ]}
            >
              <Text style={styles.pressableText}>
                RESET COUNTER
              </Text>
            </Pressable>

            <Text style={[styles.sectionTitle, { color: darkMode ? 'white' : 'black' }]}>
              Dark Mode
            </Text>

            <View style={styles.switchContainer}>
              <Text style={{ color: darkMode ? 'white' : 'black' }}>
                {darkMode ? 'Dark Mode ON' : 'Dark Mode OFF'}
              </Text>

              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
              />
            </View>

            <Text style={[styles.sectionTitle, { color: darkMode ? 'white' : 'black' }]}>
              Alert
            </Text>

            <Button
              title="SHOW ALERT"
              onPress={() =>
                Alert.alert(
                  'Lab 7 Alert',
                  'This is a React Native alert dialog.',
                  [{ text: 'OK' }]
                )
              }
            />

            <Text style={[styles.sectionTitle, { color: darkMode ? 'white' : 'black' }]}>
              My Five Favorite Foods
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  light: {
    backgroundColor: '#FFFFFF',
  },
  dark: {
    backgroundColor: '#222222',
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#888888',
    padding: 12,
    borderRadius: 5,
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
    color: '#000000',
  },
  greeting: {
    fontSize: 20,
    marginBottom: 15,
  },
  multiline: {
    height: 100,
    textAlignVertical: 'top',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 12,
  },
  counter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  count: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  pressable: {
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  pressableText: {
    color: 'white',
    fontWeight: 'bold',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  food: {
    fontSize: 18,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#888888',
  },
});
