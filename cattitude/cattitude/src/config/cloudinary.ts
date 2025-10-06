import { supabase } from "@/integrations/supabase/client";

interface CloudinaryConfig {
  cloudName: string;
  uploadPreset: string;
}

let cachedConfig: CloudinaryConfig | null = null;

export const getCloudinaryConfig = async (): Promise<CloudinaryConfig> => {
  if (cachedConfig) {
    return cachedConfig;
  }

  try {
    const { data, error } = await supabase.functions.invoke('get-cloudinary-config');
    
    if (error) {
      console.error('Failed to get Cloudinary config:', error);
      // Fallback to environment variables only - no hardcoded values
      const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
      const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
      
      if (!cloudName || !uploadPreset) {
        throw new Error('Missing required Cloudinary environment variables');
      }
      
      cachedConfig = {
        cloudName,
        uploadPreset
      };
    } else {
      cachedConfig = data;
    }
    
    return cachedConfig;
  } catch (error) {
    console.error('Error fetching Cloudinary config:', error);
    // Fallback to environment variables only - no hardcoded values
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
    
    if (!cloudName || !uploadPreset) {
      throw new Error('Missing required Cloudinary environment variables');
    }
    
    cachedConfig = {
      cloudName,
      uploadPreset
    };
    return cachedConfig;
  }
};

export const uploadToCloudinary = async (file: File): Promise<string> => {
  const config = await getCloudinaryConfig();
  
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', config.uploadPreset);
  formData.append('cloud_name', config.cloudName);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${config.cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Cloudinary upload error:', errorData);
      throw new Error(`Upload failed: ${errorData.error?.message || 'Unknown error'}`);
    }
    
    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw error;
  }
};