const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const supabase = require('./src/config/supabaseClient');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// --- SECURITY: ALLOW EVERYTHING FOR MVP ---
// We disable ContentSecurityPolicy to stop blocking your buttons/scripts
app.use(
  helmet({
    contentSecurityPolicy: false, 
  })
);

app.use(cors());
app.use(express.json());

// --- RATE LIMITING ---
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100
});
app.use('/api/', limiter);

// --- SERVE STATIC FRONTEND ---
app.use(express.static(path.join(__dirname, 'public')));

// --- API ROUTES ---
// --- API ROUTES ---

// 1. Search Providers (Updated for Granular Filtering)
app.get('/api/search', async (req, res) => {
    const { q, category, division, district, upazila, union, village } = req.query;
    
    let query = supabase.from('providers').select('*');

    // Filter by Category
    if (category) query = query.eq('category', category);

    // Filter by Location Hierarchy
    if (division) query = query.eq('division', division);
    if (district) query = query.eq('district', district);
    if (upazila) query = query.eq('upazila', upazila);
    
    // Fuzzy search for text fields (Post Office / Village / Name / Mobile)
    if (union) query = query.ilike('union_ward', `%${union}%`);
    if (village) query = query.ilike('village', `%${village}%`);
    
    // Name or Mobile search
    if (q) query = query.or(`name.ilike.%${q}%,mobile_display.ilike.%${q}%`);

    const { data, error } = await query;

    if (error) return res.status(500).json({ error: error.message });
    res.json(data || []);
});

// 2. Add Provider (Updated for 6-Level Address)
app.post('/api/add-provider', async (req, res) => {
    const { name, mobile, category, division, district, upazila, union, village } = req.body;

    // Validation
    if (!name || !mobile || !category || !division || !district || !upazila) {
        return res.status(400).json({ error: "অনুগ্রহ করে বিভাগ, জেলা এবং উপজেলা তথ্য দিন।" });
    }

    const { data, error } = await supabase
        .from('providers')
        .insert([{ 
            name, 
            mobile_display: mobile, 
            category, 
            division, 
            district, 
            upazila, 
            union_ward: union, 
            village,
            verification_level: 'basic',
            is_verified: true
        }])
        .select();

    if (error) return res.status(500).json({ error: error.message });
    res.json({ success: true, data });
});
// --- NEW ROUTE: Add a Service Provider ---
app.post('/api/add-provider', async (req, res) => {
    const { name, mobile, district, category } = req.body;

    // 1. Basic Validation
    if (!name || !mobile || !district || !category) {
        return res.status(400).json({ error: "সব তথ্য দিন (All fields required)" });
    }

    // 2. Insert into Supabase
    const { data, error } = await supabase
        .from('providers')
        .insert([
            { 
                name: name,
                mobile_display: mobile, // Storing public number
                district: district,
                category: category,
                verification_level: 'basic', // Default level
                is_verified: true
            }
        ])
        .select();

    if (error) {
        console.error("Insert Error:", error.message);
        return res.status(500).json({ error: error.message });
    }

    res.json({ success: true, data });
});
// Start Server
app.listen(PORT, () => {
    console.log(`✅ VerifyBD Server running on http://localhost:${PORT}`);
});