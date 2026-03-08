export interface Player {
  name: string; jersey: number; role: 'BAT'|'BOWL'|'AR'|'WK';
  bat: number; bowl: number; field: number; speed: number;
  style: 'RHB'|'LHB'; bowlType?: string; skin: string;
}
export interface Team {
  id: string; name: string; short: string; color: string; color2: string;
  logo: string; captain: number; players: Player[];
}

const MI: Team = {
  id:'mi', name:'Mumbai Indians', short:'MI', color:'#004BA0', color2:'#D4AF37',
  logo:'🏏', captain:0,
  players:[
    {name:'Rohit Sharma',jersey:45,role:'BAT',bat:93,bowl:25,field:75,speed:70,style:'RHB',skin:'#C68642'},
    {name:'Ishan Kishan',jersey:23,role:'WK',bat:82,bowl:10,field:80,speed:78,style:'LHB',skin:'#D2A679'},
    {name:'Suryakumar Yadav',jersey:63,role:'BAT',bat:91,bowl:15,field:85,speed:82,style:'RHB',skin:'#C68642'},
    {name:'Tilak Varma',jersey:9,role:'BAT',bat:80,bowl:30,field:78,speed:80,style:'LHB',skin:'#8D5524'},
    {name:'Hardik Pandya',jersey:33,role:'AR',bat:83,bowl:78,field:88,speed:85,style:'RHB',bowlType:'Fast',skin:'#C68642'},
    {name:'Tim David',jersey:8,role:'BAT',bat:85,bowl:10,field:70,speed:72,style:'RHB',skin:'#F0C8A0'},
    {name:'Naman Dhir',jersey:77,role:'AR',bat:72,bowl:65,field:75,speed:78,style:'RHB',bowlType:'Medium',skin:'#D2A679'},
    {name:'Jasprit Bumrah',jersey:93,role:'BOWL',bat:15,bowl:96,field:70,speed:75,style:'RHB',bowlType:'Fast',skin:'#8D5524'},
    {name:'Trent Boult',jersey:18,role:'BOWL',bat:20,bowl:88,field:65,speed:68,style:'RHB',bowlType:'Fast',skin:'#F0C8A0'},
    {name:'Deepak Chahar',jersey:90,role:'BOWL',bat:35,bowl:82,field:70,speed:72,style:'RHB',bowlType:'Medium',skin:'#C68642'},
    {name:'Piyush Chawla',jersey:7,role:'BOWL',bat:30,bowl:79,field:60,speed:55,style:'RHB',bowlType:'Spin',skin:'#D2A679'},
  ]
};

const CSK: Team = {
  id:'csk', name:'Chennai Super Kings', short:'CSK', color:'#FCCA06', color2:'#0081E9',
  logo:'🦁', captain:0,
  players:[
    {name:'Ruturaj Gaikwad',jersey:31,role:'BAT',bat:87,bowl:10,field:80,speed:78,style:'RHB',skin:'#C68642'},
    {name:'Devon Conway',jersey:88,role:'BAT',bat:85,bowl:5,field:82,speed:76,style:'LHB',skin:'#F0C8A0'},
    {name:'Shivam Dube',jersey:25,role:'AR',bat:80,bowl:60,field:68,speed:65,style:'LHB',bowlType:'Medium',skin:'#8D5524'},
    {name:'Ravindra Jadeja',jersey:8,role:'AR',bat:78,bowl:85,field:95,speed:80,style:'LHB',bowlType:'Spin',skin:'#C68642'},
    {name:'MS Dhoni',jersey:7,role:'WK',bat:82,bowl:5,field:85,speed:65,style:'RHB',skin:'#C68642'},
    {name:'Moeen Ali',jersey:18,role:'AR',bat:76,bowl:72,field:75,speed:68,style:'LHB',bowlType:'Spin',skin:'#A67B5B'},
    {name:'Rachin Ravindra',jersey:22,role:'AR',bat:78,bowl:65,field:78,speed:76,style:'LHB',bowlType:'Spin',skin:'#D2A679'},
    {name:'Deepak Chahar',jersey:90,role:'BOWL',bat:35,bowl:83,field:70,speed:72,style:'RHB',bowlType:'Medium',skin:'#C68642'},
    {name:'Matheesha Pathirana',jersey:34,role:'BOWL',bat:10,bowl:86,field:65,speed:70,style:'RHB',bowlType:'Fast',skin:'#8D5524'},
    {name:'Tushar Deshpande',jersey:12,role:'BOWL',bat:15,bowl:78,field:68,speed:72,style:'RHB',bowlType:'Fast',skin:'#C68642'},
    {name:'Maheesh Theekshana',jersey:30,role:'BOWL',bat:10,bowl:81,field:70,speed:65,style:'RHB',bowlType:'Spin',skin:'#8D5524'},
  ]
};

