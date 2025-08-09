import { Tabs } from 'expo-router';
import { Image, Pressable } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let iconSource;

          if (route.name === 'index') iconSource = require('../../assets/icons/home.png');
          else if (route.name === 'profile') iconSource = require('../../assets/icons/profile.png');
          else if (route.name === 'notification') iconSource = require('../../assets/icons/notification.png');
          else if (route.name === 'order') iconSource = require('../../assets/icons/order.png');

          return (
            <Image
              source={iconSource}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#8E6CEF' : 'gray',
              }}
              resizeMode="contain"
            />
          );
        },
        tabBarButton: (props) => (
          <Pressable
            android_ripple={null}
            style={props.style}
            onPress={props.onPress}
          >
            {props.children}
          </Pressable>
        ),
        tabBarShowLabel: false,
        headerShown: false,
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          elevation: 0,        
          shadowOpacity: 0,    
          borderTopWidth: 0,   
          backgroundColor: '#fff',
          paddingTop: 6,
        }

      })}
    />
  );
}