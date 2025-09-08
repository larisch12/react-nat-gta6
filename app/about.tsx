import { Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
    return (
        <View 
        style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
        }}>

        <Text style={{ color:'#black', fontFamily: 'Times New Roman', fontSize: 30 }}>GTA 6 será lançado em 2026 para PS5 e Xbox Series X|S, com versão para PC chegando depois. O jogo se passa em Leonida, uma versão fictícia da Flórida, com destaque para Vice City, agora mais moderna e vibrante. Os protagonistas são Lucia e Jason, um casal envolvido em crimes no estilo “Bonnie e Clyde”, enfrentando corrupção e perigos em um mundo aberto gigantesco.
            O jogo promete gráficos impressionantes, uma história cinematográfica e uma liberdade ainda maior para explorar cidades, culturas e situações intensas. A Rockstar está apostando alto, e GTA 6 já é considerado um dos títulos mais ambiciosos da história dos games.</Text>
        <Link href='./about'/>
    </View>
    )
}

