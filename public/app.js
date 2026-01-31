// --- CONFIGURATION ---
const SUPABASE_URL = 'https://sbpigwgaqwsuloqlcieh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_OFPJwp0mD1FP8h3HP5mJTg_JP_wRj7A'; 
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// --- BANGLADESH LOCATION DATA (ALL 8 DIVISIONS & 64 DISTRICTS) ---
const locationData = {
    "Barisal": {
        "Barguna": ["Sadar", "Amtali", "Betagi", "Bamna", "Patharghata", "Taltali"],
        "Barisal": ["Sadar", "Bakerganj", "Babuganj", "Wazirpur", "Banaripara", "Gournadi", "Agailjhara", "Mehendiganj", "Muladi", "Hizla"],
        "Bhola": ["Sadar", "Borhanuddin", "Char Fasson", "Daulatkhan", "Lalmohan", "Manpura", "Tazumuddin"],
        "Jhalokati": ["Sadar", "Kathalia", "Nalchity", "Rajapur"],
        "Patuakhali": ["Sadar", "Bauphal", "Dashmina", "Galachipa", "Kalapara", "Mirzaganj", "Rangabali", "Dumki"],
        "Pirojpur": ["Sadar", "Bhandaria", "Kawkhali", "Mathbaria", "Nazirpur", "Nesarabad", "Indurkani"]
    },
    "Chittagong": {
        "Bandarban": ["Sadar", "Thanchi", "Lama", "Naikhongchhari", "Ali Kadam", "Rowangchhari", "Ruma"],
        "Brahmanbaria": ["Sadar", "Kasba", "Nasirnagar", "Sarail", "Ashuganj", "Akhaura", "Nabinagar", "Bancharampur", "Bijoynagar"],
        "Chandpur": ["Sadar", "Hajiganj", "Kachua", "Faridganj", "Matlab North", "Matlab South", "Haimchar", "Shahrasti"],
        "Chittagong": ["Sadar", "Hathazari", "Patiya", "Rangunia", "Mirsharai", "Sitakunda", "Sandwip", "Banshkhali", "Anwara", "Chandanaish", "Boalkhali", "Fatikchhari", "Lohagara", "Satkania", "Raozan"],
        "Comilla": ["Sadar", "Barura", "Chandina", "Daudkandi", "Laksam", "Muradnagar", "Debidwar", "Homna", "Langalkot", "Burichang"],
        "Cox's Bazar": ["Sadar", "Chakaria", "Cox's Bazar Sadar", "Kutubdia", "Maheshkhali", "Ramu", "Teknaf", "Ukhia", "Pekua"],
        "Feni": ["Sadar", "Chhagalnaiya", "Daganbhuiyan", "Parshuram", "Fulgazi", "Sonagazi"],
        "Khagrachhari": ["Sadar", "Dighinala", "Lakshmichhari", "Mahalchhari", "Manikchhari", "Matiranga", "Panchhari", "Ramgarh"],
        "Lakshmipur": ["Sadar", "Raipur", "Ramganj", "Ramgati", "Kamalnagar"],
        "Noakhali": ["Sadar", "Begumganj", "Chatkhil", "Companiganj", "Hatiya", "Senbagh", "Sonaimuri", "Subarnachar", "Kabirhat"],
        "Rangamati": ["Sadar", "Bagaichhari", "Barkal", "Kawkhali", "Kaptai", "Juraichhari", "Langadu", "Naniarchar", "Rajasthali", "Belaichhari"]
    },
    "Dhaka": {
        "Dhaka": ["Savar", "Dhamrai", "Keraniganj", "Nawabganj", "Dohar", "Tejgaon", "Mirpur", "Gulshan", "Uttara", "Dhanmondi"],
        "Faridpur": ["Sadar", "Boalmari", "Alfadanga", "Madhukhali", "Bhanga", "Nagarkanda", "Charbhadrasan", "Sadarpur", "Saltha"],
        "Gazipur": ["Sadar", "Kaliakair", "Kapasia", "Sreepur", "Kaliganj"],
        "Gopalganj": ["Sadar", "Kashiani", "Kotalipara", "Muksudpur", "Tungipara"],
        "Kishoreganj": ["Sadar", "Bhairab", "Bajitpur", "Karimganj", "Hossainpur", "Itna", "Katiadi", "Kuliarchar", "Mithamain", "Nikli", "Pakundia", "Tarail"],
        "Madaripur": ["Sadar", "Kalkini", "Rajoir", "Shibchar"],
        "Manikganj": ["Sadar", "Singair", "Shibalaya", "Saturia", "Harirampur", "Ghior", "Daulatpur"],
        "Munshiganj": ["Sadar", "Lohajang", "Sirajdikhan", "Sreenagar", "Tongibari", "Gazaria"],
        "Narayanganj": ["Sadar", "Bandar", "Rupganj", "Sonargaon", "Araihazar"],
        "Narsingdi": ["Sadar", "Belabo", "Monohardi", "Palash", "Raipura", "Shibpur"],
        "Rajbari": ["Sadar", "Goalanda", "Pangsha", "Baliakandi", "Kalukhali"],
        "Shariatpur": ["Sadar", "Naria", "Zajira", "Gosairhat", "Bhedarganj", "Damudya"],
        "Tangail": ["Sadar", "Gopalpur", "Basail", "Bhuapur", "Delduar", "Ghatail", "Kalihati", "Madhupur", "Mirzapur", "Nagarpur", "Sakhipur", "Dhanbari"]
    },
    "Khulna": {
        "Bagerhat": ["Sadar", "Chitalmari", "Fakirhat", "Kachua", "Mollahat", "Mongla", "Morrelganj", "Rampal", "Sarankhola"],
        "Chuadanga": ["Sadar", "Alamdanga", "Damurhuda", "Jibannagar"],
        "Jessore": ["Sadar", "Abhaynagar", "Bagherpara", "Chaugachha", "Jhikargachha", "Keshabpur", "Manirampur", "Sharsha"],
        "Jhenaidah": ["Sadar", "Harinakunda", "Kaliganj", "Kotchandpur", "Maheshpur", "Shailkupa"],
        "Khulna": ["Sadar", "Batiaghata", "Dacope", "Dumuria", "Dighalia", "Koyra", "Paikgachha", "Phultala", "Rupsha", "Terokhada"],
        "Kushtia": ["Sadar", "Bheramara", "Daulatpur", "Khoksa", "Kumarkhali", "Mirpur"],
        "Magura": ["Sadar", "Mohammadpur", "Shalikha", "Sreepur"],
        "Meherpur": ["Sadar", "Gangni", "Mujibnagar"],
        "Narail": ["Sadar", "Kalia", "Lohagara"],
        "Satkhira": ["Sadar", "Assasuni", "Debhata", "Kalaroa", "Kaliganj", "Shyamnagar", "Tala"]
    },
    "Mymensingh": {
        "Jamalpur": ["Sadar", "Bakshiganj", "Dewanganj", "Islampur", "Madarganj", "Melandaha", "Sarishabari"],
        "Mymensingh": ["Sadar", "Bhaluka", "Dhobaura", "Fulbaria", "Gaffargaon", "Gauripur", "Haluaghat", "Ishwarganj", "Muktagachha", "Nandail", "Phulpur", "Trishal"],
        "Netrokona": ["Sadar", "Atpara", "Barhatta", "Durgapur", "Khaliajuri", "Kalmakanda", "Kendua", "Madan", "Mohanganj", "Purbadhala"],
        "Sherpur": ["Sadar", "Jhenaigati", "Nakla", "Nalitabari", "Sreebardi"]
    },
    "Rajshahi": {
        "Bogra": ["Sadar", "Adamdighi", "Dhunat", "Dhupchanchia", "Gabtali", "Kahaloo", "Nandigram", "Sariakandi", "Sahajanpur", "Sherpur", "Shibganj", "Sonatala"],
        "Chapainawabganj": ["Sadar", "Gomastapur", "Nachol", "Bholahat", "Shibganj"],
        "Joypurhat": ["Sadar", "Akkelpur", "Kalai", "Khetlal", "Panchbibi"],
        "Naogaon": ["Sadar", "Atrai", "Badalgachhi", "Dhamoirhat", "Manda", "Mohadevpur", "Niamatpur", "Patnitala", "Porsha", "Raninagar", "Sapahar"],
        "Natore": ["Sadar", "Bagatipara", "Baraigram", "Gurudaspur", "Lalpur", "Naldanga", "Singra"],
        "Pabna": ["Sadar", "Atgharia", "Bera", "Bhangura", "Chatmohar", "Faridpur", "Ishwardi", "Santhia", "Sujanagar"],
        "Rajshahi": ["Sadar", "Bagha", "Bagmara", "Charghat", "Durgapur", "Godagari", "Mohanpur", "Paba", "Puthia", "Tanore"],
        "Sirajganj": ["Sadar", "Belkuchi", "Chauhali", "Kamarkhanda", "Kazipur", "Raiganj", "Shahjadpur", "Tarash", "Ullapara"]
    },
    "Rangpur": {
        "Dinajpur": ["Sadar", "Birampur", "Birganj", "Bochaganj", "Chirirbandar", "Fulbari", "Ghoraghat", "Hakimpur", "Kaharole", "Khansama", "Nawabganj", "Parbatipur"],
        "Gaibandha": ["Sadar", "Fulchhari", "Gobindaganj", "Palashbari", "Sadullapur", "Saghata", "Sundarganj"],
        "Kurigram": ["Sadar", "Bhurungamari", "Char Rajibpur", "Chilmari", "Phulbari", "Nageshwari", "Rajarhat", "Raomari", "Ulipur"],
        "Lalmonirhat": ["Sadar", "Aditmari", "Hatibandha", "Kaliganj", "Patgram"],
        "Nilphamari": ["Sadar", "Dimla", "Domar", "Jaldhaka", "Kishoreganj", "Saidpur"],
        "Panchagarh": ["Sadar", "Atwari", "Boda", "Debiganj", "Tetulia"],
        "Rangpur": ["Sadar", "Badarganj", "Gangachhara", "Kaunia", "Mithapukur", "Pirgachha", "Pirganj", "Taraganj"],
        "Thakurgaon": ["Sadar", "Baliadangi", "Haripur", "Pirganj", "Ranishankail"]
    },
    "Sylhet": {
        "Habiganj": ["Sadar", "Ajmiriganj", "Bahubal", "Baniyachong", "Chunarughat", "Lakhai", "Madhabpur", "Nabiganj", "Shaistaganj"],
        "Moulvibazar": ["Sadar", "Barlekha", "Juri", "Kamalganj", "Kulaura", "Rajnagar", "Sreemangal"],
        "Sunamganj": ["Sadar", "Bishwamvarpur", "Chhatak", "Derai", "Dharamapasha", "Dowarabazar", "Jagannathpur", "Jamalganj", "Shalla", "South Sunamganj", "Tahirpur"],
        "Sylhet": ["Sadar", "Balaganj", "Beanibazar", "Bishwanath", "Companiganj", "Fenchuganj", "Golapganj", "Gowainghat", "Jaintiapur", "Kanaighat", "Osmani Nagar", "South Surma", "Zakiganj"]
    }
};

