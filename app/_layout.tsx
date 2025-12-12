import { Link, Slot } from "expo-router"
import React from "react"
import { Text, View } from "react-native"

const RootLayout = () => {
  return (
    <View className="flex-1 w-full">
      <Slot />
      <View className="bg-blue-500 w-full p-5 mb-20">
        <Text className="text-white font-bold mb-4">Navigation Links:</Text>
        <Link href="/home">Home</Link>
        <Link href={"/1234" as any}>Test</Link>
        <Link href="/test/sample">Sample</Link>
        <Link href={"/test/1234" as any}>[ID]-1234</Link>
        <Link href="/login">LoginLink</Link>
      </View>
    </View>
  )
}

export default RootLayout