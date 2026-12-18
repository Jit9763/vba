// Census of India 2027 - Phase 2 Population Enumeration (PE) Data & Core Logic
// Based on Official PE Instruction Manual (100% Bilingual: Hindi & English)

const PE_CODES = {
    // Annexure XI: Q.2 Relationship to Head (01-32)
    relationships: [
        { code: "01", en: "Head", hi: "मुखिया (Head)" },
        { code: "02", en: "Husband / Wife", hi: "पति / पत्नी" },
        { code: "03", en: "Son / Daughter", hi: "पुत्र / पुत्री" },
        { code: "04", en: "Daughter-in-law (Son's Wife)", hi: "पुत्रवधू (पुत्र की पत्नी)" },
        { code: "05", en: "Son-in-law (Daughter's Husband)", hi: "दामाद (पुत्री का पति)" },
        { code: "06", en: "Grand Child (Son's Son / Son's Daughter)", hi: "पोता / पोती" },
        { code: "07", en: "Grand Child (Daughter's Son / Daughter's Daughter)", hi: "दोहिता / दोहिती" },
        { code: "08", en: "Son's Son's Wife", hi: "पौत्र वधू" },
        { code: "09", en: "Son's Daughter's Husband", hi: "पौत्री का पति" },
        { code: "10", en: "Daughter's Son's Wife", hi: "दोहिते की पत्नी" },
        { code: "11", en: "Daughter's Daughter's Husband", hi: "दोहिती का पति" },
        { code: "12", en: "Parents (Father / Mother)", hi: "माता / पिता" },
        { code: "13", en: "Brother / Sister", hi: "भाई / बहन" },
        { code: "14", en: "Brother's Wife", hi: "भाई की पत्नी (भाभी)" },
        { code: "15", en: "Sister's Husband", hi: "बहन का पति (जीजा)" },
        { code: "16", en: "Brother's Son / Brother's Daughter", hi: "भतीजा / भतीजी" },
        { code: "17", en: "Sister's Son / Sister's Daughter", hi: "भांजा / भांजी" },
        { code: "18", en: "Grandparents (Father's Father / Father's Mother)", hi: "दादा / दादी" },
        { code: "19", en: "Grandparents (Mother's Father / Mother's Mother)", hi: "नाना / नानी" },
        { code: "20", en: "Husband's Father / Husband's Mother", hi: "ससुर / सास (पति के)" },
        { code: "21", en: "Husband's Brother / Husband's Sister", hi: "देवर/जेठ / ननद" },
        { code: "22", en: "Wife's Father / Wife's Mother", hi: "ससुर / सास (पत्नी के)" },
        { code: "23", en: "Wife's Brother / Wife's Sister", hi: "साला / साली" },
        { code: "24", en: "Father's Brother / Father's Sister", hi: "चाचा/ताऊ / बुआ" },
        { code: "25", en: "Father's Brother's Wife", hi: "चाची / ताई" },
        { code: "26", en: "Father's Sister's Husband", hi: "फूफा" },
        { code: "27", en: "Mother's Brother / Mother's Sister", hi: "मामा / मौसी" },
        { code: "28", en: "Mother's Brother's Wife", hi: "मामी" },
        { code: "29", en: "Mother's Sister's Husband", hi: "मौसा" },
        { code: "30", en: "Other Relative (Male / Female)", hi: "अन्य रिश्तेदार" },
        { code: "31", en: "Domestic Servant (Male / Female)", hi: "घरेलू नौकर" },
        { code: "32", en: "Other Unrelated Person / Visitor / Guest", hi: "अन्य असंबद्ध व्यक्ति / अतिथि" }
    ],

    maritalStatus: [
        { code: "1", en: "Never married", hi: "कभी विवाह नहीं हुआ (अविवाहित)" },
        { code: "2", en: "Currently married", hi: "वर्तमान में विवाहित" },
        { code: "3", en: "Widowed", hi: "विधवा / विधुर" },
        { code: "4", en: "Separated", hi: "पृथक / अलग" },
        { code: "5", en: "Divorced", hi: "तलाकशुदा" }
    ],

    religions: [
        { code: "1", en: "Hindu", hi: "हिन्दू" },
        { code: "2", en: "Muslim", hi: "मुस्लिम" },
        { code: "3", en: "Christian", hi: "ईसाई" },
        { code: "4", en: "Sikh", hi: "सिख" },
        { code: "5", en: "Buddhist", hi: "बौद्ध" },
        { code: "6", en: "Jain", hi: "जैन" },
        { code: "9", en: "Other", hi: "अन्य" }
    ],

    // Rajasthan notified sample SCs & STs + general entry
    rajasthanSCs: [
        "Balai", "Bairwa", "Balmiki / Bhangi", "Chamar / Jatav / Mochi", "Dhobi", "Dholi", "Dom",
        "Gancha", "Khatik", "Koli / Kori", "Megh / Meghwal", "Nat", "Regar / Raigar", "Salvi", "Sansi", "Sargara", "Other Notified SC"
    ],
    rajasthanSTs: [
        "Mina / Meena", "Bhil", "Bhil Mina", "Damor / Damaria", "Dhanka", "Garasia", "Kathodi", "Kokna", "Koli Dhor", "Naikda", "Patelia", "Sahariya", "Other Notified ST"
    ],

    disabilities: [
        { code: "1", en: "In Seeing", hi: "देखने में (दृष्टिबाधित)" },
        { code: "2", en: "In Hearing", hi: "सुनने में (श्रवणबाधित)" },
        { code: "3", en: "In Speech", hi: "बोलने में (वाक् बाधित)" },
        { code: "4", en: "In Mobility", hi: "चलने-फिरने में (अस्थि विकलांगता)" },
        { code: "5", en: "Intellectual disability", hi: "बौद्धिक दिव्यांगता" },
        { code: "6", en: "Mental illness", hi: "मानसिक बीमारी" },
        { code: "7", en: "Due to acid attack", hi: "एसिड अटैक के कारण" },
        { code: "8", en: "Due to chronic neurological disease", hi: "पुरानी तंत्रिका संबंधी बीमारी" },
        { code: "9", en: "Due to blood disorder", hi: "रक्त विकार (थैलेसीमिया/हीमोफीलिया आदि)" }
    ],

    // Official Mother Tongue Directory (Annexure XI)
    motherTongues: [
        { code: "19", name: "Hindi" }, { code: "122", name: "Marwari" }, { code: "124", name: "Mewari" },
        { code: "52", name: "Dhundhari" }, { code: "143", name: "Rajasthani" }, { code: "28", name: "Bagri" },
        { code: "29", name: "BagriRajasthani" }, { code: "60", name: "Hara (Harauti)" }, { code: "61", name: "Haryanvi" },
        { code: "125", name: "Mewati" }, { code: "44", name: "Brajbhasha" }, { code: "119", name: "Malvi" },
        { code: "130", name: "Nimadi" }, { code: "30", name: "Banjari" }, { code: "55", name: "Gojri" },
        { code: "15", name: "Urdu" }, { code: "8", name: "Punjabi" }, { code: "18", name: "Gujarati" },
        { code: "11", name: "Sindhi" }, { code: "95", name: "English" }, { code: "9", name: "Sanskrit" },
        { code: "5", name: "Marathi" }, { code: "12", name: "Bengali" }, { code: "13", name: "Tamil" },
        { code: "14", name: "Telugu" }, { code: "20", name: "Kannada" }, { code: "3", name: "Malayalam" },
        { code: "7", name: "Odia" }, { code: "1", name: "Assamese" }, { code: "2", name: "Maithili" },
        { code: "38", name: "Bhojpuri" }, { code: "6", name: "Nepali" }, { code: "21", name: "Kashmiri" },
        { code: "86", name: "Bhili" }, { code: "99", name: "Gondi" }, { code: "10", name: "Santali" }
    ],

    attendanceStatus: [
        { code: "1", group: "Attending", en: "School", hi: "स्कूल / विद्यालय" },
        { code: "2", group: "Attending", en: "College", hi: "कॉलेज" },
        { code: "3", group: "Attending", en: "Vocational", hi: "व्यावसायिक (Vocational)" },
        { code: "4", group: "Attending", en: "Professional", hi: "प्रोफेशनल संस्थान" },
        { code: "5", group: "Attending", en: "Special institution for disabled", hi: "दिव्यांग विशेष संस्थान" },
        { code: "6", group: "Attending", en: "Literacy Centre", hi: "साक्षरता केंद्र" },
        { code: "7", group: "Attending", en: "Other institution", hi: "अन्य संस्थान" },
        { code: "8", group: "Not Attending", en: "Attended before", hi: "पूर्व में अध्ययन किया" },
        { code: "9", group: "Not Attending", en: "Never attended", hi: "कभी अध्ययन नहीं किया" }
    ],

    educationLevels: [
        { code: "0", en: "Pre-primary", hi: "प्री-प्राइमरी (पूर्व-प्राथमिक)", isHigher: false },
        { code: "01", en: "Class 1", hi: "कक्षा 1", isHigher: false },
        { code: "02", en: "Class 2", hi: "कक्षा 2", isHigher: false },
        { code: "03", en: "Class 3", hi: "कक्षा 3", isHigher: false },
        { code: "04", en: "Class 4", hi: "कक्षा 4", isHigher: false },
        { code: "05", en: "Class 5", hi: "कक्षा 5 (प्राथमिक)", isHigher: false },
        { code: "06", en: "Class 6", hi: "कक्षा 6", isHigher: false },
        { code: "07", en: "Class 7", hi: "कक्षा 7", isHigher: false },
        { code: "08", en: "Class 8", hi: "कक्षा 8 (उच्च प्राथमिक)", isHigher: false },
        { code: "09", en: "Class 9", hi: "कक्षा 9", isHigher: false },
        { code: "10", en: "Class 10", hi: "कक्षा 10 (माध्यमिक)", isHigher: false },
        { code: "11", en: "Class 11", hi: "कक्षा 11", isHigher: true },
        { code: "12", en: "Class 12", hi: "कक्षा 12 (उच्च माध्यमिक)", isHigher: true },
        { code: "13", en: "I.T.I.", hi: "आई.टी.आई. (I.T.I.)", isHigher: true },
        { code: "14", en: "Diploma / Certificate", hi: "डिप्लोमा / सर्टिफिकेट", isHigher: true },
        { code: "15", en: "Bachelor / Undergraduate", hi: "स्नातक (B.A./B.Sc./B.Com./B.Tech)", isHigher: true },
        { code: "16", en: "PG Diploma", hi: "पीजी डिप्लोमा", isHigher: true },
        { code: "17", en: "Masters / Post graduate", hi: "स्नातकोत्तर (M.A./M.Sc./M.Com)", isHigher: true },
        { code: "18", en: "M.Phil", hi: "एम.फिल.", isHigher: true },
        { code: "19", en: "Doctorate & above", hi: "पीएचडी / डॉक्टरेट एवं उच्च", isHigher: true }
    ],

    streams: [
        { code: "1", en: "Arts / Social science", hi: "कला / सामाजिक विज्ञान" },
        { code: "2", en: "Science", hi: "विज्ञान" },
        { code: "3", en: "Commerce", hi: "वाणिज्य" },
        { code: "4", en: "Engineering & Technology", hi: "इंजीनियरिंग एवं प्रौद्योगिकी" },
        { code: "5", en: "IT & Computer", hi: "आईटी एवं कंप्यूटर" },
        { code: "6", en: "Language", hi: "भाषा" },
        { code: "7", en: "Medical science", hi: "चिकित्सा विज्ञान" },
        { code: "8", en: "Education", hi: "शिक्षा (B.Ed/BSTC)" },
        { code: "9", en: "Management", hi: "प्रबंधन" },
        { code: "10", en: "Law", hi: "विधि (Law)" },
        { code: "11", en: "Agriculture & allied activity", hi: "कृषि एवं संबद्ध क्षेत्र" },
        { code: "12", en: "Other", hi: "अन्य" }
    ],

    workerStatus: [
        { code: "1", group: "Yes", en: "Main worker (worked for 6 months or more)", hi: "मुख्य कर्मकार (6 माह या अधिक कार्य)" },
        { code: "2", group: "Yes", en: "Marginal worker (3 months or more but less than 6 months)", hi: "सीमांत कर्मकार (3 से 6 माह से कम)" },
        { code: "3", group: "Yes", en: "Semi-marginal worker (worked for less than 3 months)", hi: "अर्ध-सीमांत कर्मकार (3 माह से कम)" },
        { code: "4", group: "No", en: "Non-worker (if not worked at all)", hi: "गैर-कर्मकार (बिल्कुल कार्य नहीं किया)" }
    ],

    economicCategories: [
        { code: "1", en: "Cultivator", hi: "काश्तकार / कृषक" },
        { code: "2", en: "Agricultural labourer", hi: "खेतिहर मजदूर" },
        { code: "3", en: "Worker in Household Industry", hi: "पारिवारिक उद्योग कर्मकार" },
        { code: "4", en: "Other worker: Plantation, livestock, forestry, fishing, hunting & allied", hi: "अन्य कर्मकार: पशुपालन, बागवानी, वानिकी, मत्स्य" },
        { code: "5", en: "Other worker: Manufacturing activities", hi: "अन्य कर्मकार: विनिर्माण (Manufacturing)" },
        { code: "6", en: "Other worker: Construction activities", hi: "अन्य कर्मकार: निर्माण कार्य (Construction)" },
        { code: "7", en: "Other worker: Services activities", hi: "अन्य कर्मकार: सेवा क्षेत्र (शिक्षक/सरकारी/व्यापार)" },
        { code: "8", en: "Other worker: Other activities (Mining etc.)", hi: "अन्य कर्मकार: अन्य कार्य (खनन आदि)" }
    ],

    classOfWorker: [
        { code: "1", en: "Employer", hi: "नियोक्ता (Employer)" },
        { code: "2", en: "Employee", hi: "कर्मचारी (Employee)" },
        { code: "3", en: "Single worker", hi: "एकल कर्मकार (स्वयं का कार्य)" },
        { code: "4", en: "Family worker", hi: "पारिवारिक कर्मकार" }
    ],

    sampleOccupations: [
        "Farmer / Cultivator", "Agricultural Worker", "Government Teacher / Lecturer", "Clerk / LDC / UDC",
        "Mason / Construction Worker", "Shopkeeper / Retail Trader", "Driver (Auto / Bus / Truck)",
        "Dairy / Livestock Rearer", "Tailor / Garment Worker", "Carpenter", "Blacksmith",
        "Electrician / Plumber", "Computer Operator / IT Engineer", "Doctor / Nurse / Health Worker",
        "Labourer / Daily Wage Worker", "Bank Employee", "Police / Defence Personnel"
    ],

    nonEconomicActivities: [
        { code: "1", en: "Student", hi: "विद्यार्थी / छात्र" },
        { code: "2", en: "Household duties", hi: "घरेलू कार्य (गृहिणी)" },
        { code: "3", en: "Dependent", hi: "आश्रित (बच्चे / बुजुर्ग)" },
        { code: "4", en: "Pensioner", hi: "पेंशनभोगी" },
        { code: "5", en: "Rentier", hi: "किरायाजीवी (Rentier)" },
        { code: "6", en: "Other", hi: "अन्य" }
    ],

    seekingWork: [
        { code: "1", en: "Yes - Full time work", hi: "हाँ - पूर्णकालिक कार्य" },
        { code: "2", en: "Yes - Part time work", hi: "हाँ - अंशकालिक कार्य" },
        { code: "3", en: "No", hi: "नहीं" }
    ],

    travelModes: [
        { code: "1", en: "On foot", hi: "पैदल" },
        { code: "2", en: "Bicycle", hi: "साइकिल" },
        { code: "3", en: "Moped / Scooter / Motor Cycle", hi: "मोपेड / स्कूटर / मोटरसाइकिल" },
        { code: "4", en: "Car / Jeep / Van", hi: "कार / जीप / वैन" },
        { code: "5", en: "Tempo / Autorickshaw / Taxi", hi: "टेम्पो / ऑटो / टैक्सी" },
        { code: "6", en: "Bus", hi: "बस" },
        { code: "7", en: "Train / Metro rail", hi: "ट्रेन / मेट्रो" },
        { code: "8", en: "Water transport", hi: "जल परिवहन" },
        { code: "9", en: "Any other", hi: "अन्य" },
        { code: "0", en: "No travel", hi: "कोई यात्रा नहीं (घर से कार्य)" }
    ],

    migrationReasons: [
        { code: "1", en: "Work / Employment", hi: "कार्य / रोजगार" },
        { code: "2", en: "Business", hi: "व्यापार" },
        { code: "3", en: "Education", hi: "शिक्षा" },
        { code: "4", en: "Marriage", hi: "विवाह" },
        { code: "5", en: "Moved after birth", hi: "जन्म के बाद स्थानांतरण" },
        { code: "6", en: "Moved with household", hi: "परिवार के साथ स्थानांतरण" },
        { code: "7", en: "Natural calamities", hi: "प्राकृतिक आपदा" },
        { code: "8", en: "Any other", hi: "अन्य कारण" }
    ],

    // Official Census 2027 Country Codes (Annexure XI p.158)
    countries: [
        { code: "00", name: "Indian (India)" },
        { code: "41", name: "Afghanistan" }, { code: "42", name: "Australia" }, { code: "43", name: "Bangladesh" },
        { code: "44", name: "Bhutan" }, { code: "45", name: "Canada" }, { code: "46", name: "China" },
        { code: "47", name: "Fiji" }, { code: "48", name: "France" }, { code: "49", name: "Germany" },
        { code: "50", name: "Indonesia" }, { code: "51", name: "Iran" }, { code: "52", name: "Iraq" },
        { code: "53", name: "Japan" }, { code: "54", name: "Kazakstan" }, { code: "55", name: "Kenya" },
        { code: "56", name: "Kuwait" }, { code: "57", name: "Malaysia" }, { code: "58", name: "Maldives" },
        { code: "59", name: "Mauritius" }, { code: "60", name: "Myanmar" }, { code: "61", name: "Nepal" },
        { code: "62", name: "Nigeria" }, { code: "63", name: "Pakistan" }, { code: "64", name: "Portugal" },
        { code: "65", name: "Saudi Arabia" }, { code: "66", name: "Singapore" }, { code: "67", name: "Sri Lanka" },
        { code: "68", name: "Turkey" }, { code: "69", name: "U.S.A." }, { code: "70", name: "Uganda" },
        { code: "71", name: "UK" }, { code: "72", name: "United Arab Emirates" }, { code: "73", name: "Vietnam" },
        { code: "74", name: "Zambia" }, { code: "99", name: "Any other Country" }
    ],

    // Official Census 2027 State/UT Codes (Manual pp.159-169)
    states: [
        { code: "9", name: "Rajasthan" },
        { code: "1", name: "Jammu and Kashmir" }, { code: "2", name: "Ladakh" },
        { code: "3", name: "Himachal Pradesh" }, { code: "4", name: "Punjab" },
        { code: "5", name: "Chandigarh" }, { code: "6", name: "Uttarakhand" },
        { code: "7", name: "Haryana" }, { code: "8", name: "NCT Of Delhi" },
        { code: "10", name: "Uttar Pradesh" }, { code: "11", name: "Bihar" },
        { code: "12", name: "Sikkim" }, { code: "13", name: "Arunachal Pradesh" },
        { code: "14", name: "Nagaland" }, { code: "15", name: "Manipur" },
        { code: "16", name: "Mizoram" }, { code: "17", name: "Tripura" },
        { code: "18", name: "Meghalaya" }, { code: "19", name: "Assam" },
        { code: "20", name: "West Bengal" }, { code: "21", name: "Jharkhand" },
        { code: "22", name: "Odisha" }, { code: "23", name: "Chhattisgarh" },
        { code: "24", name: "Madhya Pradesh" }, { code: "25", name: "Gujarat" },
        { code: "26", name: "Dadra & Nagar Haveli and Daman & Diu" },
        { code: "27", name: "Maharashtra" }, { code: "28", name: "Andhra Pradesh" },
        { code: "29", name: "Telangana" }, { code: "30", name: "Karnataka" },
        { code: "31", name: "Goa" }, { code: "32", name: "Lakshadweep" },
        { code: "33", name: "Kerala" }, { code: "34", name: "Tamil Nadu" },
        { code: "35", name: "Puducherry" }, { code: "36", name: "Andaman & Nicobar Islands" }
    ],

    // Complete 41 Districts of Rajasthan (Manual p.166) + Representative districts for key states
    districtsByState: {
        "9": [
            { code: "19", name: "Ajmer" }, { code: "20", name: "Beawar" }, { code: "26", name: "Bhilwara" },
            { code: "27", name: "Tonk" }, { code: "10", name: "Nagaur" }, { code: "11", name: "Didwana-Kuchaman" },
            { code: "18", name: "Jaipur" }, { code: "17", name: "Alwar" }, { code: "8", name: "Balotra" },
            { code: "37", name: "Banswara" }, { code: "40", name: "Baran" }, { code: "7", name: "Barmer" },
            { code: "29", name: "Bharatpur" }, { code: "4", name: "Bikaner" }, { code: "33", name: "Bundi" },
            { code: "34", name: "Chittorgarh" }, { code: "3", name: "Churu" }, { code: "28", name: "Dausa" },
            { code: "16", name: "Deeg" }, { code: "30", name: "Dholpur" }, { code: "36", name: "Dungarpur" },
            { code: "2", name: "Hanumangarh" }, { code: "6", name: "Jaisalmer" }, { code: "22", name: "Jalore" },
            { code: "41", name: "Jhalawar" }, { code: "13", name: "Jhunjhunu" }, { code: "9", name: "Jodhpur" },
            { code: "31", name: "Karauli" }, { code: "15", name: "Khairthal-Tijara" }, { code: "39", name: "Kota" },
            { code: "14", name: "Kotputli-Behror" }, { code: "21", name: "Pali" }, { code: "5", name: "Phalodi" },
            { code: "38", name: "Pratapgarh" }, { code: "25", name: "Rajsamand" }, { code: "35", name: "Salumbar" },
            { code: "32", name: "Sawai Madhopur" }, { code: "12", name: "Sikar" }, { code: "23", name: "Sirohi" },
            { code: "1", name: "Sriganganagar" }, { code: "24", name: "Udaipur" }
        ],
        "24": [
            { code: "31", name: "Bhopal" }, { code: "26", name: "Indore" }, { code: "19", name: "Mandsaur" },
            { code: "18", name: "Neemuch" }, { code: "20", name: "Ratlam" }, { code: "21", name: "Ujjain" },
            { code: "4", name: "Gwalior" }, { code: "38", name: "Jabalpur" }
        ],
        "25": [
            { code: "9", name: "Ahmedabad" }, { code: "30", name: "Surat" }, { code: "26", name: "Vadodara" },
            { code: "12", name: "Rajkot" }, { code: "8", name: "Gandhinagar" }, { code: "3", name: "Banas Kantha" }
        ],
        "10": [
            { code: "31", name: "Lucknow" }, { code: "20", name: "Agra" }, { code: "19", name: "Mathura" },
            { code: "49", name: "Prayagraj" }, { code: "72", name: "Varanasi" }, { code: "40", name: "Jhansi" }
        ],
        "7": [
            { code: "20", name: "Gurugram" }, { code: "22", name: "Faridabad" }, { code: "18", name: "Mahendragarh" },
            { code: "19", name: "Rewari" }, { code: "12", name: "Hisar" }
        ],
        "8": [
            { code: "11", name: "New Delhi" }, { code: "8", name: "Central" }, { code: "13", name: "South" }, { code: "10", name: "South West" }
        ],
        "27": [
            { code: "24", name: "Mumbai" }, { code: "23", name: "Mumbai Suburban" }, { code: "26", name: "Pune" }, { code: "9", name: "Nagpur" }
        ]
    },

    presentUseOptions: [
        "Residence",
        "Residence cum other use",
        "Institution",
        "Residence cum Institution",
        "Non-residential",
        "Vacant",
        "Locked",
        "Demolished"
    ],

    // Sample Bhinai EBs for realistic Classroom Training
    sampleEBs: [
        {
            eb: "0003", subEb: "00", label: "0003 - Nagola (Bhinai) [Training Default]",
            state: "Rajasthan - 09", district: "Ajmer - 19", tehsil: "Bhinai - 03",
            village: "Nagola - 0021", ward: "0001", ahlPop: 725, ahlHouses: 128, ahlHouseholds: 135
        },
        {
            eb: "0187/1", subEb: "01", label: "0187/1 - Devliya Kalan (Split Block)",
            state: "Rajasthan - 09", district: "Ajmer - 19", tehsil: "Bhinai - 03",
            village: "Devliya Kalan - 0075", ward: "0001", ahlPop: 700, ahlHouses: 136, ahlHouseholds: 136
        },
        {
            eb: "0068/1", subEb: "01", label: "0068/1 - Bhinai HQ (Split Block)",
            state: "Rajasthan - 09", district: "Ajmer - 19", tehsil: "Bhinai - 03",
            village: "Bhinai - 0029", ward: "0001", ahlPop: 750, ahlHouses: 145, ahlHouseholds: 148
        }
    ],

    // Sample Self-Enumeration IDs (Rule 6.4.2: 11 digits preceded by 'P')
    sampleSEIDs: {
        "P12345678901": {
            headName: "Ramesh Kumar Sharma", membersCount: 3, houseNo: "45", locality: "Main Bazaar Road",
            members: [
                { q1: "Ramesh Kumar Sharma", q2: "01", q3: "1", dob: "15-05-1980", q4b: "47", q5: "2", q6: "24" },
                { q1: "Sunita Sharma", q2: "02", q3: "2", dob: "10-08-1984", q4b: "43", q5: "2", q6: "20" },
                { q1: "Aarav Sharma", q2: "03", q3: "1", dob: "02-03-2010", q4b: "17", q5: "1", q6: "" }
            ]
        },
        "P20270003001": {
            headName: "Kamla Devi Bairwa", membersCount: 2, houseNo: "12", locality: "Regar Mohalla",
            members: [
                { q1: "Kamla Devi Bairwa", q2: "01", q3: "2", dob: "01-01-1968", q4b: "59", q5: "3", q6: "18" },
                { q1: "Mahesh Bairwa", q2: "03", q3: "1", dob: "12-07-1998", q4b: "29", q5: "1", q6: "" }
            ]
        }
    }
};

