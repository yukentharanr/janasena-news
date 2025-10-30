import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system/legacy';
import * as MediaLibrary from 'expo-media-library';
import { Platform, Alert, Linking, Share } from 'react-native';
import { postsAPI } from '../services/api';
import { BASE_URL } from '../constants/config';

// Format date
export const formatDate = (date) => {
  const d = new Date(date);
  const now = new Date();
  const diff = now - d;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 7) {
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } else if (days > 0) {
    return `${days} day${days > 1 ? 's' : ''} ago`;
  } else if (hours > 0) {
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else if (minutes > 0) {
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else {
    return 'Just now';
  }
};

// Truncate text
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Download media
export const downloadMedia = async (url, filename) => {
  try {
    console.log('Starting download from:', url);
    
    // Request permissions with writeOnly flag to avoid AUDIO permission requirement
    const { status } = await MediaLibrary.requestPermissionsAsync(true);
    
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required', 
        'Please grant media library permission to download photos and videos.',
        [{ text: 'OK' }]
      );
      return false;
    }

    // Show downloading alert
    Alert.alert('Downloading', 'Please wait while we download the media...');

    // Download file
    const fileUri = FileSystem.documentDirectory + filename;
    console.log('Downloading to:', fileUri);
    
    const downloadResult = await FileSystem.downloadAsync(url, fileUri);
    console.log('Download result:', downloadResult);

    if (downloadResult.status === 200) {
      // Save to media library
      const asset = await MediaLibrary.createAssetAsync(downloadResult.uri);
      console.log('Asset created:', asset);
      
      // Try to create album or add to existing
      try {
        const album = await MediaLibrary.getAlbumAsync('JanaSena News');
        if (album) {
          await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
        } else {
          await MediaLibrary.createAlbumAsync('JanaSena News', asset, false);
        }
      } catch (albumError) {
        console.log('Album error (non-critical):', albumError);
        // Asset is still saved to gallery even if album creation fails
      }
      
      Alert.alert(
        'Success', 
        'Media downloaded successfully!\nCheck your gallery in the "JanaSena News" album.',
        [{ text: 'OK' }]
      );
      return true;
    } else {
      throw new Error(`Download failed with status: ${downloadResult.status}`);
    }
  } catch (error) {
    console.error('Download error:', error);
    
    let errorMessage = 'Failed to download media. ';
    if (error.message.includes('Network')) {
      errorMessage += 'Please check your internet connection.';
    } else if (error.message.includes('Permission')) {
      errorMessage += 'Permission denied.';
    } else {
      errorMessage += 'Please try again later.';
    }
    
    Alert.alert('Download Error', errorMessage, [{ text: 'OK' }]);
    return false;
  }
};

// Share content
export const shareContent = async (post) => {
  try {
    // Create shareable webpage URL
    const shareUrl = `${BASE_URL}/news/${post._id}`;
    
    // Create formatted message with title, preview, and link
    const contentPreview = post.content.length > 100 
      ? post.content.substring(0, 100) + '...' 
      : post.content;
    
    const message = `📰 *${post.title}*\n\n${contentPreview}\n\n🔗 Read full article:\n${shareUrl}\n\n_Shared from JanaSena News App_`;
    
    // Use React Native Share with webpage URL for rich preview
    const result = await Share.share(
      {
        message: message,
        url: shareUrl,
        title: post.title,
      },
      {
        dialogTitle: 'Share JanaSena News',
        subject: post.title,
      }
    );
    
    if (result.action === Share.sharedAction) {
      await postsAPI.incrementShare(post._id);
      return true;
    }
    
    return true;
  } catch (error) {
    console.error('Share error:', error);
    Alert.alert('Error', 'Failed to share content. Please try again.');
    return false;
  }
};

