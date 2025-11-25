import { TouchableOpacity, View, Text } from "react-native";


export default function Home({navigate}) {
    return (
        <View>
            <TouchableOpacity onPress={()=> navigate('Login')}> 
                <Text>
                    Login
                </Text>
            </TouchableOpacity>
        </View>
    )
}
