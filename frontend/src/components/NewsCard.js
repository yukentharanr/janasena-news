import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, Modal } from 'react-native';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../constants/colors';
import { formatDate, truncateText, shareContent, shareToWhatsApp, shareToFacebook, shareToTwitter, shareMediaFile } from '../utils/helpers';

const { width } = Dimensions.get('window');

const NewsCard = ({ post, onPress }) => {
  const [showShareModal, setShowShareModal] = useState(false);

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
      case 'media':
        await shareMediaFile(post);
        break;
      default:
        await shareContent(post);
    }
  };

  const handleSharePress = (e) => {
    e.stopPropagation();
    setShowShareModal(true);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.mediaContainer}>
        {post.mediaType === 'video' ? (
          <Video
            source={{ uri: post.mediaUrl }}
            style={styles.media}
            resizeMode="cover"
            shouldPlay={false}
            isLooping={false}
            isMuted={true}
            usePoster={true}
          />
        ) : (
          <Image
            source={{ uri: post.mediaUrl }}
            style={styles.media}
            resizeMode="cover"
          />
        )}
        {post.mediaType === 'video' && (
          <View style={styles.playButton}>
            <Ionicons name="play-circle" size={50} color={COLORS.white} />
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {post.title}
        </Text>
        
        <Text style={styles.description} numberOfLines={3}>
          {post.content}
        </Text>
        
        <View style={styles.footer}>
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Ionicons name="eye-outline" size={16} color={COLORS.gray} />
              <Text style={styles.statText}>{post.views || 0}</Text>
            </View>
            
            <View style={styles.statItem}>
              <Ionicons name="share-social-outline" size={16} color={COLORS.gray} />
              <Text style={styles.statText}>{post.shares || 0}</Text>
            </View>
          </View>
          
          <View style={styles.footerRight}>
            <Text style={styles.date}>{formatDate(post.createdAt)}</Text>
            <TouchableOpacity 
              style={styles.shareButton} 
              onPress={handleSharePress}
              activeOpacity={0.7}
            >
              <Ionicons name="share-social" size={20} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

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
          <TouchableOpacity 
            style={styles.modalContent}
            activeOpacity={1}
          >
            <Text style={styles.modalTitle}>Share via</Text>

            <View style={styles.shareOptions}>
              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => handleShare('whatsapp')}
              >
                <View style={[styles.shareIcon, { backgroundColor: '#25D366' }]}>
                  <Ionicons name="logo-whatsapp" size={28} color={COLORS.white} />
                </View>
                <Text style={styles.shareOptionText}>Link</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => handleShare('media')}
              >
                <View style={[styles.shareIcon, { backgroundColor: '#FF6B6B' }]}>
                  <Ionicons name="image" size={28} color={COLORS.white} />
                </View>
                <Text style={styles.shareOptionText}>Media</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => handleShare('facebook')}
              >
                <View style={[styles.shareIcon, { backgroundColor: '#1877F2' }]}>
                  <Ionicons name="logo-facebook" size={28} color={COLORS.white} />
                </View>
                <Text style={styles.shareOptionText}>Facebook</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.shareOption}
                onPress={() => handleShare('more')}
              >
                <View style={[styles.shareIcon, { backgroundColor: COLORS.gray }]}>
                  <Ionicons name="ellipsis-horizontal" size={28} color={COLORS.white} />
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
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    marginHorizontal: 15,
    marginVertical: 8,
    elevation: 3,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  mediaContainer: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.lightGray,
    position: 'relative',
  },
  media: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }],
    backgroundColor: COLORS.overlay,
    borderRadius: 25,
  },
  content: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stats: {
    flexDirection: 'row',
    gap: 15,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statText: {
    fontSize: 12,
    color: COLORS.gray,
  },
  footerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  date: {
    fontSize: 12,
    color: COLORS.gray,
  },
  shareButton: {
    padding: 5,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight + '20',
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
    width: 55,
    height: 55,
    borderRadius: 27.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareOptionText: {
    fontSize: 11,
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

export default NewsCard;
