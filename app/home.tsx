import { Link } from "expo-router"
import React from "react"
import { Text, View } from "react-native"

const home = () => {
  return (
    <View className="flex-1 justify-center items-center">
      <Text>Home</Text>

      <Link href={"/"} className="bg-black border text-white p-2 rounded-lg mb-4">
        Back
    </Link>
    </View>
  )
}

export default home