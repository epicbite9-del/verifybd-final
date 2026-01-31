require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// Fail gracefully if keys are missing (for dev mode)
if (!supabaseUrl || !supabaseKey) {
    console.warn("⚠️ Supabase Credentials missing in .env");
}

const supabase = createClient(supabaseUrl || 'https://xyz.supabase.co', supabaseKey || 'public-anon-key');

module.exports = supabase;