// Bilingual helpers
function getPeLang() {
    return localStorage.getItem('pe_lang') || 'hi';
}

function setPeLang(l) {
    localStorage.setItem('pe_lang', l);
}

function togglePeLang() {
    setPeLang(getPeLang() === 'hi' ? 'en' : 'hi');
    window.location.reload();
}

function tr(en, hi) {
    return getPeLang() === 'hi' ? hi : en;
}

function applyPeTheme() {
    const theme = localStorage.getItem('pe_bg_theme') || 'default';
    document.body.classList.remove('theme-teal', 'theme-indigo', 'theme-ivory', 'theme-slate');
    if (theme && theme !== 'default') {
        document.body.classList.add('theme-' + theme);
    }
}

function getPeUser() {
    return {
        id: (localStorage.getItem('pe_user_id') || localStorage.getItem('census_user_id') || 'e001').toLowerCase(),
        role: localStorage.getItem('pe_user_role') || localStorage.getItem('census_user_role') || 'enumerator'
    };
}

function getCurrentEB() {
    const ebCode = localStorage.getItem('pe_selected_eb') || '0003';
    return PE_CODES.sampleEBs.find(e => e.eb === ebCode) || PE_CODES.sampleEBs[0];
}

// Initial AHL records pre-loaded from Phase-1 HLO for e001/s001
function getAhlPreloadList() {
    const user = getPeUser();
    if (!['e001', 's001'].includes(user.id)) return [];
    const baseNames = [
        { bldg: "0001", ch: "0001", line: "001", use: "Residence", mem: 5, head: "Manoj Kumar", locality: "Bazar Mohalla" },
        { bldg: "0002", ch: "0002", line: "002", use: "Residence", mem: 4, head: "Rajesh Verma", locality: "Bazar Mohalla" },
        { bldg: "0003", ch: "0003", line: "003", use: "Residence cum other use", mem: 3, head: "Suman Devi", locality: "Kumhar Gali" },
        { bldg: "0004", ch: "0004", line: "004", use: "Residence", mem: 6, head: "Prakash Chand", locality: "Kumhar Gali" },
        { bldg: "0005", ch: "0005", line: "005", use: "Non-residential", mem: 0, head: "Kirana Store", locality: "Main Road" },
        { bldg: "0006", ch: "0006", line: "006", use: "Vacant", mem: 0, head: "-", locality: "Main Road" },
        { bldg: "0007", ch: "0007", line: "007", use: "Residence", mem: 4, head: "Suresh Meena", locality: "Meena Mohalla" },
        { bldg: "0008", ch: "0008", line: "008", use: "Institution", mem: 12, head: "Govt Boys Hostel", locality: "School Road" },
        { bldg: "0009", ch: "0009", line: "009", use: "Residence", mem: 5, head: "Anita Sharma", locality: "Hospital Colony" },
        { bldg: "0010", ch: "0010", line: "010", use: "Residence", mem: 4, head: "Deepak Vaishnav", locality: "Hospital Colony" }
    ];
    return baseNames;
}

