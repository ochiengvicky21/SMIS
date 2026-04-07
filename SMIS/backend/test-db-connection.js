const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://hozddeyqkccsptyioxou.supabase.co';
const supabaseServiceKey = 'sb_publishable_LM1KAGPSTvH1IuNGr6ZHUw_Xql62aPG';

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    const { data, error } = await supabase.from('schools').select('COUNT(*)', { count: 'exact', head: true });
    
    if (error) {
      console.error('Connection failed:', error);
      process.exit(1);
    }
    
    console.log('✓ Database connection successful!');
    console.log('Test query executed without errors.');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

testConnection();
