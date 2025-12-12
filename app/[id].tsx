import { useLocalSearchParams } from "expo-router"
import React from "react"
import { Text, View } from "react-native"

const IDScreen = () => {
    const params = useLocalSearchParams()
    return (
        <View className="flex-1 justify-center items-center">
            <Text>ID Screen</Text>
            <Text>This is a dynamic route screen.</Text>
            <Text>[ID]</Text>
            <Text>Param data : {params?.id}</Text>
        </View>
    )
}

export default IDScreen