// --- DROPDOWN LOGIC ---

// Initialize Divisions on Load (Automatically populates the Division Dropdown)
window.onload = function() {
    const divisions = Object.keys(locationData).sort();
    const sDiv = document.getElementById('s-division');
    const aDiv = document.getElementById('a-division');
    
    // Clear previous options except the first one
    if(sDiv) sDiv.innerHTML = '<option value="">বিভাগ</option>';
    if(aDiv) aDiv.innerHTML = '<option value="">বিভাগ</option>';

    divisions.forEach(div => {
        if(sDiv) sDiv.add(new Option(div, div));
        if(aDiv) aDiv.add(new Option(div, div));
    });
};

// Load Districts based on Division
function loadDistricts(prefix) {
    const division = document.getElementById(`${prefix}-division`).value;
    const districtSelect = document.getElementById(`${prefix}-district`);
    const upazilaSelect = document.getElementById(`${prefix}-upazila`);

    // Reset
    districtSelect.innerHTML = '<option value="">জেলা</option>';
    upazilaSelect.innerHTML = '<option value="">উপজেলা</option>';
    districtSelect.disabled = true;
    upazilaSelect.disabled = true;

    if (division && locationData[division]) {
        const districts = Object.keys(locationData[division]).sort();
        districts.forEach(dist => {
            districtSelect.add(new Option(dist, dist));
        });
        districtSelect.disabled = false;
    }
}

