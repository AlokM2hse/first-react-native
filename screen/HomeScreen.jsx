import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const HomeScreen = () => {
    const navigtaion=useNavigation()
  return (
    <View style={styles.main}>
      <Text style={{fontSize:40}}>HomeScreen</Text>
      <Button title="login screen" onPress={()=>navigtaion.navigate("Login")}/>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems:"center",
  },
  
})