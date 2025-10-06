import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// SECURITY: Restrict CORS to specific origins
const corsHeaders = {
  'Access-Control-Allow-Origin': Deno.env.get('ALLOWED_ORIGINS') || 'http://localhost:5173',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Get Cloudinary config from Supabase secrets - no hardcoded fallbacks
    const cloudName = Deno.env.get('VITE_CLOUDINARY_CLOUD_NAME');
    const uploadPreset = Deno.env.get('VITE_CLOUDINARY_UPLOAD_PRESET');
    
    if (!cloudName || !uploadPreset) {
      return new Response(
        JSON.stringify({ 
          error: 'Missing required Cloudinary environment variables' 
        }),
        { 
          status: 500, 
          headers: { 
            ...corsHeaders, 
            'Content-Type': 'application/json' 
          } 
        }
      );
    }

    const config = {
      cloudName,
      uploadPreset,
    };

    return new Response(
      JSON.stringify(config),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );
  } catch (error) {
    console.error('Error getting Cloudinary config:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to get Cloudinary configuration',
        details: error instanceof Error ? error.message : 'Unknown error' 
      }),
      { 
        status: 500, 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );
  }
});