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

const { width } = Dimensions.get('window');
const scale = width / 375;

const callData = [
  {
    id: '1',
    name: 'Abhishek Bro',
    time: 'Today, 3:20 pm',
    avatar: 'https://i.pravatar.cc/100?img=1',
    type: 'incoming',
    status: 'missed',
  },
  {
    id: '2',
    name: 'Niranjan vai',
    time: 'Yesterday, 11:45 am',
    avatar: 'https://i.pravatar.cc/100?img=2',
    type: 'outgoing',
    status: 'completed',
  },
  {
    id: '3',
    name: 'Balram vai',
    time: 'Yesterday, 9:30 am',
    avatar: 'https://i.pravatar.cc/100?img=3',
    type: 'incoming',
    status: 'completed',
  },
];

const CallsScreen = () => {
  const renderCallItem = ({ item }: { item: typeof callData[0] }) => (
    <TouchableOpacity style={styles.callItem}>
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.callInfo}>
        <Text style={styles.callName}>{item.name}</Text>
        <View style={styles.callDetails}>
          <Text style={[
            styles.callIcon,
            { color: item.status === 'missed' ? '#FF3B30' : '#075E54' }
          ]}>
            {item.type === 'incoming' ? '↙' : '↗'}
          </Text>
          <Text style={styles.callTime}>{item.time}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.callButton}>
        <Text style={styles.callButtonIcon}>📞</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={callData}
        renderItem={renderCallItem}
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
  callItem: {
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
  callInfo: {
    flex: 1,
  },
  callName: {
    fontSize: 16 * scale,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 4,
  },
  callDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  callIcon: {
    fontSize: 16 * scale,
    marginRight: 8 * scale,
  },
  callTime: {
    fontSize: 14 * scale,
    color: '#666666',
  },
  callButton: {
    padding: 8 * scale,
  },
  callButtonIcon: {
    fontSize: 20 * scale,
    color: '#075E54',
  },
});

export default CallsScreen;