function getPeHouseholds() {
    const user = getPeUser();
    const key = 'pe_households_' + user.id;
    let stored = localStorage.getItem(key);
    if (stored) {
        try { return JSON.parse(stored); } catch (e) { return []; }
    }
    // Starter synced PE households ONLY for e001 / s001
    if (['e001', 's001'].includes(user.id)) {
        const starters = [
            {
                id: "PE-HH-101", eb: "0003", buildingNo: "0001", chNo: "0001", lineNo: "001", hhNo: "001",
                presentUse: "Residence", hhType: "Normal", presentMembers: 2, houseNo: "14", locality: "Bazar Mohalla",
                headName: "Manoj Kumar", status: "Synced", seId: "",
                members: [
                    { slNo: 1, q1: "Manoj Kumar", q2: "01", q3: "1", dob: "10-04-1982", q4b: "45", q5: "2", q6: "24", status: "COMPLETE", details: { q7: "Rekha Devi", q8: "00", q9: "1", q10a: "No", q10b: "No", q10c_type: "name", q10c_name: "Kumawat", q13a: "No", q14a: "19", q15a: "1", q15b: "Yes", q16: "8", q17a: "15", q17b: "3", q18: "1", q19: "7", q20: "Shopkeeper", q22: "3", q35: "2", q36_avail: "Yes", q36: "9829011122", q37_avail: "Yes", q37: "412356789012", q38_avail: "Yes", q40: "Yes" } },
                    { slNo: 2, q1: "Rekha Devi", q2: "02", q3: "2", dob: "15-07-1986", q4b: "41", q5: "2", q6: "20", status: "COMPLETE", details: { q7: "Manoj Kumar", q8: "00", q9: "1", q10a: "No", q10b: "No", q10c_type: "name", q10c_name: "Kumawat", q13a: "No", q14a: "19", q15a: "1", q15b: "Yes", q16: "8", q17a: "12", q18: "4", q23: "2", q24: "3", q31d: 1, q31s: 1, q32d: 1, q32s: 1, q33d: 0, q33s: 0, q35: "1", q36_avail: "Yes", q38_avail: "Yes" } }
                ]
            },
            {
                id: "PE-HH-102", eb: "0003", buildingNo: "0002", chNo: "0002", lineNo: "002", hhNo: "002",
                presentUse: "Residence", hhType: "Normal", presentMembers: 1, houseNo: "15", locality: "Bazar Mohalla",
                headName: "Rajesh Verma", status: "Pending", seId: "",
                members: [
                    { slNo: 1, q1: "Rajesh Verma", q2: "01", q3: "1", dob: "01-01-1990", q4b: "37", q5: "2", q6: "25", status: "COMPLETE", details: { q7: "Pooja Verma", q8: "00", q9: "1", q18: "1", q19: "7", q20: "Clerk", q35: "1" } }
                ]
            },
            {
                id: "PE-HH-103", eb: "0003", buildingNo: "0003", chNo: "0003", lineNo: "003", hhNo: "003",
                presentUse: "Residence", hhType: "Normal", presentMembers: 2, houseNo: "21", locality: "Kumhar Gali",
                headName: "Suman Devi", status: "Incomplete", seId: "",
                members: [
                    { slNo: 1, q1: "Suman Devi", q2: "01", q3: "2", dob: "05-06-1979", q4b: "48", q5: "3", q6: "19", status: "INCOMPLETE", details: {} },
                    { slNo: 2, q1: "Rohan Prajapat", q2: "03", q3: "1", dob: "14-09-2004", q4b: "23", q5: "1", q6: "", status: "INCOMPLETE", details: {} }
                ]
            }
        ];
        localStorage.setItem(key, JSON.stringify(starters));
        return starters;
    }
    return [];
}

