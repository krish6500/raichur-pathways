const sources = {
  iti: ['Raichur district · Government ITI trade directory', 'https://raichur.nic.in/en/government-industrial-training-institute-iti/'],
  itiContact: ['Raichur district · Government ITI contacts', 'https://raichur.nic.in/en/department/iti-contact-en/'],
  gttc: ['Raichur district · GTTC course directory', 'https://raichur.nic.in/en/government-tool-room-and-training-centre-gttc-lingasugur/'],
  gttcContact: ['Raichur district · GTTC contact', 'https://raichur.nic.in/en/public-utility/government-tool-room-and-training-centre-gttc-lingasugur/'],
  dic: ['Raichur district · Industries and Commerce', 'https://raichur.nic.in/en/industries-and-commerce/'],
  pmegp: ['KVIC · PMEGP portal', 'https://kviconline.gov.in/'],
  exchange: ['Raichur district · District Employment Exchange', 'https://raichur.nic.in/en/district-employment-exchange-office/'],
  census: ['Census of India · Raichur District Census Handbook (2011)', 'https://www.censusindia.gov.in/nada/index.php/catalog/629'],
  problem: ['Challenge problem statement · GOYN Raichur Youth Study summary', 'https://drive.google.com/file/d/1EknS9FKePLjvZImwQyFvWWgIC9kqwzz0/view']
};

const places = {
  Raichur: 'ರಾಯಚೂರು', Manvi: 'ಮಾನ್ವಿ', Mudgal: 'ಮುದಗಲ್', Lingasugur: 'ಲಿಂಗಸುಗೂರು',
  Devadurga: 'ದೇವದುರ್ಗ', Maski: 'ಮಸ್ಕಿ', Sindhanur: 'ಸಿಂಧನೂರು', Sirwar: 'ಸಿರವಾರ',
  Other: 'ಇತರೆ'
};

