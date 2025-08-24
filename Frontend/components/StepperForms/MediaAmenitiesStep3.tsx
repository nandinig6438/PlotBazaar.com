import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
// import { launchImageLibrary } from 'react-native-image-picker';
import { useRef } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import { Checkbox } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';

interface MediaAmenitiesData {
  photos: {
    name: string; uri: string; size?: number; type: string;
    file?: Blob | File;
  }[];
  videos: {
    name: string; uri: string; size?: number; type: string;
    file?: Blob | File;
  }[];
  documents: {
    name: string; uri: string; size?: number; type: string;
    file?: Blob | File;
  }[];
  amenities: string[];
  facilities: string[];
}

interface MediaAmenitiesStepProps {
  data: MediaAmenitiesData;
  onUpdate: (data: Partial<MediaAmenitiesData>) => void;
}

const amenitiesList = [
  'Swimming Pool', 'Gym', 'Parking', 'Security', 'Garden', 'Playground', 'Electricity', 'Gated Community',
  'Club House', 'Lift', 'Power Backup', 'Water Supply', 'Maintenance Staff',
  'CCTV Security', 'Fire Safety', 'Intercom', 'Waste Disposal', 'Jogging Track',
];

const nearbyFacilitiesList = [
  'Hospital',
  'School/College',
  'Park/Garden',
  'Metro Station',
  'Bus Stop',
  'Grocery Store',
  'Mall/Shopping Center',
  'ATM/Bank',
];
const MediaAmenitiesStep3: React.FC<MediaAmenitiesStepProps> = ({ data, onUpdate }) => {
  const MAX_PHOTOS = 20;
  const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB
  const MAX_DOC_SIZE = 20 * 1024 * 1024; // 20MB
  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  // To trigger the file input dialog
  const openFileDialog = () => {
    documentInputRef.current?.click();
  };

  const fetchBlobFromUri = async (uri: string): Promise<Blob> => {
    const response = await fetch(uri);
    return await response.blob();
  };

  const handlePickMedia = async (type: 'photo' | 'video', filesFromWeb?: FileList) => {
    if (Platform.OS === 'web') {
      // Web handling: store File objects directly
    const files = Array.from(filesFromWeb || []);
    // Convert File to your custom object shape
    const mapped = files.map(file => ({
      name: file.name,
      uri: URL.createObjectURL(file), // for preview
      size: file.size,
      type: file.type,
      file, // keep the File for upload
    }));
    if (type === 'photo') {
      onUpdate({ photos: [...data.photos, ...mapped] });
    } else {
      onUpdate({ videos: [...data.videos, ...mapped] });
    }
    return;
    }

    // For mobile (React Native)
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: type === 'photo'
        ? ImagePicker.MediaTypeOptions.Images
        : ImagePicker.MediaTypeOptions.Videos,
      allowsMultipleSelection: true,
      base64: false,
      quality: 1,
    });

    if (!result.canceled && result.assets) {
      const mediaWithFileInfo = result.assets.map((asset) => {
        // For React Native, we need to create a file object that can be uploaded
        const file = {
          uri: asset.uri,
          name: asset.fileName || `file_${Date.now()}.${type === 'photo' ? 'jpg' : 'mp4'}`,
          type: asset.type || (type === 'photo' ? 'image/jpeg' : 'video/mp4'),
        };

        return {
          ...file,
          size: asset.fileSize || 0,
        };
      });

      if (type === 'photo') {
        onUpdate({ photos: [...data.photos, ...mediaWithFileInfo] });
      } else {
        const validVideos = mediaWithFileInfo.filter((v) => v.size <= MAX_VIDEO_SIZE);
        onUpdate({ videos: [...data.videos, ...validVideos] });
      }
    }
  };

  const handleDocs = async (filesFromWeb?: FileList) => {
    if (Platform.OS === 'web') {
    const files = Array.from(filesFromWeb || []);
    const mapped = files.map(file => ({
      name: file.name,
      uri: URL.createObjectURL(file),
      size: file.size,
      type: file.type,
      file,
    }));
    onUpdate({
      documents: [...data.documents, ...mapped],
    });
    return;
    }

    const result = await DocumentPicker.getDocumentAsync({
      type: '*/*',
      copyToCacheDirectory: true,
      multiple: false,
    });

    if ('assets' in result && Array.isArray(result.assets)) {
      const doc = result.assets[0];

      if (doc.size && doc.size > MAX_DOC_SIZE) {
        Alert.alert('File too large', `${doc.name} exceeds 20MB`);
        return;
      }

      try {
        const blob = await fetchBlobFromUri(doc.uri);

        const file = {
          file: blob, // ✅ key for FormData
          uri: doc.uri,
          name: doc.name || `doc_${Date.now()}.pdf`,
          size: doc.size,
          type: blob.type || 'application/pdf',
        };

        onUpdate({
          documents: [...data.documents, file],
        });
      } catch (error) {
        console.error('Blob conversion failed:', error);
        Alert.alert('Error', 'Failed to process the selected document.');
      }
    }
  };


  const removeItem = (array: any[], idx: number, key: 'photos' | 'videos' | 'documents') => {
    const updated = [...array];
    updated.splice(idx, 1);
    onUpdate({ [key]: updated } as any);
  };

  const isAmenityChecked = (amenity: string) => data.amenities.includes(amenity);

  const toggleAmenity = (amenity: string) => {
    const updated = isAmenityChecked(amenity)
      ? data.amenities.filter(a => a !== amenity)
      : [...data.amenities, amenity];
    onUpdate({ amenities: updated });
  };

  const isFacilityChecked = (facility: string) => data.facilities.includes(facility);

  const toggleFacility = (facility: string) => {
    const updated = isFacilityChecked(facility)
      ? data.facilities.filter(a => a !== facility)
      : [...data.facilities, facility];
    onUpdate({ facilities: updated });
  };

  return (
    <ScrollView className="p-4 space-y-6">
      {/* Photos */}
      <View className="bg-white p-4 rounded-lg">
        <Text className="text-lg font-medium mb-2">Property Images (Exterior & Interior)</Text>
        <Text className="text-sm text-gray-500">Upload actual images of the property such as rooms, exterior, amenities, etc.</Text>

        <View className="flex-row flex-wrap">
          {data.photos.map((p, i) => (
            <View key={i} className="relative w-24 h-24 m-1">
              <Image source={{ uri: p.uri }} className="w-full h-full rounded" />
              <TouchableOpacity
                style={{ position: 'absolute', top: 2, right: 2 }}
                onPress={() => removeItem(data.photos, i, 'photos')}
              >
                <Text className="bg-red-600 p-1 text-white text-xs">X</Text>
              </TouchableOpacity>
            </View>
          ))}

          {data.photos.length < MAX_PHOTOS && (
            <>
              {Platform.OS === 'web' ? (
                <>
                  <TouchableOpacity
                    className="w-24 h-24 border-dashed border-2 rounded items-center justify-center"
                    onPress={() => photoInputRef.current?.click()}
                  >
                    <Text className="text-gray-400">+ Add</Text>
                  </TouchableOpacity>
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: 'none' }}
                    onChange={e => {
                      if (e.target.files) {
                        handlePickMedia('photo', e.target.files);
                      }
                    }}
                  // onChange={(e) => handlePickMedia('photo', e.target.files)}
                  />
                </>
              ) : (
                <TouchableOpacity
                  className="w-24 h-24 border-dashed border-2 rounded items-center justify-center"
                  onPress={() => handlePickMedia('photo')}
                >
                  <Text className="text-gray-400">+ Add</Text>
                </TouchableOpacity>
              )}
            </>
          )}

        </View>


        <Text className="text-sm text-gray-500">Max {MAX_PHOTOS} photos</Text>
      </View>

      {/* Videos */}
      <View className="bg-white p-4 rounded-lg">
        <Text className="text-lg font-medium mb-2">Property Videos (Exterior & Interior)</Text>
        <View className="flex-row flex-wrap">
          {data.videos.map((v, i) => (
            <View key={i} className="relative w-28 h-32 m-1 bg-gray-100 items-center justify-center">
              <Text className="text-3xl">🎥</Text>
              <Text className="text-xs">{v.name}</Text>
              <TouchableOpacity style={{ position: 'absolute', top: 2, right: 2 }} onPress={() => removeItem(data.videos, i, 'videos')}>
                <Text className="bg-red-600 p-1 text-white text-xs">X</Text>
              </TouchableOpacity>
            </View>
          ))}
          {Platform.OS === 'web' ? (
            <>
              <TouchableOpacity
                className="w-28 h-32 border-dashed border-2 rounded items-center justify-center"
                onPress={() => videoInputRef.current?.click()}
              >
                <Text className="text-gray-400">+ Add</Text>
              </TouchableOpacity>
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                multiple
                style={{ display: 'none' }}
                onChange={e => {
                  if (e.target.files) {
                    handlePickMedia('video', e.target.files);
                  }
                }}
              // onChange={(e) => handlePickMedia('video')}
              />
            </>
          ) : (
            <TouchableOpacity
              className="w-28 h-32 border-dashed border-2 rounded items-center justify-center"
              onPress={() => handlePickMedia('video')}
            >
              <Text className="text-gray-400">+ Add</Text>
            </TouchableOpacity>
          )}

        </View>
        <Text className="text-sm text-gray-500">Max size 100MB per video</Text>
      </View>

      {/* Documents */}
      <View className="bg-white p-4 rounded-lg">
        <Text className="text-lg font-medium mb-2">Legal Documents (PDF only)</Text>
        <Text className="text-sm text-gray-600 mb-2">Upload required documents such as:</Text>
        <Text className="text-sm text-gray-500 mb-1">• Registry Papers</Text>
        <Text className="text-sm text-gray-500 mb-1">• Tax Receipts</Text>
        <Text className="text-sm text-gray-500 mb-2">• Property Map (if available)</Text>

        {data.documents.map((d, i) => (
          <View key={i} className="flex-row items-center justify-between mb-2 bg-gray-100 p-2 rounded">
            <Text className="text-sm">{d.name}</Text>
            <TouchableOpacity onPress={() => removeItem(data.documents, i, 'documents')}>
              <Text className="text-red-600">X</Text>
            </TouchableOpacity>
          </View>
        ))}

        {Platform.OS === 'web' ? (
          <>
            <TouchableOpacity
              className="border border-gray-300 p-3 rounded items-center"
              onPress={() => documentInputRef.current?.click()}
            >
              <Text className="text-gray-700">+ Upload PDF Document</Text>
            </TouchableOpacity>
            <input
              ref={documentInputRef}
              type="file"
              accept=".pdf"
              multiple
              style={{ display: 'none' }}

              onChange={e => {
                if (e.target.files) {
                  handleDocs(e.target.files);
                }
              }}
            />
          </>
        ) : (
          <TouchableOpacity className="border border-gray-300 p-3 rounded items-center" onPress={() => handleDocs()}>
            <Text className="text-gray-700">+ Upload PDF Document</Text>
          </TouchableOpacity>
        )}

        <Text className="text-sm text-gray-500 mt-1">Accepted format: PDF | Max size: 20MB</Text>
      </View>


      {/* Amenities */}
      <View className="bg-white p-4 rounded-lg">
        <Text className="text-lg font-medium mb-2">Property Amenities</Text>
        <View className="flex-row flex-wrap">
          {amenitiesList.map((amenity) => (
            <View key={amenity} className="w-1/2 flex-row items-center mb-2">
              <Checkbox
                status={isAmenityChecked(amenity) ? 'checked' : 'unchecked'}
                onPress={() => toggleAmenity(amenity)}
              />
              <Text className="ml-2 text-sm text-gray-700">{amenity}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Nearby Facilities */}

      <View className="bg-white p-4 rounded-lg">
        <Text className="text-lg font-medium mb-2">Nearby Facilities</Text>
        <Text className="text-sm text-gray-500 mb-2">Tick facilities available within 1 km range of the property.</Text>

        <View className="flex-row flex-wrap">
          {nearbyFacilitiesList.map((facility) => (
            <View key={facility} className="w-1/2 flex-row items-center mb-2">
              <Checkbox
                status={isFacilityChecked(facility) ? 'checked' : 'unchecked'}
                onPress={() => toggleFacility(facility)}
              />
              <Text className="ml-2 text-sm text-gray-700">{facility}</Text>
            </View>
          ))}
        </View>
      </View>

    </ScrollView>
  );
};

export default MediaAmenitiesStep3;
