import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');
const scale = width / 375;

const contactData = [
  {
    id: '1',
    name: 'Abhishek Bro',
    status: 'Online',
    avatar: 'https://i.pravatar.cc/100?img=1',
  },
  {
    id: '2',
    name: 'Balram vai',
    status: 'Last seen today at 2:30 PM',
    avatar: 'https://i.pravatar.cc/100?img=3',
  },
  {
    id: '3',
    name: 'Digital Ghumti Team',
    status: 'Online',
    avatar: 'https://i.pravatar.cc/100?img=4',
  },
  {
    id: '4',
    name: 'Jeeven vai',
    status: 'Last seen yesterday',
    avatar: 'https://i.pravatar.cc/100?img=5',
  },
  {
    id: '5',
    name: 'Niranjan vai UX Designer',
    status: 'Online',
    avatar: 'https://i.pravatar.cc/100?img=2',
  },
];

const ContactsScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const renderContactItem = ({ item }: { item: typeof contactData[0] }) => (
    <TouchableOpacity
      style={styles.contactItem}
      onPress={() => navigation.navigate('Chat', { name: item.name, avatar: item.avatar })}
    >
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.contactInfo}>
        <Text style={styles.contactName}>{item.name}</Text>
        <Text style={styles.contactStatus}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={contactData}
        renderItem={renderContactItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contactItem: {
    flexDirection: 'row',
    padding: 16 * scale,
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  avatar: {
    width: 50 * scale,
    height: 50 * scale,
    borderRadius: 25 * scale,
    marginRight: 16 * scale,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16 * scale,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 4,
  },
  contactStatus: {
    fontSize: 14 * scale,
    color: '#666666',
  },
});

export default ContactsScreen;