const themes = {
  digital: ['Computers & office work', 'ಕಂಪ್ಯೂಟರ್ ಮತ್ತು ಕಚೇರಿ ಕೆಲಸ', 'computer computers keyboard typing spreadsheet excel office data entry coding programming software copA digital ಕಂಪ್ಯೂಟರ್ ಗಣಕಯಂತ್ರ ಟೈಪಿಂಗ್ ಎಕ್ಸೆಲ್ ಕಚೇರಿ ಡೇಟಾ ಕೋಡಿಂಗ್'],
  electrical: ['Electricity & wiring', 'ವಿದ್ಯುತ್ ಮತ್ತು ವೈರಿಂಗ್', 'electricity electrician electrical wiring lights circuits wire motor rewiring power solar ವಿದ್ಯುತ್ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ ವೈರಿಂಗ್ ತಂತಿ ದೀಪ ಸರ್ಕ್ಯೂಟ್ ಸೋಲಾರ್ ಕರೆಂಟ್'],
  electronics: ['Electronics repair', 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ದುರಸ್ತಿ', 'electronics electronic solder radio circuits PCB board repair ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಸೋಲ್ಡರಿಂಗ್ ರೇಡಿಯೋ ಸರ್ಕ್ಯೂಟ್ ಬೋರ್ಡ್ ದುರಸ್ತಿ'],
  fabrication: ['Metal work & fabrication', 'ಲೋಹದ ಕೆಲಸ', 'metal welding welder fabrication fitter fitting machining machinist workshop lathe CNC grinding milling tool die turner turning mechanical tools sheet ಲೋಹ ವೆಲ್ಡಿಂಗ್ ವೆಲ್ಡರ್ ಫಿಟ್ಟರ್ ಯಂತ್ರ ಸಿಎನ್‌ಸಿ ಟರ್ನರ್ ಗ್ರೈಂಡಿಂಗ್'],
  vehicle: ['Vehicle repair', 'ವಾಹನ ದುರಸ್ತಿ', 'bike bikes motorcycle scooter garage car vehicle engine servicing motor auto ಬೈಕ್ ವಾಹನ ಗ್ಯಾರೇಜ್ ಎಂಜಿನ್'],
  cooling: ['Refrigeration & cooling', 'ಶೀತಲೀಕರಣ', 'AC air conditioning refrigerator refrigeration fridge cooler compressor cooling ಶೀತಲೀಕರಣ ಫ್ರಿಜ್ ಹವಾನಿಯಂತ್ರಣ'],
  enterprise: ['Small business', 'ಸಣ್ಣ ಉದ್ಯಮ', 'business self employment selfemployment entrepreneurship shop tailoring dairy goat poultry food processing food rice mill startup enterprise own business ಅಂಗಡಿ ಉದ್ಯಮ ಸ್ವಯಂ ಉದ್ಯೋಗ ಹೊಲಿಗೆ ಹೈನುಗಾರಿಕೆ ಕೋಳಿ ಮೇಕೆ ಆಹಾರ ವ್ಯಾಪಾರ'],
  work: ['Job search', 'ಉದ್ಯೋಗ ಹುಡುಕಾಟ', 'job jobs vacancy vacancies placement recruitment career counselling registration employment apprentice apprenticeship work ಉದ್ಯೋಗ ಕೆಲಸ ನೇಮಕಾತಿ ಅಪ್ರೆಂಟಿಸ್ ನೋಂದಣಿ ಮಾರ್ಗದರ್ಶನ']
};

const trades = {
  electrician: ['Electrician', 'ಎಲೆಕ್ಟ್ರಿಷಿಯನ್', 'electrical', 'wire house wiring power circuits electricity installation'],
  electronic: ['Electronic Mechanic', 'ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಮೆಕ್ಯಾನಿಕ್', 'electronics', 'solder electronics radio pcb troubleshooting'],
  fitter: ['Fitter', 'ಫಿಟ್ಟರ್', 'fabrication', 'fitting assembly measurements metal gauges workshop'],
  turner: ['Turner', 'ಟರ್ನರ್', 'fabrication', 'lathe turning cylindrical machining workpieces'],
  machinist: ['Machinist', 'ಮೆಷಿನಿಸ್ಟ್', 'fabrication', 'machining conventional milling grinding milling'],
  motor: ['Mechanic Motor Vehicle', 'ಮೋಟಾರು ವಾಹನ ಮೆಕ್ಯಾನಿಕ್', 'vehicle', 'bike scooters engine service cars garage'],
  cooling: ['Mechanic Refrigeration and Air Conditioning', 'ಶೀತಲೀಕರಣ ಮತ್ತು ಹವಾನಿಯಂತ್ರಣ ಮೆಕ್ಯಾನಿಕ್', 'cooling', 'AC refrigerator fridge cooling refrigeration compressor'],
  welder: ['Welder', 'ವೆಲ್ಡರ್', 'fabrication', 'welding fabrication join sheet metal welding'],
  copa: ['Computer Operator and Programming Assistant', 'ಕಂಪ್ಯೂಟರ್ ಆಪರೇಟರ್ ಮತ್ತು ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಸಹಾಯಕ', 'digital', 'typing spreadsheet office data entry computer programming']
};

const centres = {
  Raichur: ['electrician','electronic','fitter','turner','machinist','motor','cooling','welder','copa'],
  Manvi: ['electrician','fitter'],
  Mudgal: ['electrician','fitter'],
  Lingasugur: ['electrician','fitter','electronic','welder'],
  Devadurga: ['electrician','electronic','fitter','turner','motor','cooling'],
  Maski: ['electrician','fitter']
};

const catalog = Object.entries(centres).flatMap(([place, ids]) => ids.map(id => {
  const [en, kn, theme, keywords] = trades[id];
  return {id: place.toLowerCase() + '-' + id, en, kn, theme, keywords, place, type:'training',
    provider: ['Government ITI', 'ಸರ್ಕಾರಿ ಐಟಿಐ'], listed:['iti','itiContact'], steps:'training'};
}));

for (const [id, en, kn, keywords] of [
  ['cnc', 'CNC Operator Turning', 'ಸಿಎನ್‌ಸಿ ಆಪರೇಟರ್ ಟರ್ನಿಂಗ್', 'CNC operator turning lathe programming manufacturing machine'],
  ['tool-die', 'Diploma in Tool and Die Making', 'ಟೂಲ್ ಮತ್ತು ಡೈ ಮೇಕಿಂಗ್ ಡಿಪ್ಲೊಮಾ', 'tool die precision mould diploma machining manufacturing']
]) catalog.push({id:'gttc-'+id,en,kn,theme:'fabrication',keywords,place:'Lingasugur',type:'training',
  provider:['Government Tool Room and Training Centre','ಸರ್ಕಾರಿ ಟೂಲ್ ರೂಮ್ ಮತ್ತು ತರಬೇತಿ ಕೇಂದ್ರ'],listed:['gttc','gttcContact'],steps:'training'});

catalog.push(
  {id:'dic-pmegp',en:'Small-business guidance · PMEGP',kn:'ಸಣ್ಣ ಉದ್ಯಮ ಮಾರ್ಗದರ್ಶನ · ಪಿಎಂಇಜಿಪಿ',theme:'enterprise',
    keywords:'tailoring dairy shop food service new business business plan enterprise funding loan self employment',
    place:null,type:'enterprise',provider:['District Industries and Commerce / KVIC','ಜಿಲ್ಲಾ ಕೈಗಾರಿಕೆ ಮತ್ತು ವಾಣಿಜ್ಯ ಇಲಾಖೆ / ಕೆವಿಐಸಿ'],listed:['dic','pmegp'],steps:'enterprise'},
  {id:'employment-exchange',en:'Job-seeker support',kn:'ಉದ್ಯೋಗ ಹುಡುಕುವವರಿಗೆ ನೆರವು',theme:'work',
    keywords:'apply jobs vacancy apprenticeship employment counselling registration employment exchange',
    place:null,type:'work',provider:['District Employment Exchange','ಜಿಲ್ಲಾ ಉದ್ಯೋಗ ವಿನಿಮಯ ಕಚೇರಿ'],listed:['exchange'],steps:'work'}
);

// Each row is a fictional cohort weight for one example query, not an individual record.
const cohorts = [
  ['Manvi','digital','typing and excel office work','training','travel',14],
  ['Manvi','electrical','house wiring electrician','training','fees',12],
  ['Manvi','enterprise','small tailoring business','enterprise','funding',9],
  ['Manvi','fabrication','welding sheet metal','training','travel',7],
  ['Raichur','digital','computer office typing','training','device',16],
  ['Raichur','vehicle','bike engine repair','training','fees',11],
  ['Raichur','work','find a job','work','info',8],
  ['Maski','digital','ಕಂಪ್ಯೂಟರ್ ಟೈಪಿಂಗ್','training','travel',13],
  ['Maski','electrical','ವಿದ್ಯುತ್ ವೈರಿಂಗ್','training','fees',11],
  ['Maski','electronics','fix radio electronics pcb','training','travel',6],
  ['Lingasugur','fabrication','CNC operator turning','training','info',15],
  ['Lingasugur','digital','data entry spreadsheet','training','travel',10],
  ['Lingasugur','electronics','repair radio electronics','training','info',8],
  ['Devadurga','vehicle','ಮೋಟಾರು ವಾಹನ ಮೆಕ್ಯಾನಿಕ್','training','fees',12],
  ['Devadurga','enterprise','small food processing business','enterprise','funding',9],
  ['Mudgal','vehicle','learn bike repair','training','travel',8],
  ['Mudgal','fabrication','fitter metal fitting','training','info',8],
  ['Sirwar','work','job registration','work','info',6],
  ['Sindhanur','digital','office computer work','training','travel',11],
  ['Sindhanur','enterprise','own business shop','enterprise','funding',8],
  ['Sindhanur','work','find work or job','work','info',4]
];

module.exports = {sources, places, themes, catalog, cohorts};
