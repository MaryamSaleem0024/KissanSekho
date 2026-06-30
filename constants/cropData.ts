export type CropStage = {
  id: string;
  en: string;
  ur: string;
  duration: string;
};

export const CROPS = [
  { id: 'wheat', icon: 'barley', en: 'Wheat', ur: 'Gandum' },
  { id: 'rice', icon: 'rice', en: 'Basmati Rice', ur: 'Basmati Chawal' },
  { id: 'cotton', icon: 'flower', en: 'Cotton', ur: 'Kapas' },
  { id: 'sugarcane', icon: 'grass', en: 'Sugarcane', ur: 'Ganna' },
  { id: 'mango', icon: 'fruit-watermelon', en: 'Mango', ur: 'Aam' },
] as const;

export const CROP_STAGES: Record<string, CropStage[]> = {
  wheat: [
    { id: 'sowing', en: 'Sowing & Land Preparation', ur: 'Boonai aur zameen ki tayari', duration: 'Nov–Dec' },
    { id: 'irrigation', en: 'Irrigation at Crown Root Initiation', ur: 'Panni dena Crown Root Initiation par', duration: 'Dec–Jan' },
    { id: 'rust', en: 'Rust & Yellowing Management', ur: 'Zang aur pilai ka ilaaj', duration: 'Jan–Feb' },
    { id: 'smut', en: 'Smut & Disease Control', ur: 'Smut aur beemarian ka control', duration: 'Feb–Mar' },
    { id: 'harvest', en: 'Harvesting & Storage', ur: 'Fasl ki katai aur zakheera', duration: 'Apr–May' },
  ],
  rice: [
    { id: 'nursery', en: 'Nursery Preparation', ur: 'Nursery ki tayari', duration: 'May–Jun' },
    { id: 'transplanting', en: 'Transplanting', ur: 'Pann lagana', duration: 'Jun–Jul' },
    { id: 'paddy-water', en: 'Paddy Water Management', ur: 'Paddy ka panni dena', duration: 'Jul–Aug' },
    { id: 'blast', en: 'Blast Disease Control', ur: 'Blast bimari ka ilaaj', duration: 'Aug–Sep' },
    { id: 'sheath-blight', en: 'Sheath Blight Management', ur: 'Sheath Blight ka ilaaj', duration: 'Sep–Oct' },
  ],
  cotton: [
    { id: 'sowing', en: 'Sowing & Varieties', ur: 'Boonai aur qisamein', duration: 'Apr–May' },
    { id: 'whitefly', en: 'Whitefly & Pink Bollworm Control', ur: 'Whitefly aur Pink Bollworm ka ilaaj', duration: 'Jun–Jul' },
    { id: 'leaf-curl', en: 'Leaf Curl Virus Management', ur: 'Leaf Curl Virus ka ilaaj', duration: 'Jul–Aug' },
    { id: 'heat-stress', en: 'Heat Stress Management', ur: 'Garmi ka dabaao', duration: 'Aug–Sep' },
    { id: 'picking', en: 'Picking & Post-Harvest', ur: 'Tolai aur baad-e-fasl', duration: 'Oct–Dec' },
  ],
  sugarcane: [
    { id: 'planting', en: 'Planting & Varieties', ur: 'Paudh lagana aur qisamein', duration: 'Feb–Mar' },
    { id: 'ratoon', en: 'Ratoon Management', ur: 'Ratoon ka dekhbhal', duration: 'Apr–May' },
    { id: 'tillering', en: 'Water at Tillering Stage', ur: 'Tillering par panni', duration: 'Jun–Jul' },
    { id: 'borers', en: 'Borer Pest Control', ur: 'Borers ka ilaaj', duration: 'Jul–Aug' },
    { id: 'red-rot', en: 'Red Rot Management', ur: 'Red Rot ka ilaaj', duration: 'Sep–Oct' },
    { id: 'harvest', en: 'Harvesting', ur: 'Katai', duration: 'Nov–Feb' },
  ],
  mango: [
    { id: 'flowering', en: 'Flowering & Pollination', ur: 'Phool aur pollination', duration: 'Feb–Mar' },
    { id: 'hopper', en: 'Mango Hopper Control', ur: 'Mango Hopper ka ilaaj', duration: 'Mar–Apr' },
    { id: 'malformation', en: 'Mango Malformation', ur: 'Mango ki bikriti', duration: 'Apr–May' },
    { id: 'alternate-bearing', en: 'Alternate Bearing Management', ur: 'Ek saal fasl ek saal khali', duration: 'May–Jun' },
    { id: 'post-harvest', en: 'Post-Harvest Handling', ur: 'Katai ke baad dekhbhal', duration: 'Jun–Aug' },
  ],
};
