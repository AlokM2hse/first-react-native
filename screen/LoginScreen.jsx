import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'

const LoginScreen = () => {
    const navigtaion = useNavigation()
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")

    const handleInput= ()=>{
        if(!name && !email){
            return Alert.alert("name and email is required")
        }
        const details = {name, email}
        navigtaion.navigate("About",details)
    }

    return (
        <View style={styles.main}>
            <Text style={{ fontSize: 40 }}>LoginScreen</Text>
            <View style={{width:"100%",padding:20}}>
                <TextInput value={name} onChangeText={setName} placeholder='enter your name' style={styles.input}/>
                <TextInput value={email} onChangeText={setEmail} placeholder='enter your email' keyboardType="email-address" style={styles.input}/>
            </View>
            <Button title="about screen" onPress={handleInput} />
        </View>
    )
}

export default LoginScreen

const styles = StyleSheet.create({
    main: {
        flex: 1,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
    },
    input:{
        borderWidth:1,
        marginVertical:20,
        paddingHorizontal:10,
    }

})