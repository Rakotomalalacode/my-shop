import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";

interface categorie {
  id: string,
  name: string,
  image: any,
}


const Categorieslist: categorie[] = [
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
  {
    id: 'dfghuyuyufhfhfhhujcvbnkhdfgsfgj',
    name: 'Shoes',
    image: require('../../assets/categorier/Ellipse3.png')
  },
  {
    id: 'dfghjkhuyuyuyydpopopobvfcdxfgsfgj',
    name: 'Bag',
    image: require('../../assets/categorier/Ellipse4.png')
  },
  {
    id: 'dfghjbvbvbvkhdyuyuyuyfertgsfgj',
    name: 'Accessoires',
    image: require('../../assets/categorier/Ellipse5.png')
  },
]


const Categories = () => {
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
        margin:20,
        borderRadius: "100%",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex:1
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
            <Text style={{ fontSize: 25, fontWeight: 'bold' }}>Shop by Categories</Text>

            {Categorieslist.map((item) => (
              <Link
                key={item.id}
                href={`./dettailcategorie?id=${item.id}&name=${item.name}`}
              >
                <View
                  style={{
                    backgroundColor: '#f0f0f0',
                    padding: 12,
                  borderRadius: 8,
                  flexDirection: 'row',
                  alignItems: 'center',
                  width: '100%',
                  marginTop: 15,
                  gap: 20
                }}
              >
                <Image
                  source={item.image}
                  style={{ width: 50, height: 50 }}
                />
                <Text >{item.name}</Text>
              </View>
              </Link>
            ))}

          </View>
        </View>
      </ScrollView>
    </View>
  );
};


export default Categories;