// Load Upazilas based on District
function loadUpazilas(prefix) {
    const division = document.getElementById(`${prefix}-division`).value;
    const district = document.getElementById(`${prefix}-district`).value;
    const upazilaSelect = document.getElementById(`${prefix}-upazila`);

    // Reset
    upazilaSelect.innerHTML = '<option value="">উপজেলা</option>';
    upazilaSelect.disabled = true;

    if (division && district && locationData[division][district]) {
        const upazilas = locationData[division][district].sort();
        upazilas.forEach(upa => {
            upazilaSelect.add(new Option(upa, upa));
        });
        upazilaSelect.disabled = false;
    }
}


// --- SEARCH LOGIC ---
async function performSearch() {
    const category = document.getElementById('s-category').value;
    const division = document.getElementById('s-division').value;
    const district = document.getElementById('s-district').value;
    const upazila = document.getElementById('s-upazila').value;
    const union = document.getElementById('s-union').value;
    const village = document.getElementById('s-village').value;

    const list = document.getElementById('results-list');
    document.getElementById('search-section').classList.add('hidden');
    document.getElementById('results-section').classList.remove('hidden');
    document.getElementById('loading').classList.remove('hidden');
    list.innerHTML = '';

    try {
        const params = new URLSearchParams({
            category, division, district, upazila, union, village
        });

        const res = await fetch(`/api/search?${params.toString()}`);
        const data = await res.json();
        
        document.getElementById('loading').classList.add('hidden');

        if (data.length === 0) {
            list.innerHTML = `<div class="text-center p-6 bg-white rounded">
                <p class="font-bold text-gray-500">কোন তথ্য পাওয়া যায়নি</p>
                <p class="text-xs text-gray-400">বানান বা এলাকা পরিবর্তন করে দেখুন</p>
            </div>`;
            return;
        }

        data.forEach(item => {
            const badge = item.verification_level !== 'basic' ? '✅' : '';
            const html = `
                <div class="bg-white p-4 rounded shadow border border-slate-200">
                    <h4 class="font-bold text-lg text-slate-800">${item.name} ${badge}</h4>
                    <p class="text-xs font-bold text-green-700 uppercase">${item.category}</p>
                    <p class="text-sm text-gray-500 mt-1">
                        📍 ${item.union_ward ? item.union_ward + ', ' : ''} ${item.upazila}, ${item.district}
                    </p>
                    <p class="text-xs text-gray-400">গ্রাম: ${item.village || 'উল্লেখ নেই'}</p>
                    
                    <a href="tel:${item.mobile_display}" class="block mt-3 bg-green-600 text-white text-center py-2 rounded font-bold">
                        📞 ${item.mobile_display}
                    </a>
                </div>
            `;
            list.innerHTML += html;
        });

    } catch (err) {
        console.error(err);
        list.innerHTML = `<div class="text-red-500">Error loading data.</div>`;
    }
}