function savePeHouseholds(list) {
    const user = getPeUser();
    localStorage.setItem('pe_households_' + user.id, JSON.stringify(list));
}

function getNextNewChNo() {
    // Rule 6.2.5 / Situation 7 & 8: New Census House starts from 9001
    const hhs = getPeHouseholds();
    let max9 = 9000;
    hhs.forEach(h => {
        const n = parseInt(h.chNo);
        if (!isNaN(n) && n >= 9001 && n > max9) max9 = n;
    });
    return String(max9 + 1);
}

function getNextLineNumberPE() {
    const hhs = getPeHouseholds();
    const ahl = getAhlPreloadList();
    let max = 0;
    [...ahl, ...hhs].forEach(h => {
        const n = parseInt(h.lineNo || h.line);
        if (!isNaN(n) && n > max) max = n;
    });
    return String(max + 1).padStart(3, '0');
}

function getHouselessList() {
    const user = getPeUser();
    try { return JSON.parse(localStorage.getItem('pe_houseless_' + user.id) || '[]'); } catch (e) { return []; }
}

function saveHouselessList(list) {
    const user = getPeUser();
    localStorage.setItem('pe_houseless_' + user.id, JSON.stringify(list));
}

function setPeDraft(hh) {
    localStorage.setItem('pe_active_hh_draft', JSON.stringify(hh));
}

