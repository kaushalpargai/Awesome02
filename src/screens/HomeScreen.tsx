import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
  StatusBar,
  TextInput,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import CallsScreen from './CallsScreen';
import ContactsScreen from './ContactsScreen';

const { width } = Dimensions.get('window');
const scale = width / 375;

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

// Mock data for the chat list
const chatData = [
  {
    id: '1',
    name: 'Abhishek Bro',
    lastMessage: 'Me dam 💎 caption ma post garchu hai val...',
    time: '3:20 pm',
    avatar: 'https://i.pravatar.cc/100?img=1',
  },
  {
    id: '2',
    name: 'Niranjan vai UX Designer',
    lastMessage: 'Like colombia, ko fox movies haru metro g...',
    time: 'Yesterday',
    avatar: 'https://i.pravatar.cc/100?img=2',
  },
  {
    id: '3',
    name: 'Balram vai',
    lastMessage: 'Yasc installation hanyo bhane sajilo hunx...',
    time: '29/04/2021',
    avatar: 'https://i.pravatar.cc/100?img=3',
  },
  {
    id: '4',
    name: 'clickEAT Project',
    lastMessage: 'Order now ki download now rakhdaa ni hund...',
    time: '28/04/2021',
    avatar: 'https://i.pravatar.cc/100?img=4',
  },
  {
    id: '5',
    name: 'Jeeven vai',
    lastMessage: 'Design hr maa topi lai tag garxu 😎 ni ki ka...',
    time: '28/04/2021',
    avatar: 'https://i.pravatar.cc/100?img=5',
  },
];

const HomeScreen = ({ navigation }: Props) => {
  const [activeTab, setActiveTab] = useState('Chats');
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChatData = chatData.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderChatItem = ({ item }: { item: typeof chatData[0] }) => (
    <TouchableOpacity 
      style={styles.chatItem}
      onPress={() => navigation.navigate('Chat', {
        name: item.name,
        avatar: item.avatar,
      })}
    >
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.chatInfo}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>{item.name}</Text>
          <Text style={styles.chatTime}>{item.time}</Text>
        </View>
        <Text style={styles.lastMessage} numberOfLines={1}>
          ✓ {item.lastMessage}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderCurrentTab = () => {
    switch (activeTab) {
      case 'Chats':
        return (
          <View style={{ flex: 1 }}>
            {filteredChatData.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>No chats yet</Text>
                <Text style={styles.emptySubtitle}>Tap the + button to start a new chat</Text>
              </View>
            ) : (
              <FlatList
                data={filteredChatData}
                renderItem={renderChatItem}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator={false}
              />
            )}
            <TouchableOpacity
              style={styles.fab}
              onPress={() => setActiveTab('Contacts')}
            >
              <Text style={styles.fabIcon}>＋</Text>
            </TouchableOpacity>
          </View>
        );
      case 'Calls':
        return <CallsScreen />;
      case 'Contacts':
        return <ContactsScreen />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#075E54" barStyle="light-content" />
      <View style={styles.header}>
        {searchVisible ? (
          <View style={styles.searchContainer}>
            <TouchableOpacity onPress={() => {
              setSearchVisible(false);
              setSearchQuery('');
            }}>
              <Text style={styles.headerIconText}>←</Text>
            </TouchableOpacity>
            <TextInput
              style={styles.searchInput}
              placeholder="Search..."
              placeholderTextColor="#88959E"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
          </View>
        ) : (
          <>
            <Text style={styles.headerTitle}>WhatsApp</Text>
            <View style={styles.headerIcons}>
              <TouchableOpacity 
                style={styles.headerIcon}
                onPress={() => setSearchVisible(true)}
              >
                <Text style={styles.headerIconText}>🔍</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerIcon}>
                <Text style={styles.headerIconText}>⋮</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
      {renderCurrentTab()}
      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setActiveTab('Chats')}
        >
          <Text style={[
            styles.tabText,
            activeTab !== 'Chats' && styles.tabTextInactive
          ]}>Chats</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setActiveTab('Calls')}
        >
          <Text style={[
            styles.tabText,
            activeTab !== 'Calls' && styles.tabTextInactive
          ]}>Calls</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => setActiveTab('Contacts')}
        >
          <Text style={[
            styles.tabText,
            activeTab !== 'Contacts' && styles.tabTextInactive
          ]}>Contacts</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#075E54',
    paddingTop: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight,
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#075E54',
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16 * scale,
    color: '#FFFFFF',
    height: 40,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20 * scale,
    fontWeight: '500',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginLeft: 24,
  },
  headerIconText: {
    color: '#FFFFFF',
    fontSize: 20 * scale,
  },
  chatItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E0E0E0',
  },
  avatar: {
    width: 50 * scale,
    height: 50 * scale,
    borderRadius: 25 * scale,
    marginRight: 16,
  },
  chatInfo: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  chatName: {
    fontSize: 16 * scale,
    fontWeight: '500',
    color: '#000000',
  },
  chatTime: {
    fontSize: 12 * scale,
    color: '#757575',
  },
  lastMessage: {
    fontSize: 14 * scale,
    color: '#757575',
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 14 * scale,
    color: '#075E54',
    fontWeight: '500',
  },
  tabTextInactive: {
    color: '#757575',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16 + (Platform.OS === 'ios' ? 34 : 0),
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25D366',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  fabIcon: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 28,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18 * scale,
    color: '#000',
    marginBottom: 8,
    fontWeight: '600',
  },
  emptySubtitle: {
    fontSize: 14 * scale,
    color: '#666',
  },
});

export default HomeScreen;
