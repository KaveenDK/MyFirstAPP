import { Link } from "expo-router"
import { useState } from "react"
import {
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native"
import "../global.css"

const App = () => {
  const [data, setData] =  useState("")
  return (
    <View 
        style={style.container} 
        className={
            "background: bg-gray-100 p-6"
            }>
            <Link href={"/home"} className="bg-black border text-white p-2 rounded-lg mb-4">
                Home
            </Link>
            <Text 
                style={style.text}
                className={
                    "text: text-red-500 mb-4 background: bg-yellow-200 p-2 rounded-lg"
                    }
                >Hello, AMD!</Text>
            <TextInput 
                value={data}
                onChangeText={setData}
            />
            <TouchableOpacity>
                <Text
                    className={
                        "background: bg-green-500 text-white p-4 rounded-lg mt-4"
                    }
                >Click Me</Text>
            </TouchableOpacity>
            <Image
                source={{uri: "https://reactnative.dev/img/tiny_logo.png"}}
                style={{width: 64, height: 64, marginTop: 20}}
                className={"border: border-4 border-purple-500 rounded-full"}
            ></Image>
            <Link href={"/1234"} className="bg-black border text-white p-2 rounded-lg mb-4">
                Test
            </Link>
            {/* <Link href={"/test/sample"} className="bg-black border text-white p-2 rounded-lg mb-4">
                Sample
            </Link> */}
            <Link href={"/test"} className="bg-black border text-white p-2 rounded-lg mb-4">
                Index Page
            </Link>
            {/* <Link href={"/test/1234"} className="bg-black border text-white p-2 rounded-lg mb-4">
                Defult
            </Link> */}
            <Link href={"/login"} className="bg-black border text-white p-2 rounded-lg mb-4">
                Login
            </Link>
    </View>
  )
}

export default App

const style = StyleSheet.create({
    container: {
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center"
    },
    text: {
        fontSize: 24, 
        fontWeight: "bold",
        color: "blue"
    }
})