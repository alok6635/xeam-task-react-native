import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import SignupForm from './src/components/SignupForm';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.text}>Form Data</Text>
      </View>
      <SignupForm />
    </SafeAreaView>
  );
}
export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  text:{
    fontSize:22,
    fontWeight:500,
    textAlign:'center',
    paddingTop:5,
    paddingBottom:5,
    color:"red",
    backgroundColor:'#000'
  
  }
})