const RCB: Team = {
  id:'rcb', name:'Royal Challengers Bengaluru', short:'RCB', color:'#EC1C24', color2:'#2B2A29',
  logo:'👑', captain:0,
  players:[
    {name:'Virat Kohli',jersey:18,role:'BAT',bat:96,bowl:15,field:90,speed:85,style:'RHB',skin:'#C68642'},
    {name:'Faf du Plessis',jersey:13,role:'BAT',bat:86,bowl:5,field:85,speed:75,style:'RHB',skin:'#F0C8A0'},
    {name:'Rajat Patidar',jersey:44,role:'BAT',bat:80,bowl:10,field:78,speed:76,style:'RHB',skin:'#C68642'},
    {name:'Glenn Maxwell',jersey:32,role:'AR',bat:87,bowl:70,field:88,speed:80,style:'RHB',bowlType:'Spin',skin:'#F0C8A0'},
    {name:'Dinesh Karthik',jersey:21,role:'WK',bat:78,bowl:5,field:80,speed:68,style:'RHB',skin:'#8D5524'},
    {name:'Cameron Green',jersey:6,role:'AR',bat:79,bowl:75,field:82,speed:78,style:'RHB',bowlType:'Fast',skin:'#F0C8A0'},
    {name:'Shahbaz Ahmed',jersey:17,role:'AR',bat:72,bowl:68,field:75,speed:74,style:'LHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Mohammed Siraj',jersey:73,role:'BOWL',bat:15,bowl:87,field:72,speed:78,style:'RHB',bowlType:'Fast',skin:'#8D5524'},
    {name:'Josh Hazlewood',jersey:38,role:'BOWL',bat:20,bowl:88,field:70,speed:72,style:'RHB',bowlType:'Fast',skin:'#F0C8A0'},
    {name:'Wanindu Hasaranga',jersey:40,role:'BOWL',bat:40,bowl:84,field:78,speed:70,style:'RHB',bowlType:'Spin',skin:'#8D5524'},
    {name:'Yash Dayal',jersey:46,role:'BOWL',bat:15,bowl:77,field:65,speed:72,style:'LHB',bowlType:'Fast',skin:'#C68642'},
  ]
};

const KKR: Team = {
  id:'kkr', name:'Kolkata Knight Riders', short:'KKR', color:'#3A225D', color2:'#F5C518',
  logo:'⚔️', captain:0,
  players:[
    {name:'Venkatesh Iyer',jersey:44,role:'AR',bat:82,bowl:65,field:78,speed:76,style:'LHB',bowlType:'Medium',skin:'#C68642'},
    {name:'Phil Salt',jersey:17,role:'WK',bat:86,bowl:5,field:80,speed:82,style:'RHB',skin:'#F0C8A0'},
    {name:'Shreyas Iyer',jersey:41,role:'BAT',bat:85,bowl:10,field:80,speed:74,style:'RHB',skin:'#C68642'},
    {name:'Nitish Rana',jersey:27,role:'BAT',bat:79,bowl:30,field:72,speed:68,style:'LHB',skin:'#D2A679'},
    {name:'Andre Russell',jersey:12,role:'AR',bat:90,bowl:80,field:82,speed:80,style:'RHB',bowlType:'Fast',skin:'#6B4423'},
    {name:'Sunil Narine',jersey:74,role:'AR',bat:75,bowl:88,field:75,speed:65,style:'LHB',bowlType:'Spin',skin:'#6B4423'},
    {name:'Rinku Singh',jersey:35,role:'BAT',bat:83,bowl:10,field:78,speed:78,style:'LHB',skin:'#C68642'},
    {name:'Mitchell Starc',jersey:56,role:'BOWL',bat:30,bowl:91,field:72,speed:75,style:'LHB',bowlType:'Fast',skin:'#F0C8A0'},
    {name:'Varun Chakaravarthy',jersey:29,role:'BOWL',bat:10,bowl:83,field:68,speed:62,style:'RHB',bowlType:'Spin',skin:'#8D5524'},
    {name:'Harshit Rana',jersey:69,role:'BOWL',bat:15,bowl:78,field:70,speed:76,style:'RHB',bowlType:'Fast',skin:'#C68642'},
    {name:'Ramandeep Singh',jersey:14,role:'AR',bat:72,bowl:55,field:82,speed:82,style:'RHB',bowlType:'Medium',skin:'#C68642'},
  ]
};

