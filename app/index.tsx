import { ScrollView, Text, View, StyleSheet, Image } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <ScrollView>
       <Image
  source={require('./download.jpg')}
    style={{ width: '100%', height: 800, marginTop: 10 }}></Image>

      <View style={styles.container}>
        <Text style={styles.text}>GTA 6 é o próximo grande lançamento da Rockstar Games, ambientado em Leonida, uma versão fictícia do sul da Flórida. Com protagonistas carismáticos e um mundo aberto ainda mais imersivo, o jogo promete redefinir o gênero de ação e aventura.</Text>
        <Link href="./about" style={styles.text}>
          Click aqui para saber mais sobre.
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontFamily: 'Times New Roman',
    fontSize: 25,

  },

});