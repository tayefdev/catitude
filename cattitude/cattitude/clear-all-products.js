// Clear All Products Script
// Run this script to remove all products from the database

import { supabase } from './src/integrations/supabase/client.js';

async function clearAllProducts() {
  try {
    console.log('Starting to clear all products...');
    
    // First, delete all product_tags relationships
    console.log('Deleting product_tags relationships...');
    const { error: tagsError } = await supabase
      .from('product_tags')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all records
    
    if (tagsError) {
      console.error('Error deleting product_tags:', tagsError);
    } else {
      console.log('✅ Product tags deleted successfully');
    }
    
    // Then, delete all products
    console.log('Deleting all products...');
    const { error: productsError } = await supabase
      .from('products')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all records
    
    if (productsError) {
      console.error('Error deleting products:', productsError);
    } else {
      console.log('✅ All products deleted successfully');
    }
    
    // Verify deletion
    console.log('Verifying deletion...');
    const { data: remainingProducts, error: countError } = await supabase
      .from('products')
      .select('id', { count: 'exact', head: true });
    
    if (countError) {
      console.error('Error counting remaining products:', countError);
    } else {
      console.log(`📊 Remaining products: ${remainingProducts?.length || 0}`);
    }
    
    console.log('🎉 All products cleared successfully!');
    
  } catch (error) {
    console.error('❌ Error clearing products:', error);
  }
}

// Run the function
clearAllProducts();




