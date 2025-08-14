import React, { useState } from 'react';
import {
  StyleSheet, 
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  Modal,
  Alert,
  ScrollView,
} from 'react-native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

const { width } = Dimensions.get('window');
const scale = width / 375;

type ChatScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Chat'>;
  route: {
    params: {
      name: string;
      avatar: string;
    };
  };
};

type Message = {
  id: string;
  type: 'text' | 'image' | 'video';
  content: string;
  timestamp: string;
  sender: 'me' | 'them';
  reaction?: string;
};

const ChatScreen: React.FC<ChatScreenProps> = ({ navigation, route }) => {
  const { name, avatar } = route.params;
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [showAttachmentOptions, setShowAttachmentOptions] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  const [showMessageOptions, setShowMessageOptions] = useState(false);
  const [pendingReaction, setPendingReaction] = useState('');

  const sendMessage = (type: Message['type'], content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sender: 'me',
    };
    setMessages([newMessage, ...messages]);
    setMessage('');
  };

  const handleMediaPicker = async (useCamera: boolean) => {
    try {
      const result = useCamera
        ? await launchCamera({
            mediaType: 'mixed',
            quality: 0.8,
            saveToPhotos: false,
          })
        : await launchImageLibrary({
            mediaType: 'mixed',
            quality: 0.8,
            selectionLimit: 1,
          });

      if (result.assets && result.assets[0]?.uri) {
        const uri = result.assets[0].uri;
        const type = result.assets[0].type?.startsWith('video/') ? 'video' : 'image';
        sendMessage(type, uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick media');
    }
  };

  const renderAttachmentOptions = () => (
    <Modal
      visible={showAttachmentOptions}
      transparent
      animationType="slide"
      onRequestClose={() => setShowAttachmentOptions(false)}
    >
      <TouchableOpacity
        style={styles.modalOverlay}
        onPress={() => setShowAttachmentOptions(false)}
      >
        <View style={styles.attachmentOptions}>
          <TouchableOpacity 
            style={styles.attachmentOption}
            onPress={() => {
              setShowAttachmentOptions(false);
              handleMediaPicker(true);
            }}
          >
            <Text style={styles.attachmentIcon}>📸</Text>
            <Text style={styles.attachmentText}>Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.attachmentOption}
            onPress={() => {
              setShowAttachmentOptions(false);
              handleMediaPicker(false);
            }}
          >
            <Text style={styles.attachmentIcon}>🖼️</Text>
            <Text style={styles.attachmentText}>Gallery</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  const renderMessageOptions = () => {
    const selectedMessage = messages.find(m => m.id === selectedMessageId);

    return (
      <Modal
        visible={showMessageOptions}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMessageOptions(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowMessageOptions(false)}
        >
          <View style={styles.messageOptions}>
            <Text style={styles.emojiLabel}>Choose an emoji reaction</Text>
            <TextInput
              style={styles.emojiInput}
              autoFocus
              placeholder="😀"
              placeholderTextColor="#999"
              value={pendingReaction}
              onChangeText={setPendingReaction}
              multiline={false}
            />

            {selectedMessage?.reaction && (
              <TouchableOpacity
                style={styles.messageOption}
                onPress={() => {
                  setMessages(prev => prev.map(m => m.id === selectedMessageId ? { ...m, reaction: undefined } : m));
                  setShowMessageOptions(false);
                }}
              >
                <Text style={styles.messageOptionText}>Remove Reaction</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.messageOption}
              onPress={() => {
                setMessages(prev => prev.filter(m => m.id !== selectedMessageId));
                setShowMessageOptions(false);
              }}
            >
              <Text style={[styles.messageOptionText, styles.deleteOptionText]}>Delete Message</Text>
            </TouchableOpacity>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[styles.actionButton, !pendingReaction.trim() && styles.actionButtonDisabled]}
                disabled={!pendingReaction.trim()}
                onPress={() => {
                  const reactionText = pendingReaction.trim();
                  if (!reactionText) return;
                  setMessages(prev => prev.map(m => m.id === selectedMessageId ? { ...m, reaction: reactionText } : m));
                  setShowMessageOptions(false);
                  setPendingReaction('');
                }}
              >
                <Text style={styles.actionButtonText}>Apply</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  setShowMessageOptions(false);
                  setPendingReaction('');
                }}
              >
                <Text style={styles.actionButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    );
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMe = item.sender === 'me';
    return (
      <View>
        <View style={[styles.messageContainer, isMe ? styles.myMessage : styles.theirMessage]}>
          {item.type === 'text' && (
            <Text style={styles.messageText}>{item.content}</Text>
          )}
          {(item.type === 'image' || item.type === 'video') && (
            <View>
              <Image source={{ uri: item.content }} style={styles.messageImage} />
              {item.type === 'video' && (
                <Text style={styles.videoIcon}>▶️</Text>
              )}
            </View>
          )}
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <TouchableOpacity
          style={[styles.reactionChip, !item.reaction && styles.reactionAddChip]}
          onPress={() => {
            setSelectedMessageId(item.id);
            setPendingReaction(item.reaction || '');
            setShowMessageOptions(true);
          }}
        >
          <Text style={[styles.reactionChipText, !item.reaction && styles.reactionAddChipText]}>
            {item.reaction || '😊'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.headerIcon}>←</Text>
        </TouchableOpacity>
        <Image source={{ uri: avatar }} style={styles.avatar} />
        <Text style={styles.headerTitle}>{name}</Text>
      </View>

      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id}
        inverted
        contentContainerStyle={styles.messagesList}
      />

      <View style={styles.inputContainer}>
        <TouchableOpacity 
          style={styles.attachButton}
          onPress={() => setShowAttachmentOptions(true)}
        >
          <Text style={styles.attachIcon}>📎</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="Type a message"
          placeholderTextColor="#999"
          multiline
        />
        <TouchableOpacity 
          style={styles.sendButton}
          onPress={() => message.trim() && sendMessage('text', message.trim())}
        >
          <Text style={styles.sendIcon}>➤</Text>
        </TouchableOpacity>
      </View>

      {renderAttachmentOptions()}
      {renderMessageOptions()}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#075E54',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16 * scale,
    paddingTop: Platform.OS === 'ios' ? 60 : 16 * scale,
  },
  headerIcon: {
    color: '#FFFFFF',
    fontSize: 24 * scale,
    marginRight: 16 * scale,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18 * scale,
    fontWeight: '500',
    marginLeft: 12 * scale,
  },
  avatar: {
    width: 40 * scale,
    height: 40 * scale,
    borderRadius: 20 * scale,
  },
  messagesList: {
    padding: 16 * scale,
  },
  messageContainer: {
    maxWidth: '80%',
    marginVertical: 4 * scale,
    padding: 8 * scale,
    borderRadius: 8 * scale,
    position: 'relative',
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#DCF8C6',
  },
  theirMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  messageText: {
    fontSize: 16 * scale,
    color: '#000000',
  },
  messageImage: {
    width: 200 * scale,
    height: 200 * scale,
    borderRadius: 8 * scale,
  },
  videoIcon: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -12 * scale }, { translateY: -12 * scale }],
    fontSize: 24 * scale,
  },
  audioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8 * scale,
  },
  audioIcon: {
    fontSize: 24 * scale,
    marginRight: 8 * scale,
  },
  audioText: {
    fontSize: 16 * scale,
    color: '#000000',
  },
  timestamp: {
    fontSize: 12 * scale,
    color: '#666666',
    alignSelf: 'flex-end',
    marginTop: 4 * scale,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8 * scale,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
  },
  attachButton: {
    padding: 8 * scale,
  },
  attachIcon: {
    fontSize: 24 * scale,
  },
  input: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    borderRadius: 20 * scale,
    paddingHorizontal: 16 * scale,
    paddingVertical: 8 * scale,
    marginHorizontal: 8 * scale,
    maxHeight: 100 * scale,
    fontSize: 16 * scale,
  },
  sendButton: {
    padding: 8 * scale,
  },
  sendIcon: {
    fontSize: 24 * scale,
    color: '#075E54',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  attachmentOptions: {
    backgroundColor: '#FFFFFF',
    padding: 16 * scale,
    borderTopLeftRadius: 16 * scale,
    borderTopRightRadius: 16 * scale,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  attachmentOption: {
    alignItems: 'center',
  },
  attachmentIcon: {
    fontSize: 32 * scale,
    marginBottom: 8 * scale,
  },
  attachmentText: {
    fontSize: 14 * scale,
    color: '#000000',
  },
  messageOptions: {
    backgroundColor: '#FFFFFF',
    padding: 16 * scale,
    borderTopLeftRadius: 16 * scale,
    borderTopRightRadius: 16 * scale,
  },
  reactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12 * scale,
  },
  reactionEmoji: {
    fontSize: 28 * scale,
    marginHorizontal: 8 * scale,
  },
  messageOption: {
    paddingVertical: 12 * scale,
    alignItems: 'center',
  },
  messageOptionText: {
    fontSize: 16 * scale,
    color: '#000000',
  },
  deleteOptionText: {
    color: '#FF3B30',
  },
  reactionBadge: {
    position: 'absolute',
    right: -10 * scale,
    bottom: -10 * scale,
    backgroundColor: '#FFFFFF',
    borderRadius: 12 * scale,
    paddingHorizontal: 6 * scale,
    paddingVertical: 2 * scale,
    fontSize: 12 * scale,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E0E0E0',
  },
  reactionChip: {
    position: 'absolute',
    right: -10 * scale,
    bottom: -10 * scale,
    backgroundColor: '#FFFFFF',
    borderRadius: 12 * scale,
    paddingHorizontal: 6 * scale,
    paddingVertical: 2 * scale,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E0E0E0',
    zIndex: 1,
    elevation: 1,
  },
  reactionChipText: {
    fontSize: 12 * scale,
    color: '#000',
  },
  reactionAddChip: {
    opacity: 0.7,
  },
  reactionAddChipText: {
    color: '#888',
  },
  emojiInput: {
    marginTop: 8 * scale,
    marginBottom: 8 * scale,
    height: 64 * scale,
    minHeight: 64 * scale,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12 * scale,
    paddingHorizontal: 12 * scale,
    paddingVertical: 8 * scale,
    fontSize: 36 * scale,
    lineHeight: 44 * scale,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: '#FFFFFF',
    alignSelf: 'center',
    width: 96 * scale,
  },
  emojiLabel: {
    fontSize: 14 * scale,
    color: '#333',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8 * scale,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#25D366',
    paddingVertical: 10 * scale,
    marginHorizontal: 6 * scale,
    borderRadius: 8 * scale,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16 * scale,
    fontWeight: '600',
  },
  actionButtonDisabled: {
    backgroundColor: '#A5D6A7',
  },
});

export default ChatScreen;
