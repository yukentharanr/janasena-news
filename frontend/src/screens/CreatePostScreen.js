import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import Header from '../components/Header';
import COLORS from '../constants/colors';
import { postsAPI } from '../services/api';
import Toast from 'react-native-toast-message';

const CreatePostScreen = ({ navigation, route }) => {
  const isEdit = route?.params?.post;
  const existingPost = route?.params?.post;

  const [title, setTitle] = useState(existingPost?.title || '');
  const [content, setContent] = useState(existingPost?.content || '');
  const [media, setMedia] = useState(existingPost ? { uri: existingPost.mediaUrl } : null);
  const [mediaType, setMediaType] = useState(existingPost?.mediaType || null);
  const [tags, setTags] = useState(existingPost?.tags?.join(', ') || '');
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  const pickMedia = async (type) => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant media library permission.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: type === 'video' 
          ? ImagePicker.MediaTypeOptions.Videos 
          : ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        console.log('Selected media:', asset);
        setImageLoading(true);
        setMedia(asset);
        setMediaType(type);
      }
    } catch (error) {
      console.error('Pick media error:', error);
      Alert.alert('Error', 'Failed to pick media');
    }
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter a title',
      });
      return;
    }

    if (!content.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please enter content',
      });
      return;
    }

    if (!media && !isEdit) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please select an image or video',
      });
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('content', content.trim());
      formData.append('mediaType', mediaType);
      
      if (tags.trim()) {
        formData.append('tags', tags.trim());
      }

      // Only append media if new file is selected
      if (media && !media.uri.startsWith('http')) {
        const filename = media.uri.split('/').pop();
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `${mediaType}/${match[1]}` : mediaType;

        formData.append('media', {
          uri: media.uri,
          name: filename,
          type: type,
        });
      }

      if (isEdit) {
        await postsAPI.update(existingPost._id, formData);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Post updated successfully',
        });
      } else {
        await postsAPI.create(formData);
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Post created successfully',
        });
      }

      navigation.goBack();
    } catch (error) {
      console.error('Submit error:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.message || 'Failed to save post',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title={isEdit ? 'Edit Post' : 'Create Post'}
        showBack
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
        {/* Media Section */}
        <View style={styles.section}>
          <Text style={styles.label}>Media *</Text>
          
          {media ? (
            <View style={styles.mediaPreview}>
              {mediaType === 'video' ? (
                <Video
                  source={{ uri: media.uri }}
                  style={styles.previewMedia}
                  useNativeControls
                  resizeMode="contain"
                  onError={(error) => console.log('Video error:', error)}
                />
              ) : (
                <>
                  <Image
                    source={{ uri: media.uri }}
                    style={styles.previewMedia}
                    resizeMode="cover"
                    onLoadStart={() => setImageLoading(true)}
                    onLoadEnd={() => setImageLoading(false)}
                    onError={(error) => {
                      console.log('Image load error:', error.nativeEvent.error);
                      setImageLoading(false);
                      Alert.alert('Error', 'Failed to load image preview');
                    }}
                    onLoad={() => {
                      console.log('Image loaded successfully');
                      setImageLoading(false);
                    }}
                  />
                  {imageLoading && (
                    <View style={styles.imageLoadingOverlay}>
                      <ActivityIndicator size="large" color={COLORS.primary} />
                      <Text style={styles.loadingText}>Loading image...</Text>
                    </View>
                  )}
                </>
              )}
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => {
                  setMedia(null);
                  setMediaType(null);
                }}
              >
                <Ionicons name="close-circle" size={32} color={COLORS.error} />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.mediaPicker}>
              <TouchableOpacity
                style={styles.mediaButton}
                onPress={() => pickMedia('image')}
              >
                <Ionicons name="image-outline" size={40} color={COLORS.primary} />
                <Text style={styles.mediaButtonText}>Pick Image</Text>
              </TouchableOpacity>

              <View style={styles.dividerVertical} />

              <TouchableOpacity
                style={styles.mediaButton}
                onPress={() => pickMedia('video')}
              >
                <Ionicons name="videocam-outline" size={40} color={COLORS.primary} />
                <Text style={styles.mediaButtonText}>Pick Video</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Title Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter news title"
            placeholderTextColor={COLORS.gray}
            value={title}
            onChangeText={setTitle}
            maxLength={200}
          />
          <Text style={styles.charCount}>{title.length}/200</Text>
        </View>

        {/* Content Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Content *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter news content"
            placeholderTextColor={COLORS.gray}
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
        </View>

        {/* Tags Input */}
        <View style={styles.section}>
          <Text style={styles.label}>Tags (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter tags separated by commas"
            placeholderTextColor={COLORS.gray}
            value={tags}
            onChangeText={setTags}
          />
          <Text style={styles.hint}>Example: politics, news, update</Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.submitButtonText}>
              {isEdit ? 'Update Post' : 'Create Post'}
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>

      <Toast />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  textArea: {
    height: 150,
    paddingTop: 15,
  },
  charCount: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'right',
    marginTop: 5,
  },
  hint: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 5,
  },
  mediaPicker: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 20,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
  },
  mediaButton: {
    flex: 1,
    alignItems: 'center',
    gap: 10,
  },
  mediaButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  dividerVertical: {
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 20,
  },
  mediaPreview: {
    width: '100%',
    height: 250,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  previewMedia: {
    width: '100%',
    height: '100%',
  },
  imageLoadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: COLORS.white,
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
  },
  removeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: COLORS.white,
    borderRadius: 16,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 30,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
});

export default CreatePostScreen;