const DC: Team = {
  id:'dc', name:'Delhi Capitals', short:'DC', color:'#004C93', color2:'#EF1B23',
  logo:'🐅', captain:0,
  players:[
    {name:'David Warner',jersey:31,role:'BAT',bat:90,bowl:10,field:82,speed:78,style:'LHB',skin:'#F0C8A0'},
    {name:'Jake Fraser-McGurk',jersey:10,role:'BAT',bat:78,bowl:15,field:76,speed:82,style:'RHB',skin:'#F0C8A0'},
    {name:'Rishabh Pant',jersey:17,role:'WK',bat:87,bowl:5,field:78,speed:75,style:'LHB',skin:'#C68642'},
    {name:'Tristan Stubbs',jersey:33,role:'BAT',bat:76,bowl:10,field:80,speed:80,style:'RHB',skin:'#F0C8A0'},
    {name:'Axar Patel',jersey:20,role:'AR',bat:75,bowl:82,field:80,speed:72,style:'LHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Mitchell Marsh',jersey:8,role:'AR',bat:82,bowl:72,field:78,speed:72,style:'RHB',bowlType:'Medium',skin:'#F0C8A0'},
    {name:'Abishek Porel',jersey:68,role:'WK',bat:74,bowl:5,field:78,speed:76,style:'LHB',skin:'#C68642'},
    {name:'Anrich Nortje',jersey:24,role:'BOWL',bat:10,bowl:89,field:65,speed:78,style:'RHB',bowlType:'Fast',skin:'#F0C8A0'},
    {name:'Kuldeep Yadav',jersey:23,role:'BOWL',bat:20,bowl:86,field:70,speed:65,style:'LHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Khaleel Ahmed',jersey:13,role:'BOWL',bat:10,bowl:80,field:68,speed:75,style:'LHB',bowlType:'Fast',skin:'#C68642'},
    {name:'Ishant Sharma',jersey:29,role:'BOWL',bat:15,bowl:79,field:62,speed:68,style:'RHB',bowlType:'Fast',skin:'#C68642'},
  ]
};

const RR: Team = {
  id:'rr', name:'Rajasthan Royals', short:'RR', color:'#EA1A85', color2:'#254AA5',
  logo:'👸', captain:0,
  players:[
    {name:'Yashasvi Jaiswal',jersey:1,role:'BAT',bat:88,bowl:20,field:82,speed:85,style:'LHB',skin:'#C68642'},
    {name:'Jos Buttler',jersey:63,role:'WK',bat:90,bowl:5,field:82,speed:80,style:'RHB',skin:'#F0C8A0'},
    {name:'Sanju Samson',jersey:8,role:'WK',bat:84,bowl:5,field:80,speed:76,style:'RHB',skin:'#8D5524'},
    {name:'Shimron Hetmyer',jersey:26,role:'BAT',bat:82,bowl:5,field:68,speed:65,style:'LHB',skin:'#6B4423'},
    {name:'Dhruv Jurel',jersey:22,role:'WK',bat:75,bowl:5,field:80,speed:78,style:'RHB',skin:'#C68642'},
    {name:'Riyan Parag',jersey:7,role:'AR',bat:78,bowl:45,field:82,speed:80,style:'RHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Ravichandran Ashwin',jersey:99,role:'BOWL',bat:55,bowl:89,field:70,speed:58,style:'RHB',bowlType:'Spin',skin:'#8D5524'},
    {name:'Trent Boult',jersey:18,role:'BOWL',bat:20,bowl:88,field:65,speed:68,style:'LHB',bowlType:'Fast',skin:'#F0C8A0'},
    {name:'Yuzvendra Chahal',jersey:3,role:'BOWL',bat:10,bowl:85,field:60,speed:55,style:'RHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Sandeep Sharma',jersey:19,role:'BOWL',bat:15,bowl:78,field:65,speed:68,style:'RHB',bowlType:'Medium',skin:'#C68642'},
    {name:'Nandre Burger',jersey:71,role:'BOWL',bat:10,bowl:77,field:68,speed:75,style:'RHB',bowlType:'Fast',skin:'#F0C8A0'},
  ]
};

