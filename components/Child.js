import React from 'react'
import { Text, View } from 'react-native'

function Child({data}) {
    console.log("child",data)
  return (
    <View>
        <Text>{data}</Text>
    </View>
  )
}

export default Child