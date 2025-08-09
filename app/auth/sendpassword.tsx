import { useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

const sendpassword = () => {
    const router = useRouter();
    return (
        <View
            style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                gap:20,
                backgroundColor: '#fff',
                paddingHorizontal:50
            }}
        >
            <Image
                style={{
                    width: 120,
                    height:120,
                    objectFit: 'contain'
                }}
                source={require('../../assets/icons/sendemail.png')} />
           <View >
             <Text
             style={{
                fontSize:25,
                textAlign: 'center'
             }}
             >We Sent you an Email to reset your password</Text>
            <Pressable
                style={{
                    backgroundColor: '#8E6CEF',
                    padding: 15,
                    borderRadius: 300,
                    alignItems: 'center',
                    marginTop: 15,
                }}
                onPress={() => router.replace('/')}
            ><Text style={{
                color: '#fff',
                fontSize: 18,
            }}>Continue</Text></Pressable>
           </View>
        </View>
    )
}

export default sendpassword