const SRH: Team = {
  id:'srh', name:'Sunrisers Hyderabad', short:'SRH', color:'#FF822A', color2:'#000000',
  logo:'☀️', captain:0,
  players:[
    {name:'Travis Head',jersey:62,role:'BAT',bat:88,bowl:15,field:80,speed:78,style:'LHB',skin:'#F0C8A0'},
    {name:'Abhishek Sharma',jersey:4,role:'AR',bat:80,bowl:55,field:75,speed:78,style:'LHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Heinrich Klaasen',jersey:69,role:'WK',bat:87,bowl:5,field:78,speed:72,style:'RHB',skin:'#F0C8A0'},
    {name:'Aiden Markram',jersey:15,role:'BAT',bat:82,bowl:40,field:82,speed:76,style:'RHB',bowlType:'Spin',skin:'#F0C8A0'},
    {name:'Abdul Samad',jersey:55,role:'BAT',bat:76,bowl:20,field:72,speed:74,style:'RHB',skin:'#C68642'},
    {name:'Nitish Kumar Reddy',jersey:28,role:'AR',bat:76,bowl:70,field:78,speed:78,style:'RHB',bowlType:'Medium',skin:'#C68642'},
    {name:'Pat Cummins',jersey:30,role:'BOWL',bat:40,bowl:90,field:78,speed:78,style:'RHB',bowlType:'Fast',skin:'#F0C8A0'},
    {name:'Bhuvneshwar Kumar',jersey:15,role:'BOWL',bat:30,bowl:85,field:72,speed:70,style:'RHB',bowlType:'Medium',skin:'#C68642'},
    {name:'T Natarajan',jersey:77,role:'BOWL',bat:10,bowl:80,field:65,speed:70,style:'LHB',bowlType:'Fast',skin:'#8D5524'},
    {name:'Jaydev Unadkat',jersey:3,role:'BOWL',bat:20,bowl:78,field:65,speed:68,style:'LHB',bowlType:'Fast',skin:'#C68642'},
    {name:'Mayank Markande',jersey:52,role:'BOWL',bat:10,bowl:76,field:65,speed:62,style:'RHB',bowlType:'Spin',skin:'#C68642'},
  ]
};

const PBKS: Team = {
  id:'pbks', name:'Punjab Kings', short:'PBKS', color:'#DD1F2D', color2:'#A7A9AC',
  logo:'🦁', captain:0,
  players:[
    {name:'Shikhar Dhawan',jersey:42,role:'BAT',bat:85,bowl:5,field:72,speed:68,style:'LHB',skin:'#C68642'},
    {name:'Jonny Bairstow',jersey:51,role:'WK',bat:86,bowl:5,field:78,speed:75,style:'RHB',skin:'#F0C8A0'},
    {name:'Prabhsimran Singh',jersey:24,role:'WK',bat:76,bowl:5,field:76,speed:78,style:'RHB',skin:'#C68642'},
    {name:'Liam Livingstone',jersey:23,role:'AR',bat:84,bowl:65,field:80,speed:76,style:'RHB',bowlType:'Spin',skin:'#F0C8A0'},
    {name:'Sam Curran',jersey:58,role:'AR',bat:75,bowl:80,field:82,speed:78,style:'LHB',bowlType:'Medium',skin:'#F0C8A0'},
    {name:'Jitesh Sharma',jersey:47,role:'WK',bat:76,bowl:5,field:78,speed:78,style:'RHB',skin:'#C68642'},
    {name:'Ashutosh Sharma',jersey:33,role:'BAT',bat:74,bowl:15,field:76,speed:80,style:'RHB',skin:'#C68642'},
    {name:'Kagiso Rabada',jersey:25,role:'BOWL',bat:15,bowl:90,field:72,speed:78,style:'RHB',bowlType:'Fast',skin:'#6B4423'},
    {name:'Arshdeep Singh',jersey:2,role:'BOWL',bat:10,bowl:84,field:68,speed:75,style:'LHB',bowlType:'Fast',skin:'#C68642'},
    {name:'Rahul Chahar',jersey:19,role:'BOWL',bat:10,bowl:80,field:68,speed:65,style:'RHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Harshal Patel',jersey:37,role:'BOWL',bat:30,bowl:83,field:72,speed:70,style:'RHB',bowlType:'Medium',skin:'#C68642'},
  ]
};

