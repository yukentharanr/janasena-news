import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
  Modal,
  ActivityIndicator,
} from 'react-native';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import COLORS from '../constants/colors';
import {
  formatDate,
  downloadMedia,
  shareContent,
  shareToWhatsApp,
  shareToFacebook,
  shareToTwitter,
} from '../utils/helpers';

const { width } = Dimensions.get('window');

const NewsDetailScreen = ({ route, navigation }) => {
  const { post } = route.params;
  const [showShareModal, setShowShareModal] = useState(false);
  const [videoStatus, setVideoStatus] = useState({});
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (downloading) return;
    
    setDownloading(true);
    try {
      const filename = `janasena_${Date.now()}.${post.mediaType === 'video' ? 'mp4' : 'jpg'}`;
      await downloadMedia(post.mediaUrl, filename);
    } catch (error) {
      console.error('Download handler error:', error);
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async (platform) => {
    setShowShareModal(false);
    
    switch (platform) {
      case 'whatsapp':
        await shareToWhatsApp(post);
        break;
      case 'facebook':
        await shareToFacebook(post);
        break;
      case 'twitter':
        await shareToTwitter(post);
        break;
      default:
        await shareContent(post);
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="JanaSena News"
        showBack
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView style={styles.content}>
        {/* Media Section */}
        <View style={styles.mediaContainer}>
          {post.mediaType === 'video' ? (
            <Video
              source={{ uri: post.mediaUrl }}
              style={styles.media}
              useNativeControls
              resizeMode="contain"
              onPlaybackStatusUpdate={setVideoStatus}
            />
          ) : (
            <Image
              source={{ uri: post.mediaUrl }}
              style={styles.media}
              resizeMode="cover"
            />
          )}
          
          {/* Download Button */}
          <TouchableOpacity
            style={[styles.downloadButton, downloading && styles.downloadButtonDisabled]}
            onPress={handleDownload}
            disabled={downloading}
          >
            {downloading ? (
              <ActivityIndicator size="small" color={COLORS.white} />
            ) : (
              <Ionicons name="download-outline" size={24} color={COLORS.white} />
            )}
          </TouchableOpacity>
        </View>

        {/* Content Section */}
        <View style={styles.contentSection}>
          {/* Title */}
          <Text style={styles.title}>{post.title}</Text>

          {/* Meta Info */}
          <View style={styles.metaInfo}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={16} color={COLORS.gray} />
              <Text style={styles.metaText}>{formatDate(post.createdAt)}</Text>
            </View>

            <View style={styles.metaItem}>
              <Ionicons name="eye-outline" size={16} color={COLORS.gray} />
              <Text style={styles.metaText}>{post.views || 0} views</Text>
            </View>

            <View style={styles.metaItem}>
              <Ionicons name="share-social-outline" size={16} color={COLORS.gray} />
              <Text style={styles.metaText}>{post.shares || 0} shares</Text>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Content Text */}
          <Text style={styles.contentText}>{post.content}</Text>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <View style={styles.tagsContainer}>
              {post.tags.map((tag, index) => (
                <View key={index} style={styles.tag}>
                  <Text style={styles.tagText}>#{tag}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Share Button */}
      <TouchableOpacity
        style={styles.shareButton}
        onPress={() => setShowShareModal(true)}
      >
        <Ionicons name="share-social" size={24} color={COLORS.white} />
        <Text style={styles.shareButtonText}>Share</Text>
      </TouchableOpacity>

      {/* Share Modal */}
      <Modal
        visible={showShareModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowShareModal(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowShareModal(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Share via</Text>

            <View style={styles.shareOptions}>
              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => handleShare('whatsapp')}
              >
                <View style={[styles.shareIcon, { backgroundColor: '#25D366' }]}>
                  <Ionicons name="logo-whatsapp" size={32} color={COLORS.white} />
                </View>
                <Text style={styles.shareOptionText}>WhatsApp</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => handleShare('facebook')}
              >
                <View style={[styles.shareIcon, { backgroundColor: '#1877F2' }]}>
                  <Ionicons name="logo-facebook" size={32} color={COLORS.white} />
                </View>
                <Text style={styles.shareOptionText}>Facebook</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => handleShare('twitter')}
              >
                <View style={[styles.shareIcon, { backgroundColor: '#1DA1F2' }]}>
                  <Ionicons name="logo-twitter" size={32} color={COLORS.white} />
                </View>
                <Text style={styles.shareOptionText}>Twitter</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => handleShare('more')}
              >
                <View style={[styles.shareIcon, { backgroundColor: COLORS.gray }]}>
                  <Ionicons name="ellipsis-horizontal" size={32} color={COLORS.white} />
                </View>
                <Text style={styles.shareOptionText}>More</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowShareModal(false)}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
  },
  mediaContainer: {
    width: width,
    height: width * 0.75,
    backgroundColor: COLORS.black,
    position: 'relative',
  },
  media: {
    width: '100%',
    height: '100%',
  },
  downloadButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadButtonDisabled: {
    opacity: 0.6,
  },
  contentSection: {
    padding: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 15,
    lineHeight: 32,
  },
  metaInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginBottom: 15,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaText: {
    fontSize: 13,
    color: COLORS.gray,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 15,
  },
  contentText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    lineHeight: 26,
    textAlign: 'justify',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 20,
  },
  tag: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  tagText: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: '600',
  },
  shareButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 12,
    elevation: 4,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    gap: 10,
  },
  shareButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 30,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  shareOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  shareOption: {
    alignItems: 'center',
    gap: 8,
  },
  shareIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareOptionText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  cancelButton: {
    backgroundColor: COLORS.lightGray,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
});

export default NewsDetailScreen;
