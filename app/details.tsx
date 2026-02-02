import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";


export default function Details() {
    const params = useLocalSearchParams()

  
    // console.log(params);

    // useEffect(() => {}, [])

    // async function fetchPokemanByName(name: string) {
    //     try {
            
    //     } catch (e) {
    //         console.log(e),
    //     }
    // }

    return (
    <ScrollView contentContainerStyle={{
      gap: 16,
      padding: 16,
      borderRadius: 20,
    }}>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

})