const GT: Team = {
  id:'gt', name:'Gujarat Titans', short:'GT', color:'#1C1C2B', color2:'#A0E4F1',
  logo:'🛡️', captain:0,
  players:[
    {name:'Shubman Gill',jersey:77,role:'BAT',bat:89,bowl:15,field:85,speed:82,style:'RHB',skin:'#C68642'},
    {name:'Wriddhiman Saha',jersey:9,role:'WK',bat:76,bowl:5,field:82,speed:65,style:'RHB',skin:'#C68642'},
    {name:'Sai Sudharsan',jersey:46,role:'BAT',bat:80,bowl:10,field:78,speed:78,style:'LHB',skin:'#8D5524'},
    {name:'David Miller',jersey:12,role:'BAT',bat:85,bowl:5,field:80,speed:76,style:'LHB',skin:'#F0C8A0'},
    {name:'Rahul Tewatia',jersey:27,role:'AR',bat:78,bowl:65,field:75,speed:70,style:'RHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Vijay Shankar',jersey:47,role:'AR',bat:74,bowl:68,field:78,speed:75,style:'RHB',bowlType:'Medium',skin:'#8D5524'},
    {name:'Rashid Khan',jersey:49,role:'BOWL',bat:55,bowl:92,field:82,speed:72,style:'RHB',bowlType:'Spin',skin:'#A67B5B'},
    {name:'Mohammed Shami',jersey:11,role:'BOWL',bat:15,bowl:89,field:68,speed:72,style:'RHB',bowlType:'Fast',skin:'#C68642'},
    {name:'Alzarri Joseph',jersey:41,role:'BOWL',bat:20,bowl:84,field:70,speed:80,style:'RHB',bowlType:'Fast',skin:'#6B4423'},
    {name:'Noor Ahmad',jersey:16,role:'BOWL',bat:10,bowl:78,field:72,speed:68,style:'LHB',bowlType:'Spin',skin:'#A67B5B'},
    {name:'Umesh Yadav',jersey:13,role:'BOWL',bat:20,bowl:80,field:65,speed:72,style:'RHB',bowlType:'Fast',skin:'#C68642'},
  ]
};

const LSG: Team = {
  id:'lsg', name:'Lucknow Super Giants', short:'LSG', color:'#A72056', color2:'#FFCC00',
  logo:'🐘', captain:0,
  players:[
    {name:'KL Rahul',jersey:1,role:'WK',bat:89,bowl:5,field:85,speed:80,style:'RHB',skin:'#8D5524'},
    {name:'Quinton de Kock',jersey:12,role:'WK',bat:87,bowl:5,field:78,speed:75,style:'LHB',skin:'#F0C8A0'},
    {name:'Devdutt Padikkal',jersey:40,role:'BAT',bat:80,bowl:10,field:78,speed:78,style:'LHB',skin:'#C68642'},
    {name:'Ayush Badoni',jersey:55,role:'BAT',bat:77,bowl:20,field:76,speed:78,style:'RHB',skin:'#C68642'},
    {name:'Marcus Stoinis',jersey:11,role:'AR',bat:83,bowl:72,field:82,speed:80,style:'RHB',bowlType:'Medium',skin:'#F0C8A0'},
    {name:'Krunal Pandya',jersey:44,role:'AR',bat:72,bowl:76,field:78,speed:70,style:'LHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Nicholas Pooran',jersey:8,role:'WK',bat:84,bowl:5,field:76,speed:75,style:'LHB',skin:'#6B4423'},
    {name:'Mark Wood',jersey:33,role:'BOWL',bat:15,bowl:88,field:70,speed:82,style:'RHB',bowlType:'Fast',skin:'#F0C8A0'},
    {name:'Ravi Bishnoi',jersey:17,role:'BOWL',bat:10,bowl:82,field:78,speed:72,style:'RHB',bowlType:'Spin',skin:'#C68642'},
    {name:'Avesh Khan',jersey:76,role:'BOWL',bat:10,bowl:80,field:68,speed:76,style:'RHB',bowlType:'Fast',skin:'#C68642'},
    {name:'Yash Thakur',jersey:57,role:'BOWL',bat:15,bowl:77,field:70,speed:75,style:'RHB',bowlType:'Fast',skin:'#C68642'},
  ]
};

export const ALL_TEAMS: Team[] = [MI, CSK, RCB, KKR, DC, RR, SRH, PBKS, GT, LSG];
