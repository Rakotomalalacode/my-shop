import { Feather } from "@expo/vector-icons";
import { Link, useLocalSearchParams } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";

interface Topselling {
  id: string,
  image: any,
  name: string
  price: number
}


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


const dettailcategorie = () => {
    const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
    return (

        <View

            style={{
                paddingVertical: 20,
                backgroundColor: '#fff',
                flex: 1,
                flexDirection: 'column',
                width: '100%',
                position: 'relative',
            }}
        >
            <View style={{
                backgroundColor: '#f0f0f0',
                width: 50,
                height: 50,
                margin: 20,
                borderRadius: "100%",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 1
            }}>
                <Link href="/" asChild>
                    <Feather name="chevron-left" size={24} color="black" />
                </Link>
            </View>
            <ScrollView
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
            >
                <View
                    style={{
                        width: '100%',
                        paddingHorizontal: 12,
                    }}
                >
                    <View
                        style={{
                            width: '100%',
                            paddingHorizontal: 12,
                            flexDirection: 'column',
                            gap: 20,
                        }}
                    >
                        <Text style={{ fontSize: 25, fontWeight: 'bold' }}>{name} (240)</Text>

                        <View
                            style={{
                                flexDirection: "row",
                                flexWrap: "wrap",
                                justifyContent: "space-between",
                                gap: 20,
                            }}
                        >
                           {Topselling.map((index) => (
                                         <View
                                           key={index.id}
                                           style={{
                                             flexDirection: 'column',
                                             gap: 6,
                                             justifyContent: 'center',
                                             borderRadius: 13,
                                             paddingBottom: 12,
                                             width: "46%",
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
                                             style={{ width: "100%", height: 250, objectFit: 'cover', borderTopLeftRadius: 13, borderTopRightRadius: 13 }}
                                           />
                                           <Text style={{ marginLeft: 10, }}>{index.name}</Text>
                                           <Text style={{ marginLeft: 10, fontSize: 16, fontWeight: 'bold', textAlign: "left" }}>$ {index.price}</Text>
                                         </View>
                                       ))}

                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};


export default dettailcategorie;