import { Screen } from '@/components/screen';
import { ScrollView, Text, View } from 'react-native';

export default function MachienInformationScreen() {
    return (
        <Screen>
            <ScrollView
                contentContainerClassName='p-4 gap-6'
                showsVerticalScrollIndicator={false}
            >
                <View>
                    <Text>Machine Information</Text>
                </View>
            </ScrollView>
        </Screen>
    );
}