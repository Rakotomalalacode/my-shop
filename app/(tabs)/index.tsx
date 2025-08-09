import { Link } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { screenStyles } from '../../styles/StyleSheet';

interface categorie {
  id: string,
  name: string,
  image: any,
}

interface Topselling {
  id: string,
  image: any,
  name: string
  price: number
}

const Categories: categorie[] = [
  {
    id: 'dfgaerthjkhdkjkjfgsfgj',
    name: 'Hoodies',
    image: require('../../assets/categorier/Ellipse1.png')
  },
  {
    id: 'dfgtrtrtrhoiiujkhdfgsfgj',
    name: 'Shorts',
    image: require('../../assets/categorier/Ellipse2.png')
  },
  {
    id: 'dfghuyuyuujcvbnkhdfgsfgj',
    name: 'Shoes',
    image: require('../../assets/categorier/Ellipse3.png')
  },
  {
    id: 'dfghjkhuyuyuyydbvfcdxfgsfgj',
    name: 'Bag',
    image: require('../../assets/categorier/Ellipse4.png')
  },
  {
    id: 'dfghjkhdyuyuyuyfertgsfgj',
    name: 'Accessoires',
    image: require('../../assets/categorier/Ellipse5.png')
  },
]

const Topselling: Topselling[] = [
  {
    id: 'dfgtytythjkhdfertgsfgj',
    name: "Men's Herrington Jacket",
    image: require('../../assets/shop/Rectangle1.png'),
    price: 29.99
  },
  {
    id: 'dfgytytythjkhdfertgsfgj',
    name: "Max Cirro Men's Slides",
    image: require('../../assets/shop/Rectangle2.png'),
    price: 19.99
  },
  {
    id: 'dfghjytytytkhdfertgsfgj',
    name: "Men's Herrington Jacket",
    image: require('../../assets/shop/Rectangle3.png'),
    price: 49.99
  },
  {
    id: 'dfghjkzeytytyyzezezzhdfertgsfgj',
    name: "Men's Herrington Jacket",
    image: require('../../assets/shop/Rectangle4.png'),
    price: 29.99
  },
  {
    id: 'dfghdsdsdytytyjkhdfertgsfgj',
    name: "Max Cirro Men's Slides",
    image: require('../../assets/shop/Rectangle5.png'),
    price: 19.99
  },
  {
    id: 'dfghjkhdfvcvcvcyuyuycvertgsfgj',
    name: "Men's Herrington Jacket",
    image: require('../../assets/shop/Rectangle6.png'),
    price: 49.99
  },
]
export default function Home(this: any) {
  return (
    <View style={[screenStyles.container, { gap: 12 }]}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingVertical: 12,
          paddingHorizontal: 20,
        }}
      >
        <Image
          source={require('../../assets/user/profile.png')}
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: '#f0f0f0',
          }}
        />
        <View>
          <Link
            style={{
              flex: 1,
              width: 50,
              height: 50,
              borderRadius: 25,
              padding: 12,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#8E6CEF'
            }}
            href="/">
            <Image
              source={require('../../assets/icons/bag2.png')}
              style={{ width: 100, height: 100, objectFit: 'contain' }}
            />
          </Link>
        </View>
      </View>
      <ScrollView
        horizontal={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      >
        <Link style={{ paddingHorizontal: 20, }} href="/profile" >
          <View
            style={{
              flexDirection: 'row',
              gap: 12,
              width: '100%',
              paddingHorizontal: 12,
              paddingVertical: 12,
              alignItems: 'center',
              backgroundColor: '#f0f0f0',
              borderRadius: 25,
            }}
          >
            <Image
              source={require('../../assets/icons/searchnormal1.png')}
              style={{ width: 20, height: 20, objectFit: 'contain', }}
            />
            <Text>Search</Text>
          </View>
        </Link>
        <View style={styles.allcategorie}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
          }}>
            <View>
              <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>Categories</Text>
            </View>
            <Link href="../screens/categories">
              <Text>See All</Text>
            </Link>
          </View>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            style={{
              flexDirection: 'row',
              paddingHorizontal: 5,
            }}
          >
            {Categories.map((index) => (
              <Link key={index.id} href={`/screens/dettailcategorie?id=${index.id}&name=${encodeURIComponent(index.name)}`}>
                <View
                  key={index.id}
                  style={{
                    flexDirection: 'column',
                    alignItems: 'center',
                  gap: 6,
                  justifyContent: 'center',
                  paddingHorizontal: 12,
                }}
              >
                <Image
                  source={index.image}
                  style={{ width: 60, height: 60, objectFit: 'contain', borderRadius: 25 }}
                />
                <Text>{index.name}</Text>
              </View>
              </Link>
            ))}
          </ScrollView>
        </View>
        <View style={styles.allcategorie}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
          }}>
            <View>
              <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>Top Selling</Text>
            </View>
            <Link href="../screens/categories">
              <Text>See All</Text>
            </Link>
          </View>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            style={{
              flexDirection: 'row',
              paddingHorizontal: 20,
            }}
          >
            {Topselling.map((index) => (
              <View
                key={index.id}
                style={{
                  flexDirection: 'column',
                  gap: 6,
                  marginRight: 16,
                  justifyContent: 'center',
                  borderRadius: 13,
                  paddingBottom: 12,
                  backgroundColor: '#f0f0f0',
                  position: 'relative'
                }}
              >
              <Image
                  source={require('../../assets/icons/heart.png')}
                  style={{ width: 20, height: 20, objectFit: 'cover', top:10, right:10, zIndex:1, position:'absolute' }}
                />
                <Image
                  source={index.image}
                  style={{ width: 170, height: 250, objectFit: 'cover', borderTopLeftRadius: 13, borderTopRightRadius: 13 }}
                />
                <Text style={{ marginLeft: 10, }}>{index.name}</Text>
                <Text style={{ marginLeft: 10, fontSize: 16, fontWeight: 'bold', textAlign: "left" }}>$ {index.price}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
                <View style={styles.allcategorie}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
          }}>
            <View>
              <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#8E6CEF' }}>New In</Text>
            </View>
            <Link href="../screens/categories">
              <Text>See All</Text>
            </Link>
          </View>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            style={{
              flexDirection: 'row',
              paddingHorizontal: 20,
            }}
          >
            {Topselling.map((index) => (
              <View
                key={index.id}
                style={{
                  flexDirection: 'column',
                  gap: 6,
                  marginRight: 16,
                  justifyContent: 'center',
                  borderRadius: 13,
                  paddingBottom: 12,
                  backgroundColor: '#f0f0f0',
                  position: 'relative'
                }}
              >
                <Image
                  source={require('../../assets/icons/heart.png')}
                  style={{ width: 20, height: 20, objectFit: 'cover', top:10, right:10, zIndex:1, position:'absolute' }}
                />
                <Image
                  source={index.image}
                  style={{ width: 170, height: 250, objectFit: 'cover', borderTopLeftRadius: 13, borderTopRightRadius: 13 }}
                />
                <Text style={{ marginLeft: 10, }}>{index.name}</Text>
                <Text style={{ marginLeft: 10, fontSize: 16, fontWeight: 'bold', textAlign: "left" }}>$ {index.price}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </View>

  );
}

const styles = StyleSheet.create({
  allcategorie: {
    width: '100%',
    paddingTop: 5,
    paddingHorizontal: 3,
    flexDirection: 'column',
    gap: 12,
    marginTop: 16
  }
})
