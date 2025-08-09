import { Link, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const loginpassword = () => {
    const router = useRouter();
    return (
        <View style={screenStyles.container}>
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
                >Sign in</Text>
                <View
                    style={{
                        backgroundColor: '#f0f0f0',
                        paddingVertical: 6,
                        borderRadius: 5,
                    }}
                >
                    <TextInput
                        style={{
                            borderColor: '#ccc',
                            paddingHorizontal: 19,
                            borderRadius: 5,
                        }}
                        secureTextEntry={true}
                        autoCapitalize="none"
                        placeholder="Password" />
                </View>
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
                <View
                    style={{
                        marginTop: 15,
                        flexDirection: 'row',
                        gap: 5,
                    }}
                >
                    <Text>Forgot Password ?</Text>
                    <Link href="./forgotpassword" asChild>
                        <Text style={{ fontWeight: "bold", }}>Reset</Text>
                    </Link>
                </View>
            </View>
        </View>
    );
}

export default loginpassword;

const screenStyles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 26,
        paddingVertical: 30,
        backgroundColor: '#fff',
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