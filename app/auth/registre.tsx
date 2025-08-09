import { Feather } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const Register = () => {
  const router = useRouter();
  return (
    <View style={screenStyles.container}>
      <View style={{
        position: 'absolute',
        top:50,
        left:20,
        backgroundColor:'#f0f0f0',
        width:50,
        height:50,
        borderRadius: "100%",
        flexDirection: "column",
        alignItems:"center",
        justifyContent:"center"
      }}>
        <Link href="./login" asChild>
          <Feather name="chevron-left" size={24} color="black" />
        </Link>
      </View>
      <View
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          marginBottom: 30,
          width: '100%',
        }}
      >
        <Text
          style={{
            fontSize: 40,
            fontWeight: 'bold',
            marginBottom: 30,
          }}
        >Create Account</Text>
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
            autoCapitalize="none"
            placeholder="Frist Name" />
        </View>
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
            autoCapitalize="none"
            placeholder="Last Name" />
        </View>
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
            autoCapitalize="none"
            placeholder="Email Address" />
        </View>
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
            autoCapitalize="none"
            secureTextEntry={true}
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
          onPress={() => router.push('./login')}
        ><Text style={{
          color: '#fff',
          fontSize: 18,
        }}>Continue</Text>
        </Pressable>
        <View
          style={{
            marginTop: 15,
            flexDirection: 'row',
            gap: 5,
          }}
        >
          <Text>I have an Account ? </Text>
          <Link href="./login" asChild>
            <Text style={{ fontWeight: "bold", }}>Sign in</Text>
          </Link>
        </View>
      </View>
    </View>
  );
}

export default Register;

const screenStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 26,
    paddingVertical: 30,
    backgroundColor: '#fff',
    position: 'relative'
  }
})

