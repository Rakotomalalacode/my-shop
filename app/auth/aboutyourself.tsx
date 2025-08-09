import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const aboutyourself = () => {
    const [selectedGender, setSelectedGender] = useState<'men' | 'women' | null>(null);

    const isSelected = (gender: 'men' | 'women') => selectedGender === gender;
    return (
        <View>
            <Text
                style={{
                    fontSize: 25,
                    textAlign: 'center',
                }}
            >Tell us about yourself</Text>
            <Text
                style={{
                    fontSize: 15,
                }}
            >Who do you shop for ?</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 20 }}>
                <TouchableOpacity
                    onPress={() => setSelectedGender('men')}
                    style={{
                        backgroundColor: isSelected('men') ? '#8E6CEF' : '#eee',
                        paddingVertical: 12,
                        paddingHorizontal: 20,
                        width: 150,
                        borderRadius: 25,
                    }}
                >
                    <Text style={{ color: isSelected('men') ? '#fff' : '#000', fontWeight: 'bold', textAlign: 'center' }}>Men</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setSelectedGender('women')}
                    style={{
                        backgroundColor: isSelected('women') ? '#8E6CEF' : '#eee',
                        paddingVertical: 12,
                        width: 150,
                        paddingHorizontal: 20,
                        borderRadius: 25,
                    }}
                >
                    <Text style={{ color: isSelected('women') ? '#fff' : '#000', fontWeight: 'bold', textAlign: 'center' }}>Women</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default aboutyourself