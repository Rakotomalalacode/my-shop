import { Link, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Profile() {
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
              // borderWidth: 1,
              borderColor: '#ccc',
              paddingHorizontal: 19,
              borderRadius: 5,
            }}
            autoCapitalize="none"
            placeholder="Email Address" />
        </View>
        <Pressable
          style={{
            backgroundColor: '#8E6CEF',
            padding: 15,
            borderRadius: 300,
            alignItems: 'center',
            marginTop: 15,
          }}
          onPress={() => router.push('../auth/loginpassword')}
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
          <Text>Don't have an Account ? </Text>
          <Link href="../auth/registre" asChild>
            <Text style={{ fontWeight: "bold", }}>Create One</Text>
          </Link>
        </View>
        <View
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            marginTop: 20,
          }}
        >
          <Pressable style={screenStyles.presablebtn}>
            <Image style={screenStyles.images} source={require('../../assets/icons/appel.png')} />
            <Text style={screenStyles.textptn}>Continue With Apple</Text>
          </Pressable>
          <Pressable style={screenStyles.presablebtn}>
            <Image style={screenStyles.images} source={require('../../assets/icons/Google.png')} />
            <Text style={screenStyles.textptn}>Continue With Google</Text>
          </Pressable>
          <Pressable style={screenStyles.presablebtn}>
            <Image style={screenStyles.images} source={require('../../assets/icons/Facebook.png')} />
            <Text style={screenStyles.textptn}>Continue With Facebook</Text>
          </Pressable>
        </View>
      </View>
      </View>
      );
}

      const screenStyles = StyleSheet.create({
        container: {
        flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 26,
      paddingVertical: 30,
      backgroundColor: '#fff',
  },
      images: {
        width: 36,
      height: 36,
      objectFit: 'contain',
      position: 'absolute',
      top: 8,
      left: 10,
  },
      presablebtn: {
        position: 'relative',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 100,
      padding: 15,
      borderRadius: 300,
      backgroundColor: '#f0f0f0', 
  },
      textptn: {
        color: '#000',
      fontSize: 16,
      textAlign: 'center',
      width: '100%',

  }
})



// <View style={screenStyles.container}>
//   <Text>🔍 Page de recherche</Text>
// </View>