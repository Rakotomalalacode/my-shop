import { Feather } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const forgotpassword = () => {
    const router = useRouter();
    return (
        <View style={screenStyles.container}>
            <View style={{
                position: 'absolute',
                top: 50,
                left: 20,
                backgroundColor: '#f0f0f0',
                width: 50,
                height: 50,
                borderRadius: "100%",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
            }}>
                <Link href="./login" asChild>
                    <Feather name="chevron-left" size={24} color="black" />
                </Link>
            </View>
            <View
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    marginBottom: 30,
                    width: '100%',
                    marginTop: 90,
                }}
            >
                <Text
                    style={{
                        fontSize: 40,
                        fontWeight: 'bold',
                        marginBottom: 30,
                    }}
                >Forgot Password</Text>
                <View
                    style={{
                        backgroundColor: '#f0f0f0',
                        paddingVertical: 6,
                        borderRadius: 5,
                    }}
                >
                    <TextInput
                        style={{
                            // borderWidth: 1,
                            borderColor: '#ccc',
                            paddingHorizontal: 19,
                            borderRadius: 5,
                        }}
                        secureTextEntry={true}

                        autoCapitalize="none"
                        placeholder="Enter Email address" />
                </View>
                <Pressable
                    style={{
                        backgroundColor: '#8E6CEF',
                        padding: 15,
                        borderRadius: 300,
                        alignItems: 'center',
                        marginTop: 15,
                    }}
                    onPress={() => router.replace('./sendpassword')}
                ><Text style={{
                    color: '#fff',
                    fontSize: 18,
                }}>Continue</Text></Pressable>
            </View>
        </View>
    );
}

export default forgotpassword;

const screenStyles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 26,
        paddingVertical: 30,
        backgroundColor: '#fff',
        position: 'relative'
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 15,
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#8E6CEF',
        paddingVertical: 15,
        borderRadius: 5,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
});