// Share to WhatsApp with media and link
export const shareToWhatsApp = async (post) => {
  try {
    // Create shareable webpage URL for rich preview
    const shareUrl = `${BASE_URL}/news/${post._id}`;
    
    // Create WhatsApp formatted message with link
    // WhatsApp will automatically fetch Open Graph data from the URL for rich preview
    const message = ` *${post.title}*\n\n${shareUrl}\n\n_via JanaSena News App_`;
    
    // Use React Native Share API
    // WhatsApp will fetch the image, title, and description from the URL's Open Graph meta tags
    const result = await Share.share(
      {
        message: message,
        title: post.title,
      },
      {
        dialogTitle: 'Share to WhatsApp',
      }
    );
    
    if (result.action === Share.sharedAction) {
      await postsAPI.incrementShare(post._id);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('WhatsApp share error:', error);
    Alert.alert('Error', 'Failed to share to WhatsApp');
    return false;
  }
};

// Share to Facebook
export const shareToFacebook = async (post) => {
  try {
    // Create shareable webpage URL
    const shareUrl = `${BASE_URL}/news/${post._id}`;
    
    // Create formatted message
    const contentPreview = post.content.length > 100 
      ? post.content.substring(0, 100) + '...' 
      : post.content;
    
    const message = `${post.title}\n\n${contentPreview}\n\nRead more: ${shareUrl}\n\nShared from JanaSena News App`;
    
    // Use React Native Share
    const result = await Share.share(
      {
        message: message,
        url: shareUrl,
        title: post.title,
      },
      {
        dialogTitle: 'Share to Facebook',
        subject: post.title,
      }
    );
    
    if (result.action === Share.sharedAction) {
      await postsAPI.incrementShare(post._id);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Facebook share error:', error);
    Alert.alert('Error', 'Failed to share to Facebook');
    return false;
  }
};

// Share to Twitter
export const shareToTwitter = async (post) => {
  try {
    // Create shareable webpage URL
    const shareUrl = `${BASE_URL}/news/${post._id}`;
    
    // Create Twitter formatted message (keep it short for Twitter's character limit)
    const contentPreview = post.content.length > 80 
      ? post.content.substring(0, 80) + '...' 
      : post.content;
    
    const message = `${post.title}\n\n${contentPreview}\n\n${shareUrl}\n\n#JanaSenaNews`;
    
    // Use React Native Share
    const result = await Share.share(
      {
        message: message,
        url: shareUrl,
        title: post.title,
      },
      {
        dialogTitle: 'Share to Twitter',
        subject: post.title,
      }
    );
    
    if (result.action === Share.sharedAction) {
      await postsAPI.incrementShare(post._id);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Twitter share error:', error);
    Alert.alert('Error', 'Failed to share to Twitter');
    return false;
  }
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Get file extension
export const getFileExtension = (filename) => {
  return filename.split('.').pop().toLowerCase();
};

// Check if video
export const isVideo = (mediaType) => {
  return mediaType === 'video';
};

// Share media file directly (for apps that support file sharing)
export const shareMediaFile = async (post) => {
  try {
    const fileUri = FileSystem.documentDirectory + `janasena_${post._id}.${post.mediaType === 'video' ? 'mp4' : 'jpg'}`;
    
    // Check if file already exists
    const fileInfo = await FileSystem.getInfoAsync(fileUri);
    
    if (!fileInfo.exists) {
      Alert.alert('Downloading', 'Preparing media for sharing...');
      // Download the media file
      const downloadResult = await FileSystem.downloadAsync(post.mediaUrl, fileUri);
      
      if (downloadResult.status !== 200) {
        throw new Error('Failed to download media');
      }
    }
    
    // Check if sharing is available
    const isAvailable = await Sharing.isAvailableAsync();
    
    if (isAvailable) {
      // Share the media file
      await Sharing.shareAsync(fileUri, {
        mimeType: post.mediaType === 'video' ? 'video/mp4' : 'image/jpeg',
        dialogTitle: post.title,
        UTI: post.mediaType === 'video' ? 'public.movie' : 'public.image',
      });
      
      await postsAPI.incrementShare(post._id);
      return true;
    } else {
      Alert.alert('Not Available', 'File sharing is not available on this device');
      return false;
    }
  } catch (error) {
    console.error('Media file share error:', error);
    Alert.alert('Error', 'Failed to share media file. Please try again.');
    return false;
  }
};

export default {
  formatDate,
  truncateText,
  downloadMedia,
  shareContent,
  shareToWhatsApp,
  shareToFacebook,
  shareToTwitter,
  shareMediaFile,
  validateEmail,
  getFileExtension,
  isVideo,
};