// --- ADD PROVIDER LOGIC ---
async function submitProvider() {
    const data = {
        name: document.getElementById('a-name').value,
        mobile: document.getElementById('a-mobile').value,
        category: document.getElementById('a-category').value,
        division: document.getElementById('a-division').value,
        district: document.getElementById('a-district').value,
        upazila: document.getElementById('a-upazila').value,
        union: document.getElementById('a-union').value,
        village: document.getElementById('a-village').value,
    };

    if(!data.name || !data.mobile || !data.division || !data.upazila) {
        alert("নাম, মোবাইল এবং ঠিকানা (বিভাগ থেকে উপজেলা) অবশ্যই দিন।");
        return;
    }

    try {
        const res = await fetch('/api/add-provider', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        });
        const result = await res.json();
        
        if(result.success) {
            alert("সফলভাবে যুক্ত হয়েছে!");
            document.getElementById('add-modal').classList.add('hidden');
            location.reload();
        } else {
            alert("Error: " + result.error);
        }
    } catch(err) {
        alert("Server Error");
    }
}

// Modal Helpers
function openAddModal() { document.getElementById('add-modal').classList.remove('hidden'); }
function showLogin() { document.getElementById('login-modal').classList.remove('hidden'); }
function hideLogin() { document.getElementById('login-modal').classList.add('hidden'); }
async function handleLogin() {
    const email = document.getElementById('login-email').value;
    if (!email) return alert("ইমেইল দিন");
    const { error } = await supabaseClient.auth.signInWithOtp({
        email: email, options: { emailRedirectTo: window.location.href }
    });
    if (error) alert("Error: " + error.message);
    else { alert("ইমেইল চেক করুন!"); hideLogin(); }
}