import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AboutScreen = (props) => {
    // console.warn(props.route.params)
    const details =props.route.params;
  return (
    <View style={styles.main}>
      <Text style={{fontSize:40}}>AboutScreen</Text>
      <Text>nae: {details.name}</Text> 
      <Text>email: {details.email}</Text>
    </View>
  )
}

export default AboutScreen

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems:"center",
  },
  
})