function getPeDraft() {
    try { return JSON.parse(localStorage.getItem('pe_active_hh_draft') || 'null'); } catch (e) { return null; }
}

function saveHouseholdIntoStore(hhObj) {
    const list = getPeHouseholds();
    const idx = list.findIndex(x => x.id === hhObj.id);
    // Compute completion status based on members
    if (["Non-residential", "Vacant", "Locked", "Demolished"].includes(hhObj.presentUse)) {
        if (hhObj.status !== "Synced") hhObj.status = "Pending";
    } else if (hhObj.members && hhObj.members.length > 0) {
        const allComplete = hhObj.members.every(m => m.status === "COMPLETE");
        if (hhObj.status !== "Synced") {
            hhObj.status = allComplete ? "Pending" : "Incomplete";
        }
    }
    if (idx !== -1) list[idx] = hhObj;
    else list.unshift(hhObj);
    savePeHouseholds(list);
    setPeDraft(hhObj);
    return hhObj;
}

// PE Navigation Drawer (matches Manual p.135)
function renderPeDrawer() {
    applyPeTheme();
    const user = getPeUser();
    const seCount = Object.keys(PE_CODES.sampleSEIDs).length;
    const html = `
        <div id="drawer-overlay" class="drawer-overlay" onclick="togglePeDrawer()"></div>
        <div id="nav-drawer">
            <div class="pe-drawer-header">
                <div style="display:flex;align-items:center;gap:12px;">
                    <div style="width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:20px;">
                        <i class="fas fa-user"></i>
                    </div>
                    <div>
                        <div style="font-weight:700;font-size:14px;">${user.id === 's001' ? 'sp_081903_sup01' : 'em_081903_' + user.id}</div>
                        <div style="font-size:11px;opacity:0.9;">MCORP/TEHSIL_${user.role.toUpperCase()}</div>
                        <div style="font-size:11px;opacity:0.85;margin-top:2px;">SE ID Downloaded: ${seCount}</div>
                    </div>
                </div>
            </div>
            <div style="flex:1;overflow-y:auto;">
                <a class="pe-drawer-item" onclick="peDrawerAbout()"><i class="fas fa-info-circle"></i><span>${tr('About PE App', 'पीई ऐप के बारे में')}</span></a>
                <a class="pe-drawer-item" href="password.html"><i class="fas fa-key"></i><span>${tr('Change Password', 'पासवर्ड बदलें')}</span></a>
                <a class="pe-drawer-item" onclick="window.open('hlb_map.webp','_blank')"><i class="fas fa-map"></i><span>${tr('Download / View EB Map', 'ईबी (EB) नक्शा देखें')}</span></a>
                <a class="pe-drawer-item" onclick="peDeviceCheck()"><i class="fas fa-mobile-alt"></i><span>${tr('Device Compatibility Check', 'डिवाइस जाँच (Android 13+ / 8GB)')}</span></a>
                <a class="pe-drawer-item" onclick="peKeyboardHelp()"><i class="fas fa-keyboard"></i><span>${tr('How to change keyboard language', 'कीबोर्ड भाषा कैसे बदलें')}</span></a>
                <a class="pe-drawer-item" onclick="togglePeLang()"><i class="fas fa-language"></i><span>${tr('Switch Language: हिन्दी', 'Switch Language: English')}</span></a>
                <a class="pe-drawer-item" href="login.html"><i class="fas fa-exchange-alt"></i><span>${tr('Switch to Phase-1 (HLO App)', 'फेज-1 (HLO ऐप) पर जाएं')}</span></a>
                <a class="pe-drawer-item" onclick="peLogout()"><i class="fas fa-sign-out-alt"></i><span>${tr('Logout', 'लॉग-आउट')}</span></a>
            </div>
            <div style="padding:12px 16px;font-size:11px;color:#64748B;border-top:1px solid #E2E8F0;text-align:center;">
                PE App Version : 2.0.27 (Training Simulator)<br>Bhinai / Ajmer Census Cell
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', html);
}

function togglePeDrawer() {
    const d = document.getElementById('nav-drawer');
    const o = document.getElementById('drawer-overlay');
    if (d.classList.contains('open')) { d.classList.remove('open'); o.style.display = 'none'; }
    else { d.classList.add('open'); o.style.display = 'block'; }
}

function peDrawerAbout() {
    alert(tr(
        "Census of India 2027 - Phase 2 Population Enumeration (PE) Training Simulator.\nUpdated with all 40 PE Questions, SE-ID, Houseless, Revisional Round & 20% Supervisor Check.\nBuilt by Jitendra Kumar Choudhary for Enumerator/Supervisor Training.",
        "भारत की जनगणना 2027 — फेज-2 जनसंख्या प्रगणना (PE) ट्रेनिंग सिमुलेटर।\nआधिकारिक PE मैनुअल के सभी 40 प्रश्नों, SE ID, बेघर, पुनरीक्षण चक्र व 20% सुपरवाइजर मॉड्यूल सहित।\nतहसील भिनाय प्रशिक्षण हेतु विकसित।"
    ));
}

function peDeviceCheck() {
    alert(tr(
        "PE App Minimum Specifications (Annexure-III):\n• Android Version: 13.0 and above\n• iOS Version: 15.0 and above\n• RAM Capacity: 8 GB and above\n\nBrowser Training Mode: ACTIVE & READY.",
        "PE मोबाइल ऐप आवश्यकताएँ (Annexure-III):\n• Android: 13.0 या अधिक\n• iOS: 15.0 या अधिक\n• RAM: 8 GB या अधिक\n\nप्रशिक्षण ब्राउज़र जाँच: पूर्णतः तैयार।"
    ));
}

function peKeyboardHelp() {
    alert(tr(
        "Keyboard Language Tip:\nUse Gboard / System Keyboard Globe icon to type Regional Names in English or Hindi. Remember: Language of PE App once selected during first registration cannot be changed later!",
        "कीबोर्ड भाषा निर्देश:\nनाम लिखने के लिए कीबोर्ड पर Globe आइकन से हिन्दी/अंग्रेजी चुनें। ध्यान दें: PE ऐप पंजीकरण के समय एक बार चुनी गई भाषा बाद में बदली नहीं जा सकती।"
    ));
}

function peLogout() {
    localStorage.removeItem('pe_notice_ack');
    window.location.href = 'index.html';
}
