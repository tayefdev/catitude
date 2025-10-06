// Script to update admin password in the database
import { createClient } from '@supabase/supabase-js';

// You'll need to replace these with your actual Supabase credentials
const SUPABASE_URL = 'https://mikvohsjpfzecjrsjhwm.supabase.co';
const SUPABASE_SERVICE_KEY = 'YOUR_SERVICE_ROLE_KEY_HERE'; // You need to get this from your Supabase dashboard

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

async function updateAdminPassword() {
  try {
    console.log('Updating admin password...');
    
    // Update the admin password hash
    const { data, error } = await supabase
      .from('admin_users')
      .update({ 
        password_hash: '$2b$12$tkQs6zT9qN.HPBWxtPzPA.YNd01ud6dYpk1I8615wzLEJHYTmifym',
        updated_at: new Date().toISOString()
      })
      .eq('email', 'admin@cattitudebangladesh.com');

    if (error) {
      console.error('Error updating password:', error);
      return;
    }

    console.log('✅ Admin password updated successfully!');
    console.log('New password: CatitudeBangladesh2025Email');
    
    // Also update the other admin email if it exists
    const { data: data2, error: error2 } = await supabase
      .from('admin_users')
      .update({ 
        password_hash: '$2b$12$tkQs6zT9qN.HPBWxtPzPA.YNd01ud6dYpk1I8615wzLEJHYTmifym',
        updated_at: new Date().toISOString()
      })
      .eq('email', 'xabeersiraji@gmail.com');

    if (error2) {
      console.log('Note: Could not update second admin email (may not exist)');
    } else {
      console.log('✅ Second admin password updated successfully!');
    }

  } catch (err) {
    console.error('Script error:', err);
  }
}

updateAdminPassword();
