const songs = [
  {
    title: 'Kendrick Lamar - Not Like Us',
    cover: 'https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58',
    alt: 'Kendrick Lamar - Not Like Us Album Cover',
    mp3: 'NotLikeUs.mp3'
  },
  {
    title: 'CM PUNK - Cult of Personality',
    cover: 'COP.jpg',
    alt: 'CM PUNK Album Cover',
    mp3: 'COP.mp3'
  },
  {
    title: 'Eminem - Superman',
    cover: 'SupermanEminem.webp',
    alt: 'Eminem - Superman Album Cover',
    mp3: 'Superman.mp3'
  },
  {
    title: 'John Newman - Love Me Again',
    cover: 'NewmanLMA.jpg',
    alt: 'John Newman - Love Me Again Album Cover',
    mp3: 'Love Me Again.mp3'
  },
  {
    title: 'Arctic Monkeys - 505',
    cover: 'AM.avif',
    alt: 'Arctic Monkeys - 505 Album Cover',
    mp3: 'Arctic Monkeys505.mp3'
  },
  {
    title: 'AC/DC - Back in Black',
    cover: 'BIB.jpg',
    alt: 'AC/DC - Back in Black Album Cover',
    mp3: 'BackInBlack.mp3'
  },
  {
    title: 'Randy Orton - Voices',
    cover: 'Voices.jpg',
    alt: 'Randy Orton - Voices Album Cover',
    mp3: 'Randy Orton Voices.mp3'
  },
  {
    title: '2Pac - All Eyez on Me',
    cover: 'AEOM.jpg',
    alt: '2Pac - All Eyez on Me Album Cover',
    mp3: 'All Eyez on Me.mp3'
  },
  {
    title: 'Anonymuz - No Threat',
    cover: 'NoThreat.jpg',
    alt: 'Anonymuz - No Threat Album Cover',
    mp3: 'No Threat.mp3'
  },
  {
    title: 'Modern Talking - Atlantis is Calling',
    cover: 'SOS.jpg',
    alt: 'Modern Talking - Atlantis is Calling Album Cover',
    mp3: 'Atlantis Is Calling.mp3'
  },
  {
    title: 'Steve Lacy - Bad Habit',
    cover: 'BadH.jpg',
    alt: 'Steve Lacey - Bad Habit Album Cover',
    mp3: 'Bad Habit.mp3'
  },
  {
    title: 'Black Sabbath - Paranoid',
    cover: 'Paranoid.jpg',
    alt: 'Blac Sabbath - Paranoid Album Cover',
    mp3: 'BLACK SABBATHParanoid.mp3'
  },
  {
    title: 'Madonna - La Isla Bonita',
    cover: 'IslaBonita.jpg',
    alt: 'Madonna - La Isla Bonita Album Cover',
    mp3: 'La Isla Bonita.mp3'
  },
  {
    title: 'Che lingo - My Block',
    cover: 'MyBlock.jpg',
    alt: 'Che Lingo - My Block Album Cover',
    mp3: 'My Block.mp3'
  },
  {
    title: 'Tame Impala - Borderline',
    cover: 'Borderline.jpg',
    alt: 'Tame Impala - Borderline Album Cover',
    mp3: 'Tame ImpalaBorderline.mp3'
  },
  {
    title: 'Camila Cabello - Havana',
    cover: 'Havana.jpg',
    alt: 'Camila Cabello - Havana Album Cover',
    mp3: 'Camila Cabello Havana.mp3'
  },
  {
    title: 'Rob Stone - Chill Bill',
    cover: 'ChillBill.jpg',
    alt: 'Rob Stone - Chill Bill Album Cover',
    mp3: 'Chill Bill.mp3'
  },
  {
    title: 'Drake - Trophies',
    cover: 'Trophies.jpg',
    alt: 'Drake - Trophies Album Cover',
    mp3: 'Drake Trophies.mp3'
  },
  {
    title: 'Crystal Castles - Vanished',
    cover: 'Vanished.jpg',
    alt: 'Crystal Castles - Vanished Album Cover',
    mp3: 'Crystal Castles Vanished.mp3'
  },
  {
    title: 'Samurai - Black Dog',
    cover: 'BlackDog.jpg',
    alt: 'Samurai - Black Dog Album Cover',
    mp3: 'Black Dog.mp3'
  },
  {
    title: 'Aerosmith - Dream On',
    cover: 'DreamOn.jpg',
    alt: 'Aerosmith - Dream On Album Cover',
    mp3: 'Aerosmith Dream On.mp3'
  },
  {
    title: 'Edge - Metalingus',
    cover: 'Metalingus.jpg',
    alt: 'Edge - Metalingus Album COver',
    mp3: 'Metalingus.mp3'
  },
  {
    title: 'Sabrina Carpenter - Espresso',
    cover: 'Espresso.jpg',
    alt: 'Sabrina Carpenter - Espresso Album Cover',
    mp3: 'Sabrina Carpenter Espresso.mp3'
  },
  {
    title: 'The Weeknd - Starboy',
    cover: 'Starboy.jpg',
    alt: 'The Weeknd - Starboy Album Cover',
    mp3: 'The Weeknd Starboy.mp3'
  },
  {
    title: 'Juice Wrld - Let Me Know',
    cover: 'Juice.jpg',
    alt: 'Juice Wrld - Let Me Know Album Cover',
    mp3: 'Juice WRLD Let Me Know.mp3'
  },
  {
    title: 'Lil Nas X - Old Town Road',
    cover: 'LilNas.jpg',
    alt: 'Lil Nas X - Old Town Road Album Cover',
    mp3: 'Lil Nas X Old Town Road.mp3'
  },
  {
    title: 'CM PUNK - This Fire Burns',
    cover: 'TFB.jpg',
    alt: 'CM PUNK - This Fire Burns Album Cover',
    mp3: 'CM Punk  This Fire Burns.mp3'
  },
  {
    title: 'Samurai - Never Fade Away',
    cover: 'NFA.jpg',
    alt: 'Samurai - Never Fade Away Album Cover',
    mp3: 'Never Fade Away.mp3'
  },
  {
    title: 'Michael Jackson - Billie Jean',
    cover: 'billiejean.jpg',
    alt: 'Michael Jackson - Billie Jean Album Cover',
    mp3: 'Michael Jackson  Billie Jean.mp3'
  },
  {
    title: 'Metallica - Spit Out The Bone',
    cover: 'SOTB.jpg',
    alt: 'Metallica - Spit Out The Bone Album Cover',
    mp3: 'Metallica  Spit Out The Bone.mp3'
  },
  {
    title: 'Haddaway - What is Love',
    cover: 'WIL.jpg',
    alt: 'Haddaway - What is Love Album Cover',
    mp3: 'Haddaway What is Love.mp3'
  },
  {
    title: '2Pac - Ambitionz Az a Ridah',
    cover: 'Aidah.jpg',
    alt: '2Pac - Ambitionz Az a Ridah Album Cover',
    mp3: '2Pac Ambitionz Az a Ridah.mp3'
  },
  {
    title: 'Aqua - Barbie Girl',
    cover: 'Bgirl.jpg',
    alt: 'Aqua - Barbie Girl Album Cover',
    mp3: 'Aqua Barbie Girl.mp3'
  },
  {
    title: 'Michael Jackson - Beat It',
    cover: 'BeatIt.jpg',
    alt: 'Michael Jackson - Beat It Album Cover',
    mp3: 'Beat It Michael Jackson.mp3'
  },
  {
    title: 'System Of A Down - B.Y.O.B',
    cover: 'BYOB.jpg',
    alt: 'System Of A Down - B.Y.O.B Album COver',
    mp3: 'System Of A Down BYOB.mp3'
  },
  {
    title: 'Crystal Castles - Crimewave',
    cover: 'Vanished.jpg',
    alt: 'Crystal Castles - Crimewave Album Cover',
    mp3: 'Crystal Castles Crimewave.mp3'
  },
  {
    title: 'Samurai - The Ballad of Buck Ravers',
    cover: 'BBR.jpg',
    alt: 'Samurai - The Ballad of Buck Ravers Album Cover',
    mp3: 'The Ballad of Buck Ravers.mp3'
  },
  {
    title: 'Def Leppard - Pour Some Sugar On Me',
    cover: 'Sugar.jpg',
    alt: 'Def Leppard - Pour Some Sugar On Me Album Cover',
    mp3: 'Def Leppard Pour Some Sugar On Me.mp3'
  },
  {
    title: 'Modern Talking - Cheri, Cheri Lady',
    cover: 'Cheri.jpg',
    alt: 'Modern Talking - Cheri, Cheri Lady Album Cover',
    mp3: 'Modern Talking Cheri Cheri Lady.mp3'
  },
  {
    title: 'Disturbed - Down With The Sickness',
    cover: 'Down.jpg',
    alt: 'Disturbed - Down With The Sickness Album Cover',
    mp3: 'Disturbed Down with the Sickness.mp3'
  },
  {
    title: 'Dr Dre - Still D.R.E',
    cover: 'Still.jpg',
    alt: 'Dr Dre - Still D.R.E Album Cover',
    mp3: 'Dr. Dre Still D.R.E..mp3'
  },
  {
    title: 'Drake - God\'s Plan',
    cover: 'GodsPlan.jpg',
    alt: 'Drake - God\'s Plan Album Cover',
    mp3: 'Drake God\'s Plan.mp3'
  },
  {
    title: 'Ed Sheeran - Shape of You',
    cover: 'Shape.jpg',
    alt: 'Ed Sheeran - Shape of You Album Cover',
    mp3: 'Ed Sheeran Shape of You.mp3'
  },
  {
    title: 'Grupo Sonador - El Paso Del Gigante',
    cover: 'GPG.jpg',
    alt: 'Grupo Sonador - El Paso Del Gigante Album Cover',
    mp3: 'El paso del gigante.mp3'
  },
  {
    title: 'The Weeknd - Blinding Lights',
    cover: 'BL.jpg',
    alt: 'The Weeknd - Blinding Lights Album Cover',
    mp3: 'The Weeknd Blinding Lights.mp3'
  },
  {
    title: 'Eminem - Mockingbird',
    cover: 'Mockingbird.jpg',
    alt: 'Eminem - Mockingbird Album Cover',
    mp3: 'Eminem Mockingbird.mp3'
  },
  {
    title: 'Coolio - Gangsta\'s Paradise',
    cover: 'Gangsta.jpg',
    alt: 'Coolio - Gangsta\'s Paradise Album Cover',
    mp3: 'Gangsta\'s Paradise.mp3'
  },
  {
    title: 'XXXTentacion - Going Down!',
    cover: 'GD.jpg',
    alt: 'XXXTentacion - Going Down! Album Cover',
    mp3: 'XXXTENTACION Going Down.mp3'
  },
  {
    title: 'The Weeknd - The Hills',
    cover: 'Hillsjpg.jpg',
    alt: 'The Weeknd - The Hills Album Cover',
    mp3: 'The Weeknd The Hills.mp3'
  },
  {
    title: 'Batista - I Walk Alone',
    cover: 'WalkAlone.jpg',
    alt: 'Batista - I Walk Alone Album Cover',
    mp3: 'I Walk Alone.mp3'
  },
  {
    title: 'lil Nas X - Industry Baby',
    cover: 'Industry.jpg',
    alt: 'lil Nas X - Industry Baby Album Cover',
    mp3: 'Lil Nas X Industry Baby.mp3'
  },
  {
    title: 'Joy Crookes - Hurts',
    cover: 'Hurts.jpg',
    alt: 'Joy Crookes - Hurts Album Cover',
    mp3: 'Joy Crookes Hurts.mp3'
  },
  {
    title: '2Pac - Keep Going',
    cover: 'KeepGoing.jpg',
    alt: '2Pac - Keep Going Album Cover',
    mp3: '2Pac Keep Goin.mp3'
  },
  {
    title: 'Madonna - Lucky Star',
    cover: 'Lucky.jpg',
    alt: 'Madonna - Lucky Star Album Cover',
    mp3: 'Madonna Lucky Star.mp3'
  },
  {
    title: 'Lil Uzi Vert - Do What I Want',
    cover: 'DWIW.jpg',
    alt: 'Lil Uzi Vert - Do What I Want Album Cover',
    mp3: 'Lil Uzi Vert Do What I Want.mp3'
  },
  {
    title: 'XXXTentacion - The Remedy For a Broken Heart',
    cover: 'Remedy.jpg',
    alt: 'XXXTentacion - The Remedy For a Broken Heart Album Cover',
    mp3: 'XXXTENTACION the remedy for the broken heart.mp3'
  },
  {
    title: '50 Cent - In Da Club',
    cover: 'InDaClub.jpg',
    alt: '50 Cent - In Da Club Album Cover',
    mp3: '50 Cent In Da Club.mp3'
  },
  {
    title: 'Eminem - Without Me',
    cover: 'WithoutMe.jpg',
    alt: 'Eminem - Without Me Album Cover',
    mp3: 'Eminem Without Me.mp3'
  },
  {
    title: 'Laura Branigan - Self Control',
    cover: 'SelfControl.jpg',
    alt: 'Laura Branigan - Self Control Album Cover',
    mp3: 'Laura Branigan Self control.mp3'
  },
  {
    title: 'Logic - Warm it Up',
    cover: 'WarmItUp.jpg',
    alt: 'Logic - Warm it Up Album Cover',
    mp3: 'Logic Warm It Up.mp3'
  },
  {
    title: 'Michael Jackson - Smooth Criminal',
    cover: 'SmoothCriminal.jpg',
    alt: 'Michael Jackson - Smooth Criminal Album Cover',
    mp3: 'Michael Jackson Smooth Criminal.mp3'
  },
  {
    title: 'Migos - Work Hard',
    cover: 'WorkHard.jpg',
    alt: 'Migos - Work Hard Album Cover',
    mp3: 'Migos Work Hard.mp3'
  },
  {
    title: 'Rich Amiri - One Call',
    cover: 'OneCall.jpg',
    alt: 'Rich Amiri - One Call Album Cover',
    mp3: 'Rich Amiri One Call.mp3'
  },
  {
    title: 'The Weeknd - Save Your Tears',
    cover: 'SaveYourTears.jpg',
    alt: 'The Weeknd - Save Your Tears Album Cover',
    mp3: 'The Weeknd Save Your Tears.mp3'
  },
  {
    title: 'Shakira - Chantaje',
    cover: 'Chantaje.jpg',
    alt: 'Shakira - Chantaje Album Cover',
    mp3: 'Shakira Chantaje.mp3'
  },
  {
    title: 'Finger Eleven - Slow Chemical',
    cover: 'SlowChemical.jpg',
    alt: 'Finger Eleven - Slow Chemical Album Cover',
    mp3: 'Finger Eleven Slow Chemical.mp3'
  },
  {
    title: 'Akon - Smack That',
    cover: 'SmackThat.jpg',
    alt: 'Akon - Smack That Album Cover',
    mp3: 'Akon Smack That.mp3'
  },
  {
    title: 'Sunset Sons - Remember',
    cover: 'Remember.jpg',
    alt: 'Sunset Sons - Remember Album Cover',
    mp3: 'Sunset Sons Remember.mp3'
  },
  {
    title: 'Tame Impala - The Less I Know The Better',
    cover: 'LessIKnow.jpg',
    alt: 'Tame Impala - The Less I Know The Better Album Cover',
    mp3: 'Tame Impala The less I know the better.mp3'
  },
  {
    title: 'The Galleria - Calling Card',
    cover: 'CallingCard.jpg',
    alt: 'The Galleria - Calling Card Album Cover',
    mp3: 'The Galleria Calling Card.mp3'
  },
  {
    title: "Michael Jackson - They Don't Care About Us",
    cover: 'TheyDontCare.jpg',
    alt: "Michael Jackson - They Don't Care About Us Album Cover",
    mp3: "Michael Jackson They Don't Care About Us.mp3"
  },
  {
    title: 'Travis Scott - Goosebumps',
    cover: 'Goosebumps.jpg',
    alt: 'Travis Scott - Goosebumps Album Cover',
    mp3: 'Travis Scott goosebumps.mp3'
  },
  {
    title: 'Tyga - Taste',
    cover: 'Taste.jpg',
    alt: 'Tyga - Taste Album Cover',
    mp3: 'Tyga Taste.mp3'
  },
  {
    title: 'The Weeknd - After Hours',
    cover: 'AfterHours.jpg',
    alt: 'The Weeknd - After Hours Album Cover',
    mp3: 'The Weeknd After Hours.mp3'
  },
  {
    title: 'Drew McIntyre - Broken Dreams',
    cover: 'BrokenDreams.jpg',
    alt: 'Drew McIntyre - Broken Dreams Album Cover',
    mp3: 'Drew McIntyre Broken Dreams.mp3'
  },
  {
    title: 'XXXTentacion - Jocelyn Flores',
    cover: 'JocelynFlores.jpg',
    alt: 'XXXTentacion - Jocelyn Flores Album Cover',
    mp3: 'XXXTENTACION Jocelyn Flores.mp3'
  },
  {
    title: 'Jay Rock - Hood Gone Love It',
    cover: 'HoodGoneLoveIt.jpg',
    alt: 'Jay Rock - Hood Gone Love It Album Cover',
    mp3: 'Hood Gone Love It.mp3'
  },
  {
    title: 'Travis Scott - Highest in The Room',
    cover: 'HighestInTheRoom.jpg',
    alt: 'Travis Scott - Highest in The Room Album Cover',
    mp3: 'Travis Scott HIGHEST IN THE ROOM.mp3'
  },
  {
    title: 'Daft Punk - One More Time',
    cover: 'OneMoreTime.jpg',
    alt: 'Daft Punk - One More Time Album Cover',
    mp3: 'Daft Punk One More Time.mp3'
  },
  {
    title: 'Queen - Bohemian Rhapsody',
    cover: 'BohemianRhapsody.jpg',
    alt: 'Queen - Bohemian Rhapsody Album Cover',
    mp3: 'Queen Bohemian Rhapsody.mp3'
  },
  {
    title: 'Nirvana - Smells Like Teen Spirit',
    cover: 'TeenSpirit.jpg',
    alt: 'Nirvana - Smells Like Teen Spirit Album Cover',
    mp3: 'Nirvana Smells Like Teen Spirit.mp3'
  },
  {
    title: 'Outkast - Hey Ya!',
    cover: 'HeyYa.jpg',
    alt: 'Outkast - Hey Ya! Album Cover',
    mp3: 'Outkast Hey Ya!.mp3'
  },
  {
    title: 'Fleetwood Mac - Dreams',
    cover: 'DreamsFleetwood.jpg',
    alt: 'Fleetwood Mac - Dreams Album Cover',
    mp3: 'Fleetwood Mac Dreams.mp3'
  },
  {
    title: 'The Beatles - Come Together',
    cover: 'ComeTogether.jpg',
    alt: 'The Beatles - Come Together Album Cover',
    mp3: 'The Beatles Come Together.mp3'
  },
  {
    title: 'Red Hot Chili Peppers - Californication',
    cover: 'Californication.jpg',
    alt: 'Red Hot Chili Peppers - Californication Album Cover',
    mp3: 'Red Hot Chili Peppers Californication.mp3'
  },
  {
    title: 'Adele - Rolling in the Deep',
    cover: 'RollingInTheDeep.jpg',
    alt: 'Adele - Rolling in the Deep Album Cover',
    mp3: 'Rolling In The Deep Adele.mp3'
  },
  {
    title: 'Linkin Park - In the End',
    cover: 'InTheEnd.jpg',
    alt: 'Linkin Park - In the End Album Cover',
    mp3: 'In The End Linkin Park.mp3'
  },
  {
    title: 'Bill Withers - Ain\'t No Sunshine',
    cover: 'AintNoSunshine.jpg',
    alt: 'Bill Withers - Ain\'t No Sunshine Album Cover',
    mp3: 'Bill Withers Ain\'t No Sunshine.mp3'
  },
  {
    title: 'Beyoncé - Halo',
    cover: 'Halo.jpg',
    alt: 'Beyoncé - Halo Album Cover',
    mp3: 'Beyonce Halo.mp3'
  },
  {
    title: 'The Police - Every Breath You Take',
    cover: 'EveryBreath.jpg',
    alt: 'The Police - Every Breath You Take Album Cover',
    mp3: 'The Police Every Breath You Take.mp3'
  },
  {
    title: 'Eagles - Hotel California',
    cover: 'HotelCalifornia.jpg',
    alt: 'Eagles - Hotel California Album Cover',
    mp3: 'Eagles Hotel California.mp3'
  },
  {
    title: 'The Rolling Stones - Paint It Black',
    cover: 'PaintItBlack.jpg',
    alt: 'The Rolling Stones - Paint It Black Album Cover',
    mp3: 'The Rolling Stones Paint It Black.mp3'
  },
  {
    title: 'David Bowie - Heroes',
    cover: 'Heroes.jpg',
    alt: 'David Bowie - Heroes Album Cover',
    mp3: 'david bowie Heroes.mp3'
  },
  {
    title: 'The Killers - Mr. Brightside',
    cover: 'MrBrightside.jpg',
    alt: 'The Killers - Mr. Brightside Album Cover',
    mp3: 'The Killers Mr. Brightside.mp3'
  },
  {
    title: 'Sia - Chandelier',
    cover: 'Chandelier.jpg',
    alt: 'Sia - Chandelier Album Cover',
    mp3: 'Sia Chandelier.mp3'
  },
  {
    title: 'The Strokes - Reptilia',
    cover: 'Reptilia.jpg',
    alt: 'The Strokes - Reptilia Album Cover',
    mp3: 'the strokes reptilia.mp3'
  },
  {
    title: 'Kanye West - Stronger',
    cover: 'Stronger.jpg',
    alt: 'Kanye West - Stronger Album Cover',
    mp3: 'Kanye West Stronger.mp3'
  },
  {
    title: 'Rihanna - Umbrella',
    cover: 'Umbrella.jpg',
    alt: 'Rihanna - Umbrella Album Cover',
    mp3: 'Rihanna Umbrella.mp3'
  },
  {
    title: 'The White Stripes - Seven Nation Army',
    cover: 'SevenNationArmy.jpg',
    alt: 'The White Stripes - Seven Nation Army Album Cover',
    mp3: 'The White Stripes Seven Nation Army.mp3'
  },
  {
    title: 'MGMT - Kids',
    cover: 'Kids.jpg',
    alt: 'MGMT - Kids Album Cover',
    mp3: 'MGMT Kids.mp3'
  },
  {
    title: 'Bruce Springsteen - Dancing in the Dark',
    cover: 'DancingInTheDark.jpg',
    alt: 'Bruce Springsteen - Dancing in the Dark Album Cover',
    mp3: 'Bruce Springsteen Dancing in The Dark.mp3'
  },
  {
    title: 'Toto - Africa',
    cover: 'Africa.jpg',
    alt: 'Toto - Africa Album Cover',
    mp3: 'Toto Africa.mp3'
  },
  {
    title: 'Journey - Don\'t Stop Believin\'',
    cover: 'DontStopBelievin.jpg',
    alt: 'Journey - Don\'t Stop Believin\' Album Cover',
    mp3: 'Journey Don\'t Stop Believin.mp3'
  },
  {
    title: 'Arctic Monkeys - Do I Wanna Know?',
    cover: 'DoIWannaKnow.jpg',
    alt: 'Arctic Monkeys - Do I Wanna Know? Album Cover',
    mp3: 'Arctic Monkeys  Do I Wanna Know.mp3'
  }
];

let currentSong = 0;
let isPlaying = false;
let shuffleMode = false;
let shuffleOrder = [];
let shuffleIndex = 0;
let repeatMode = false;
let filtered = false;
let filteredSongs = [];
let filteredCurrent = 0;
let isUserSignedUp = false;
let currentUser = null;

const tiltedCardImg = document.getElementById('tilted-card-img');
const tiltedCardText = document.getElementById('tilted-card-text');
const tiltedCardCaption = document.getElementById('tilted-card-caption');
const prevCardImg = document.getElementById('prev-tilted-card-img');
const prevCardText = document.getElementById('prev-tilted-card-text');
const prevCardCaption = document.getElementById('prev-tilted-card-caption');
const nextCardImg = document.getElementById('next-tilted-card-img');
const nextCardText = document.getElementById('next-tilted-card-text');
const nextCardCaption = document.getElementById('next-tilted-card-caption');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const audio = document.getElementById('audio-player');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');

const muteBtn = document.getElementById('mute-btn');
const muteIcon = document.getElementById('mute-icon');
const volumeBar = document.getElementById('volume-bar');
const volumeBarFill = document.getElementById('volume-bar-fill');
const volumePercent = document.getElementById('volume-percent');
let volume = 0.7; // Default volume
let lastVolume = volume; // For restoring after mute
let isMuted = false;

if (audio) audio.volume = volume;

function setVolumeBarUI(vol) {
  // Only update volume bar UI if elements exist
  if (volumeBarFill && volumePercent) {
    const percent = Math.round(vol * 100);
    volumeBarFill.style.height = percent + '%';
    volumePercent.textContent = percent + '%';
    // Fill the bar completely at 100%
    if (percent === 100) {
      volumeBarFill.style.height = '100%';
    }
  }
}
setVolumeBarUI(volume);

function updateVolumeFromBar(e) {
  if (!volumeBar) return;
  const rect = volumeBar.getBoundingClientRect();
  const y = e.clientY - rect.top;
  let percent = 1 - (y / rect.height);
  percent = Math.max(0, Math.min(1, percent));
  if (audio) audio.volume = percent;
  volume = percent;
  lastVolume = percent > 0 ? percent : lastVolume;
  isMuted = percent === 0;
  setVolumeBarUI(percent);
  updateMuteIcon();
}

// Only add event listeners if volumeBar exists
if (volumeBar) {
  volumeBar.addEventListener('mousedown', function(e) {
    updateVolumeFromBar(e);
    function onMove(ev) {
      updateVolumeFromBar(ev);
    }
    function onUp() {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    }
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });

  volumeBar.addEventListener('touchstart', function(e) {
    if (e.touches.length) {
      updateVolumeFromBar(e.touches[0]);
    }
    function onMove(ev) {
      if (ev.touches.length) updateVolumeFromBar(ev.touches[0]);
    }
    function onUp() {
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onUp);
    }
    document.addEventListener('touchmove', onMove);
    document.addEventListener('touchend', onUp);
  });
}

function updateMuteIcon() {
  // Show mute icon if muted, else show speaker
  if (muteBtn) {
    muteBtn.classList.toggle('active', isMuted || (audio && audio.volume === 0));
  }
  if (muteIcon) {
    const muteLine = muteIcon.querySelector('#mute-line');
    const muteCross1 = muteIcon.querySelector('#mute-cross1');
    const muteCross2 = muteIcon.querySelector('#mute-cross2');
    if (muteLine) muteLine.style.display = isMuted ? 'block' : 'none';
    if (muteCross1) muteCross1.style.display = isMuted ? 'block' : 'none';
    if (muteCross2) muteCross2.style.display = isMuted ? 'block' : 'none';
  }
}

// Only add event listener if muteBtn exists
if (muteBtn) {
  muteBtn.addEventListener('click', function() {
    if (!isMuted && audio && audio.volume > 0) {
      lastVolume = audio.volume;
      if (audio) audio.volume = 0;
      volume = 0;
      isMuted = true;
      setVolumeBarUI(0);
    } else {
      if (audio) audio.volume = lastVolume || 0.7;
      volume = audio ? audio.volume : 0.7;
      isMuted = false;
      setVolumeBarUI(volume);
    }
    updateMuteIcon();
  });
}

// Fix image loading and transitions
function updateSong() {
    const song = songs[currentSong];
    if (!song) return;

    // Helper function to preload images
    function preloadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
            img.src = src;
        });
    }

    // Update cards with fade effect
    async function updateCards() {
        try {
            // Preload current song image
            await preloadImage(song.cover);
            
            // Update current song card
            tiltedCardImg.src = song.cover;
            tiltedCardImg.alt = song.alt;
            tiltedCardText.textContent = song.title;
            
            // Update prev/next cards
            const prevIndex = (currentSong - 1 + songs.length) % songs.length;
            const nextIndex = (currentSong + 1) % songs.length;
            
            prevCardImg.src = songs[prevIndex].cover;
            nextCardImg.src = songs[nextIndex].cover;
            
            // Add fade-in class for smooth transition
            [tiltedCardImg, prevCardImg, nextCardImg].forEach(img => {
                img.classList.add('fade-in');
            });

        } catch (error) {
            console.error('Failed to update cards:', error);
            // Set fallback image/text
            [tiltedCardImg, prevCardImg, nextCardImg].forEach(img => {
                img.src = 'fallback.jpg';
                img.alt = 'Image not available';
            });
        }
    }

    // Update UI
    updateCards();
    
    // Update audio
    if (audio) {
        audio.src = song.mp3 || '';
        audio.currentTime = 0;
        if (progressBar) progressBar.style.width = '0%';
    }
}

// Improve card swipe animations
function animateSongCoverSwipe(direction, callback) {
    const card = document.getElementById('tilted-card');
    if (!card) return;

    const inner = card.querySelector('.tilted-card-inner');
    if (!inner) return;

    // Remove existing animation classes
    inner.classList.remove('tilt-swipe-in-left', 'tilt-swipe-in-right', 
                         'tilt-swipe-out-left', 'tilt-swipe-out-right');

    // Disable navigation during animation
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;

    // Add appropriate animation class
    inner.classList.add(direction === 'left' ? 'tilt-swipe-out-left' : 'tilt-swipe-out-right');

    // Handle animation end
    function handleAnimationEnd() {
        inner.removeEventListener('animationend', handleAnimationEnd);
        
        // Update song
        callback();
        
        // Animate in
        inner.classList.remove('tilt-swipe-out-left', 'tilt-swipe-out-right');
        inner.classList.add(direction === 'left' ? 'tilt-swipe-in-right' : 'tilt-swipe-in-left');
        
        // Re-enable navigation
        if (prevBtn) prevBtn.disabled = false;
        if (nextBtn) nextBtn.disabled = false;
    }

    inner.addEventListener('animationend', handleAnimationEnd);
}

function updateSong() {
  const song = songs[currentSong];
  if (!song) return;

  // Helper to set image and text, and handle image load errors
  function setImgAndText(img, src, alt, textElem, text) {
    // Remove any previous fallback
    if (img.parentElement) {
      const prevFallback = img.parentElement.querySelector('.img-fallback');
      if (prevFallback) prevFallback.remove();
    }
    img.onerror = function() {
      img.onerror = null; // Prevent infinite loop
      img.src = '';
      img.alt = 'Image not found';
      if (textElem) textElem.textContent = text || 'Unknown Song';
      img.style.background = '#222';
      // Show fallback text if image fails
      if (img.parentElement) {
        let fallback = img.parentElement.querySelector('.img-fallback');
        if (!fallback) {
          fallback = document.createElement('span');
          fallback.className = 'img-fallback';
          fallback.style.position = 'absolute';
          fallback.style.top = '50%';
          fallback.style.left = '50%';
          fallback.style.transform = 'translate(-50%, -50%)';
          fallback.style.color = '#fff';
          fallback.style.background = 'rgba(0,0,0,0.7)';
          fallback.style.padding = '6px 12px';
          fallback.style.borderRadius = '8px';
          fallback.style.fontWeight = 'bold';
          fallback.style.fontSize = '1rem';
          fallback.style.pointerEvents = 'none';
          fallback.style.zIndex = '10';
          img.parentElement.appendChild(fallback);
        }
        fallback.textContent = text || 'Unknown Song';
        fallback.style.display = 'block';
      }
    };
    img.onload = function() {
      img.style.background = '';
      // Hide fallback if image loads
      if (img.parentElement) {
        const fallback = img.parentElement.querySelector('.img-fallback');
        if (fallback) fallback.style.display = 'none';
      }
    };
    // Defensive: If src is missing, trigger error handler
    if (!src) {
      img.onerror();
    } else {
      img.src = src;
      img.alt = alt || text || '';
    }
    if (textElem) textElem.textContent = text || '';
  }

  setImgAndText(tiltedCardImg, song.cover, song.alt, tiltedCardText, song.title);
  tiltedCardCaption.textContent = song.title || '';
  if (tiltedCardText) {
    tiltedCardText.style.display = song.title ? 'block' : 'none';
  }

  // Previous song
  let prevIndex, nextIndex;
  
  if (filtered && filteredSongs.length > 0) {
    // When in filtered mode, show prev/next from filtered list
    const currentFilteredIndex = filteredSongs.findIndex(song => song.title === songs[currentSong].title);
    if (currentFilteredIndex !== -1) {
      const prevFilteredIndex = (currentFilteredIndex - 1 + filteredSongs.length) % filteredSongs.length;
      const nextFilteredIndex = (currentFilteredIndex + 1) % filteredSongs.length;
      
      setImgAndText(prevCardImg, filteredSongs[prevFilteredIndex].cover, filteredSongs[prevFilteredIndex].alt, prevCardText, filteredSongs[prevFilteredIndex].title);
      prevCardCaption.textContent = filteredSongs[prevFilteredIndex].title || '';
      
      setImgAndText(nextCardImg, filteredSongs[nextFilteredIndex].cover, filteredSongs[nextFilteredIndex].alt, nextCardText, filteredSongs[nextFilteredIndex].title);
      nextCardCaption.textContent = filteredSongs[nextFilteredIndex].title || '';
    }
  } else {
    // Normal mode - show prev/next from full song list
    prevIndex = (currentSong - 1 + songs.length) % songs.length;
    setImgAndText(prevCardImg, songs[prevIndex].cover, songs[prevIndex].alt, prevCardText, songs[prevIndex].title);
    prevCardCaption.textContent = songs[prevIndex].title || '';

    // Next song
    nextIndex = (currentSong + 1) % songs.length;
    setImgAndText(nextCardImg, songs[nextIndex].cover, songs[nextIndex].alt, nextCardText, songs[nextIndex].title);
    nextCardCaption.textContent = songs[nextIndex].title || '';
  }

  setTimeout(() => {
    [tiltedCardImg, prevCardImg, nextCardImg].forEach(img => img.classList.remove('fade-in'));
  }, 500);

  // Debug: log missing images
  // [tiltedCardImg, prevCardImg, nextCardImg].forEach(img => {
  //   if (!img.src || img.src.endsWith('/')) console.log('Missing image for:', img.alt);
  // });

  // Set audio source
  if (audio) {
    audio.src = song.mp3 || '';
    audio.currentTime = 0;
    progressBar.style.width = '0%';
    
    // Update duration when metadata is loaded
    audio.onloadedmetadata = function() {
      updateDurationDisplay();
    };
  }
}

function playPause() {
  isPlaying = !isPlaying;
  // Toggle play/pause SVG
  const playShape = document.getElementById('play-shape');
  const pauseShape = document.getElementById('pause-shape');
  if (isPlaying) {
    if (playShape) playShape.style.display = 'none';
    if (pauseShape) pauseShape.style.display = 'block';
    if (audio && audio.src) audio.play();
  } else {
    if (playShape) playShape.style.display = 'block';
    if (pauseShape) pauseShape.style.display = 'none';
    if (audio) audio.pause();
  }
}

function shuffleArray(array) {
  // Fisher-Yates shuffle
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// --- SHUFFLE LOGIC FIX ---
function getActiveShuffleOrder() {
  // Use shuffleOrder for unfiltered, filteredShuffleOrder for filtered
  if (filtered) {
    if (!window.filteredShuffleOrder || window.filteredShuffleOrder.length !== filteredSongs.length) {
      window.filteredShuffleOrder = Array.from({length: filteredSongs.length}, (_, i) => i);
      shuffleArray(window.filteredShuffleOrder);
      window.filteredShuffleIndex = 0;
    }
    return window.filteredShuffleOrder;
  } else {
    if (!shuffleOrder || shuffleOrder.length !== songs.length) {
      shuffleOrder = Array.from({length: songs.length}, (_, i) => i);
      shuffleArray(shuffleOrder);
      shuffleIndex = 0;
    }
    return shuffleOrder;
  }
}
function getActiveShuffleIndex() {
  return filtered ? (window.filteredShuffleIndex || 0) : shuffleIndex;
}
function setActiveShuffleIndex(idx) {
  if (filtered) window.filteredShuffleIndex = idx;
  else shuffleIndex = idx;
}

function setShuffleMode(on) {
  shuffleMode = on;
  const btn = document.getElementById('shuffle-btn');
  if (btn) btn.classList.toggle('active', on);
  if (on) {
    // Shuffle the current list (filtered or not)
    if (filtered) {
      window.filteredShuffleOrder = Array.from({length: filteredSongs.length}, (_, i) => i);
      shuffleArray(window.filteredShuffleOrder);
      const filteredIdx = filteredSongs.findIndex(s => s.title === songs[currentSong].title);
      window.filteredShuffleIndex = filteredIdx !== -1 ? filteredIdx : 0;
    } else {
      shuffleOrder = Array.from({length: songs.length}, (_, i) => i);
      shuffleArray(shuffleOrder);
      shuffleIndex = currentSong;
    }
  }
}

// Helper function to format time in MM:SS format
function formatTime(seconds) {
  const mins = Math.floor(Math.abs(seconds) / 60);
  const secs = Math.floor(Math.abs(seconds) % 60);
  const formattedMins = mins.toString();
  const formattedSecs = secs.toString().padStart(2, '0');
  
  if (seconds < 0) {
    return `-${formattedMins}:${formattedSecs}`;
  }
  return `${formattedMins}:${formattedSecs}`;
}

// Function to update the timer display
function updateTimerDisplay() {
  const currentTimeElement = document.getElementById('current-time');
  const durationElement = document.getElementById('duration');
  
  if (currentTimeElement && durationElement && audio) {
    const currentMinutes = Math.floor(audio.currentTime / 60);
    const currentSeconds = Math.floor(audio.currentTime % 60);
    const durationMinutes = Math.floor(audio.duration / 60);
    const durationSeconds = Math.floor(audio.duration % 60);
    
    currentTimeElement.textContent = `${currentMinutes}:${currentSeconds.toString().padStart(2, '0')}`;
    durationElement.textContent = `${durationMinutes}:${durationSeconds.toString().padStart(2, '0')}`;
  }
}

// Function to update timer when a new song loads
function updateDurationDisplay() {
  const durationElement = document.getElementById('duration');
  
  if (durationElement && audio && !isNaN(audio.duration)) {
    const durationMinutes = Math.floor(audio.duration / 60);
    const durationSeconds = Math.floor(audio.duration % 60);
    
    durationElement.textContent = `${durationMinutes}:${durationSeconds.toString().padStart(2, '0')}`;
  }
}

// Only add event listeners if elements exist - moved to DOMContentLoaded to avoid duplicates

function animateSongCoverSwipe(direction, callback) {
  const card = document.getElementById('tilted-card');
  const inner = card.querySelector('.tilted-card-inner');
  // Remove any previous animation classes
  inner.classList.remove('tilt-swipe-in-left', 'tilt-swipe-in-right', 'tilt-swipe-out-left', 'tilt-swipe-out-right');

  // Disable next/prev buttons during animation
  nextBtn.disabled = true;
  prevBtn.disabled = true;

  // Animate out
  if (direction === 'left') {
    inner.classList.add('tilt-swipe-out-left');
  } else {
    inner.classList.add('tilt-swipe-out-right');
  }

  inner.addEventListener('animationend', function handleOut() {
    inner.removeEventListener('animationend', handleOut);
    // Update song
    callback();
    // Animate in
    inner.classList.remove('tilt-swipe-out-left', 'tilt-swipe-out-right');
    if (direction === 'left') {
      inner.classList.add('tilt-swipe-in-right');
    } else {
      inner.classList.add('tilt-swipe-in-left');
    }
    inner.addEventListener('animationend', function handleIn() {
      inner.removeEventListener('animationend', handleIn);
      inner.classList.remove('tilt-swipe-in-left', 'tilt-swipe-in-right');
      // Re-enable buttons
      nextBtn.disabled = false;
      prevBtn.disabled = false;
    });
  });
}

function playNext() {
  if (repeatMode) {
    // Just replay the current song
    if (audio) {
      audio.currentTime = 0;
      audio.play();
    }
    return;
  }

  const activeSongs = filtered ? filteredSongs : songs;
  let nextIndex;

  if (shuffleMode) {
    shuffleIndex = (shuffleIndex + 1) % shuffleOrder.length;
    nextIndex = shuffleOrder[shuffleIndex];
  } else {
    nextIndex = (currentSong + 1) % activeSongs.length;
  }

  currentSong = nextIndex;
  updateSong();
  if (isPlaying && audio) audio.play();
}

function playPrev() {
  if (repeatMode) {
    // Just replay the current song
    if (audio) {
      audio.currentTime = 0;
      audio.play();
    }
    return;
  }

  const activeSongs = filtered ? filteredSongs : songs;
  let prevIndex;

  if (shuffleMode) {
    shuffleIndex = (shuffleIndex - 1 + shuffleOrder.length) % shuffleOrder.length;
    prevIndex = shuffleOrder[shuffleIndex];
  } else {
    prevIndex = (currentSong - 1 + activeSongs.length) % activeSongs.length;
  }

  currentSong = prevIndex;
  updateSong();
  if (isPlaying && audio) audio.play();
}

document.addEventListener('DOMContentLoaded', function() {
    // Randomize the order of the whole library on every visit
    shuffleArray(songs);

    // Initialize user authentication
    checkUserSignUp();
    
    // Initialize the app first
    updateSong();
    updateHeartBtnUI();
    updateDislikeBtnUI();
    
    // Initialize album cover tilt effect
    initializeAlbumCoverTilt();
    
    // Sign up form functionality
    const signUpModal = document.getElementById('signup-modal');
    const signUpForm = document.getElementById('signup-form');
    const closeSignUpModal = document.getElementById('close-signup-modal');
    const signUpLink = document.querySelector('a[href="#signup"]');
    let isSignInMode = false;
    
    function switchToSignInMode(email = '') {
        isSignInMode = true;
        const modalTitle = signUpModal.querySelector('h2');
        const submitBtn = signUpForm.querySelector('button[type="submit"]');
        const nameField = document.getElementById('signup-name');
        
        if (modalTitle) modalTitle.textContent = 'Sign In';
        if (submitBtn) submitBtn.textContent = 'Sign In';
        if (nameField) {
            nameField.style.display = 'none';
            nameField.required = false;
        }
        
        if (email) {
            document.getElementById('signup-email').value = email;
            document.getElementById('signup-password').focus();
        }
        
        // Add switch to sign up link
        addSwitchLink('Don\'t have an account? Sign up', switchToSignUpMode);
    }
    
    function switchToSignUpMode() {
        isSignInMode = false;
        const modalTitle = signUpModal.querySelector('h2');
        const submitBtn = signUpForm.querySelector('button[type="submit"]');
        const nameField = document.getElementById('signup-name');
        
        if (modalTitle) modalTitle.textContent = 'Sign Up';
        if (submitBtn) submitBtn.textContent = 'Sign Up';
        if (nameField) {
            nameField.style.display = 'block';
            nameField.required = true;
        }
        
        // Add switch to sign in link
        addSwitchLink('Already have an account? Sign in', switchToSignInMode);
    }
    
    function addSwitchLink(text, onClick) {
        // Remove existing switch link
        const existingLink = signUpModal.querySelector('.switch-mode-link');
        if (existingLink) existingLink.remove();
        
        // Add new switch link
        const switchLink = document.createElement('p');
        switchLink.className = 'switch-mode-link';
        switchLink.style.cssText = 'color: #a18cd1; cursor: pointer; text-align: center; margin-top: 10px; font-size: 0.9rem;';
        switchLink.textContent = text;
        switchLink.onclick = onClick;
        
        switchLink.addEventListener('mouseenter', () => {
            switchLink.style.color = '#8f5cff';
        });
        switchLink.addEventListener('mouseleave', () => {
            switchLink.style.color = '#a18cd1';
        });
        
        signUpForm.appendChild(switchLink);
    }
    
    // Open sign up modal
    if (signUpLink) {
        signUpLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (!isUserSignedUp) {
                switchToSignUpMode();
                signUpModal.style.display = 'flex';
            }
        });
    }
    
    // Close sign up modal
    if (closeSignUpModal) {
        closeSignUpModal.addEventListener('click', function() {
            closeModal();
        });
    }
    
    function closeModal() {
        signUpModal.style.display = 'none';
        if (signUpForm) signUpForm.reset();
        switchToSignUpMode(); // Reset to sign up mode
        // Remove switch link
        const switchLink = signUpModal.querySelector('.switch-mode-link');
        if (switchLink) switchLink.remove();
    }
    
    // Handle sign up form submission
    if (signUpForm) {
        signUpForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            
            let result;
            
            if (isSignInMode) {
                result = signInUser(email, password);
            } else {
                result = signUpUser(name, email, password);
            }
            
            if (result.success) {
                alert(result.message);
                closeModal();
            } else {
                if (result.showSignIn && !isSignInMode) {
                    // Switch to sign in mode automatically
                    const switchToSignIn = confirm(result.message + '\n\nWould you like to sign in instead?');
                    if (switchToSignIn) {
                        switchToSignInMode(email);
                        document.getElementById('signup-password').value = '';
                    }
                } else {
                    alert(result.message);
                }
            }
        });
    }
    
    // Close modal when clicking outside
    if (signUpModal) {
        signUpModal.addEventListener('click', function(e) {
            if (e.target === signUpModal) {
                closeModal();
            }
        });
    }

    // About button - Profile card functionality
    const aboutLink = document.getElementById('about-link');
    const profileCardOverlay = document.getElementById('profile-card-overlay');
    const closeProfileCard = document.getElementById('close-profile-card');
    
    if (aboutLink) {
        aboutLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Inject CSS if not already present
            if (!document.getElementById('profile-card-style')) {
                injectProfileCardCSS();
            }
            
            const container = document.getElementById('profile-card-container');
            if (container && profileCardOverlay) {
                container.innerHTML = createProfileCardHTML();
                profileCardOverlay.style.display = 'flex';
                
                // Add tilt effect
                const cardWrapper = container.querySelector('.pc-card-wrapper');
                if (cardWrapper) {
                    addProfileCardTilt(cardWrapper);
                }
                
                // Contact button functionality
                const contactBtn = container.querySelector('.pc-contact-btn');
                if (contactBtn) {
                    contactBtn.onclick = function() {
                        profileCardOverlay.style.display = 'none';
                        showContactInfo();
                    };
                }
            }
        });
    }
    
    if (closeProfileCard) {
        closeProfileCard.addEventListener('click', function() {
            if (profileCardOverlay) {
                profileCardOverlay.style.display = 'none';
            }
        });
    }
    
    // Close profile card when clicking outside
    if (profileCardOverlay) {
        profileCardOverlay.addEventListener('click', function(e) {
            if (e.target === profileCardOverlay) {
                profileCardOverlay.style.display = 'none';
            }
        });
    }
    
    // Contact modal functionality
    const closeContactModal = document.getElementById('close-contact-modal');
    const contactModal = document.getElementById('contact-modal');
    
    if (closeContactModal && contactModal) {
        closeContactModal.addEventListener('click', function() {
            contactModal.style.display = 'none';
        });
        
        contactModal.addEventListener('click', function(e) {
            if (e.target === contactModal) {
                contactModal.style.display = 'none';
            }
        });
    }
    // Play/Pause button
    const playBtn = document.getElementById('play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            isPlaying = !isPlaying;
            const playShape = document.getElementById('play-shape');
            const pauseShape = document.getElementById('pause-shape');
            
            if (isPlaying) {
                playShape.style.display = 'none';
                pauseShape.style.display = 'block';
                if (audio && audio.src) audio.play();
            } else {
                playShape.style.display = 'block';
                pauseShape.style.display = 'none';
                if (audio) audio.pause();
            }
        });
    }

    // Next/Previous buttons
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            animateSongCoverSwipe('left', () => {
                playNext();
            });
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            animateSongCoverSwipe('right', () => {
                playPrev();
            });
        });
    }

    // Shuffle button
    const shuffleBtn = document.getElementById('shuffle-btn');
    if (shuffleBtn) {
        shuffleBtn.addEventListener('click', function() {
            setShuffleMode(!shuffleMode);
        });
    }

    // Repeat button
    const repeatBtn = document.getElementById('repeat-btn');
    if (repeatBtn) {
        repeatBtn.addEventListener('click', function() {
            repeatMode = !repeatMode;
            this.classList.toggle('active', repeatMode);
        });
    }

    // Heart (Favorites) button
    const heartBtn = document.getElementById('heart-btn');
    if (heartBtn) {
        heartBtn.addEventListener('click', function() {
            if (!isUserSignedUp) {
                alert('Please sign up to like songs!');
                return;
            }
            
            const currentSongTitle = songs[currentSong].title;
            const favorites = getFavorites();
            
            if (favorites.includes(currentSongTitle)) {
                // Remove from favorites
                const newFavorites = favorites.filter(title => title !== currentSongTitle);
                setFavorites(newFavorites);
            } else {
                // Add to favorites
                favorites.push(currentSongTitle);
                setFavorites(favorites);
                
                // Remove from disliked if it's there
                const disliked = getDisliked();
                if (disliked.includes(currentSongTitle)) {
                    const newDisliked = disliked.filter(title => title !== currentSongTitle);
                    setDisliked(newDisliked);
                }
            }
            
            updateHeartBtnUI();
            updateDislikeBtnUI();
        });
    }

    // Dislike button in player controls
    const dislikeBtn = document.getElementById('dislike-btn');
    if (dislikeBtn) {
        dislikeBtn.addEventListener('click', function() {
            if (!isUserSignedUp) {
                alert('Please sign up to add songs to disliked!');
                return;
            }
            
            const currentSongTitle = songs[currentSong].title;
            const disliked = getDisliked();
            
            if (disliked.includes(currentSongTitle)) {
                // Remove from disliked
                const newDisliked = disliked.filter(title => title !== currentSongTitle);
                setDisliked(newDisliked);
            } else {
                // Add to disliked
                disliked.push(currentSongTitle);
                setDisliked(disliked);
                
                // Remove from liked if it's there
                const favorites = getFavorites();
                if (favorites.includes(currentSongTitle)) {
                    const newFavorites = favorites.filter(title => title !== currentSongTitle);
                    setFavorites(newFavorites);
                }
            }
            
            updateHeartBtnUI();
            updateDislikeBtnUI();
        });
    }
    
    // Like button in sidebar
    const likeBtnSidebar = document.getElementById('like-btn-sidebar');
    if (likeBtnSidebar) {
        likeBtnSidebar.addEventListener('click', function() {
            if (!isUserSignedUp) {
                alert('Please sign up to like songs!');
                return;
            }
            
            const currentSongTitle = songs[currentSong].title;
            const favorites = getFavorites();
            
            if (favorites.includes(currentSongTitle)) {
                // Remove from favorites
                const newFavorites = favorites.filter(title => title !== currentSongTitle);
                setFavorites(newFavorites);
            } else {
                // Add to favorites
                favorites.push(currentSongTitle);
                setFavorites(favorites);
                
                // Remove from disliked if it's there
                const disliked = getDisliked();
                if (disliked.includes(currentSongTitle)) {
                    const newDisliked = disliked.filter(title => title !== currentSongTitle);
                    setDisliked(newDisliked);
                }
            }
            
            updateHeartBtnUI();
            updateDislikeBtnUI();
        });
    }
    
    // Dislike button in sidebar
    const dislikeBtnSidebar = document.getElementById('dislike-btn-sidebar');
    if (dislikeBtnSidebar) {
        dislikeBtnSidebar.addEventListener('click', function() {
            if (!isUserSignedUp) {
                alert('Please sign up to dislike songs!');
                return;
            }
            
            const currentSongTitle = songs[currentSong].title;
            const disliked = getDisliked();
            
            if (disliked.includes(currentSongTitle)) {
                // Remove from disliked
                const newDisliked = disliked.filter(title => title !== currentSongTitle);
                setDisliked(newDisliked);
            } else {
                // Add to disliked
                disliked.push(currentSongTitle);
                setDisliked(disliked);
                
                // Remove from liked if it's there
                const favorites = getFavorites();
                if (favorites.includes(currentSongTitle)) {
                    const newFavorites = favorites.filter(title => title !== currentSongTitle);
                    setFavorites(newFavorites);
                }
            }
            
            updateHeartBtnUI();
            updateDislikeBtnUI();
        });
    }

    // Progress bar functionality
    if (progressContainer && audio) {
        progressContainer.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const width = rect.width;
            const clickPercent = clickX / width;
            
            if (audio.duration) {
                audio.currentTime = audio.duration * clickPercent;
            }
        });
        
        audio.addEventListener('timeupdate', function() {
            if (this.duration) {
                const progressPercent = (this.currentTime / this.duration) * 100;
                progressBar.style.width = progressPercent + '%';
                
                // Update the timer display
                updateTimerDisplay();
            }
        });
        
        audio.addEventListener('ended', function() {
            playNext();
        });
    }
    // Favorites tab functionality
    const favoritesLink = document.getElementById('favorites-link');
    if (favoritesLink) {
        favoritesLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (!isUserSignedUp) {
                alert('Please sign up to access your favorites!');
                return;
            }
            
            const favorites = getFavorites();
            
            if (favorites.length === 0) {
                alert('No favorite songs yet!');
                return;
            }

            filtered = true;
            filteredSongs = songs.filter(song => favorites.includes(song.title));
            filteredCurrent = 0;
            currentSong = songs.indexOf(filteredSongs[0]);
            
            // Reset shuffle if active
            if (shuffleMode) {
                shuffleOrder = Array.from({length: filteredSongs.length}, (_, i) => i);
                shuffleArray(shuffleOrder);
                shuffleIndex = 0;
            }
            
            updateSong();
            const showAllBtn = document.getElementById('show-all-btn');
            if (showAllBtn) showAllBtn.style.display = 'block';
        });
    }

    // Disliked tab functionality
    const dislikedLink = document.getElementById('disliked-link');
    if (dislikedLink) {
        dislikedLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (!isUserSignedUp) {
                alert('Please sign up to access your disliked songs!');
                return;
            }
            
            const disliked = getDisliked();
            
            if (disliked.length === 0) {
                alert('No disliked songs yet!');
                return;
            }

            filtered = true;
            filteredSongs = songs.filter(song => disliked.includes(song.title));
            filteredCurrent = 0;
            currentSong = songs.indexOf(filteredSongs[0]);
            
            // Reset shuffle if active
            if (shuffleMode) {
                shuffleOrder = Array.from({length: filteredSongs.length}, (_, i) => i);
                shuffleArray(shuffleOrder);
                shuffleIndex = 0;
            }
            
            updateSong();
            const showAllBtn = document.getElementById('show-all-btn');
            if (showAllBtn) showAllBtn.style.display = 'block';
        });
    }

    // Show All Songs button functionality
    const showAllBtn = document.getElementById('show-all-btn');
    if (showAllBtn) {
        showAllBtn.addEventListener('click', function() {
            filtered = false;
            filteredSongs = [];
            currentSong = 0;
            
            // Reset shuffle if active
            if (shuffleMode) {
                shuffleOrder = Array.from({length: songs.length}, (_, i) => i);
                shuffleArray(shuffleOrder);
                shuffleIndex = 0;
            }
            
            updateSong();
            this.style.display = 'none';
        });
    }

    // Update playNext and playPrev for filtered lists
    window.playNext = function() {
        if (repeatMode) {
            if (audio) {
                audio.currentTime = 0;
                audio.play();
            }
            return;
        }

        const songList = filtered ? filteredSongs : songs;
        let nextIndex;

        if (shuffleMode) {
            shuffleIndex = (shuffleIndex + 1) % shuffleOrder.length;
            if (filtered) {
                filteredCurrent = shuffleOrder[shuffleIndex];
                currentSong = songs.indexOf(filteredSongs[filteredCurrent]);
            } else {
                currentSong = shuffleOrder[shuffleIndex];
            }
        } else {
            if (filtered) {
                filteredCurrent = (filteredCurrent + 1) % filteredSongs.length;
                currentSong = songs.indexOf(filteredSongs[filteredCurrent]);
            } else {
                currentSong = (currentSong + 1) % songs.length;
            }
        }

        updateSong();
        if (isPlaying && audio) audio.play();
    };

    window.playPrev = function() {
        if (repeatMode) {
            if (audio) {
                audio.currentTime = 0;
                audio.play();
            }
            return;
        }

        const songList = filtered ? filteredSongs : songs;
        let prevIndex;

        if (shuffleMode) {
            shuffleIndex = (shuffleIndex - 1 + shuffleOrder.length) % shuffleOrder.length;
            if (filtered) {
                filteredCurrent = shuffleOrder[shuffleIndex];
                currentSong = songs.indexOf(filteredSongs[filteredCurrent]);
            } else {
                currentSong = shuffleOrder[shuffleIndex];
            }
        } else {
            if (filtered) {
                filteredCurrent = (filteredCurrent - 1 + filteredSongs.length) % filteredSongs.length;
                currentSong = songs.indexOf(filteredSongs[filteredCurrent]);
            } else {
                currentSong = (currentSong - 1 + songs.length) % songs.length;
            }
        }

        updateSong();
        if (isPlaying && audio) audio.play();
    };
});

// Profile Card utility functions (moved from HTML)
function injectProfileCardCSS() {
    if (!document.getElementById('profile-card-style')) {
        const profileCardCSS = `
:root {
  --pointer-x: 50%;
  --pointer-y: 50%;
  --pointer-from-center: 0;
  --pointer-from-top: 0.5;
  --pointer-from-left: 0.5;
  --card-opacity: 0;
  --rotate-x: 0deg;
  --rotate-y: 0deg;
  --background-x: 50%;
  --background-y: 50%;
  --grain: none;
  --icon: none;
  --behind-gradient: none;
  --inner-gradient: none;
  --sunpillar-1: hsl(2, 100%, 73%);
  --sunpillar-2: hsl(53, 100%, 69%);
  --sunpillar-3: hsl(93, 100%, 69%);
  --sunpillar-4: hsl(176, 100%, 76%);
  --sunpillar-5: hsl(228, 100%, 74%);
  --sunpillar-6: hsl(283, 100%, 73%);
  --sunpillar-clr-1: var(--sunpillar-1);
  --sunpillar-clr-2: var(--sunpillar-2);
  --sunpillar-clr-3: var(--sunpillar-3);
  --sunpillar-clr-4: var(--sunpillar-4);
  --sunpillar-clr-5: var(--sunpillar-5);
  --sunpillar-clr-6: var(--sunpillar-6);
  --card-radius: 30px;
}
.pc-card-wrapper {
  perspective: 500px;
  transform: translate3d(0, 0, 0.1px);
  position: relative;
  touch-action: none;
}
.pc-card-wrapper::before {
  content: '';
  position: absolute;
  inset: -10px;
  background: inherit;
  background-position: inherit;
  border-radius: inherit;
  transition: all 0.5s ease;
  filter: contrast(2) saturate(2) blur(36px);
  transform: scale(0.8) translate3d(0, 0, 0.1px);
  background-size: 100% 100%;
  background-image: var(--behind-gradient);
}
.pc-card-wrapper:hover,
.pc-card-wrapper.active {
  --card-opacity: 1;
}
.pc-card-wrapper:hover::before,
.pc-card-wrapper.active::before {
  filter: contrast(1) saturate(2) blur(40px) opacity(1);
  transform: scale(0.9) translate3d(0, 0, 0.1px);
}
.pc-card {
  height: 540px;
  max-height: 700px;
  display: grid;
  aspect-ratio: 0.718;
  border-radius: var(--card-radius);
  position: relative;
  background-blend-mode: color-dodge, normal, normal, normal;
  animation: glow-bg 12s linear infinite;
  box-shadow: rgba(0, 0, 0, 0.8) calc((var(--pointer-from-left) * 10px) - 3px) calc((var(--pointer-from-top) * 20px) - 6px) 20px -5px;
  transition: transform 1s ease;
  transform: translate3d(0, 0, 0.1px) rotateX(0deg) rotateY(0deg);
  background-size: 100% 100%;
  background-position: 0 0, 0 0, 50% 50%, 0 0;
  background-image: radial-gradient(farthest-side circle at var(--pointer-x) var(--pointer-y), hsla(266, 100%, 90%, var(--card-opacity)) 4%, hsla(266, 50%, 80%, calc(var(--card-opacity) * 0.75)) 10%, hsla(266, 25%, 70%, calc(var(--card-opacity) * 0.5)) 50%, hsla(266, 0%, 60%, 0) 100%), radial-gradient(35% 52% at 55% 20%, #00ffaac4 0%, #073aff00 100%), radial-gradient(100% 100% at 50% 50%, #00c1ffff 1%, #073aff00 76%), conic-gradient(from 124deg at 50% 50%, #c137ffff 0%, #07c6ffff 40%, #07c6ffff 60%, #c137ffff 100%);
  overflow: hidden;
}
.pc-card:hover,
.pc-card.active {
  transition: none;
  transform: translate3d(0, 0, 0.1px) rotateX(var(--rotate-y)) rotateY(var(--rotate-x));
}
.pc-card * {
  display: grid;
  grid-area: 1/-1;
  border-radius: var(--card-radius);
  transform: translate3d(0, 0, 0.1px);
  pointer-events: none;
}
.pc-inside {
  inset: 1px;
  position: absolute;
  background-image: linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%);
  background-color: rgba(0, 0, 0, 0.9);
  transform: translate3d(0, 0, 0.01px);
}
.pc-shine {
  transition: filter 0.6s ease;
  filter: brightness(0.66) contrast(1.33) saturate(0.33) opacity(0.5);
  animation: holo-bg 18s linear infinite;
  mix-blend-mode: color-dodge;
}
.pc-glare {
  transform: translate3d(0, 0, 1.1px);
  overflow: hidden;
  background-image: radial-gradient(farthest-corner circle at var(--pointer-x) var(--pointer-y), hsl(248, 25%, 80%) 12%, hsla(207, 40%, 30%, 0.8) 90%);
  mix-blend-mode: overlay;
  filter: brightness(0.8) contrast(1.2);
  z-index: 4;
}
.pc-avatar-content {
  mix-blend-mode: screen;
  overflow: hidden;
}
.pc-avatar-content .avatar {
  width: 100%;
  position: absolute;
  left: 50%;
  transform: translateX(-50%) scale(1);
  bottom: 2px;
  opacity: calc(1.75 - var(--pointer-from-center));
}
.pc-user-info {
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 12px 14px;
  pointer-events: auto;
}
.pc-user-details {
  display: flex;
  align-items: center;
  gap: 12px;
}
.pc-mini-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}
.pc-mini-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}
.pc-user-text {
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  gap: 6px;
}
.pc-handle {
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1;
}
.pc-status {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1;
}
.pc-contact-btn {
  border: 1px solid rgba(120,120,120,0.25);
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  background: rgba(180,180,180,0.18);
  cursor: pointer;
  transition: all 0.2s;
  pointer-events: auto;
  box-shadow: 0 2px 8px 0 rgba(0,0,0,0.08);
  backdrop-filter: blur(10px);
  letter-spacing: 0.5px;
}
.pc-contact-btn:hover {
  border-color: #888;
  background: rgba(120,120,120,0.25);
  color: #fff;
}
.pc-content {
  max-height: 100%;
  overflow: hidden;
  text-align: center;
  position: relative;
  transform: translate3d(calc(var(--pointer-from-left) * -6px + 3px), calc(var(--pointer-from-top) * -6px + 3px), 0.1px) !important;
  z-index: 5;
  mix-blend-mode: luminosity;
}
.pc-details {
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 90px;
}
.pc-details h3 {
  font-weight: 700;
  margin: 0;
  font-size: 2.2rem;
  background-image: linear-gradient(to bottom, #fff, #6f6fbe);
  -webkit-text-fill-color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
  z-index: 10;
  position: static;
  padding-bottom: 0.2em;
}
.pc-details p {
  font-weight: 600;
  font-size: 1.1rem;
  margin: 0;
  background-image: linear-gradient(to bottom, #fff, #4a4ac0);
  -webkit-text-fill-color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  text-align: center;
  margin-top: 0.2em;
}
.pc-card {
  position: relative;
  overflow: hidden;
}
.pc-card::after {
  content: '';
  position: absolute;
  top: 0; left: -75%;
  width: 50%; height: 100%;
  background: linear-gradient(120deg, rgba(255,255,255,0.0) 0%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.0) 100%);
  transform: skewX(-20deg);
  pointer-events: none;
  transition: left 0.5s cubic-bezier(.4,2,.6,1);
}
.pc-card:hover::after {
  left: 120%;
  transition: left 0.7s cubic-bezier(.4,2,.6,1);
}
`;
        const style = document.createElement('style');
        style.id = 'profile-card-style';
        style.textContent = profileCardCSS;
        document.head.appendChild(style);
    }
}

function createProfileCardHTML() {
    return `
      <div class="pc-card-wrapper" style="margin:auto;">
        <section class="pc-card">
          <div class="pc-inside">
            <div class="pc-shine"></div>
            <div class="pc-glare"></div>
            <div class="pc-content pc-avatar-content">
              <img class="avatar" src="DB.jpg" alt="Daniel A. al-Bazzal avatar" loading="lazy" />
              <div class="pc-user-info">
                <div class="pc-user-details">
                  <div class="pc-mini-avatar">
                    <img src="Samurailogo.jpg" alt="Daniel A. al-Bazzal mini avatar" loading="lazy" />
                  </div>
                  <div class="pc-user-text">
                    <div class="pc-handle">@D.B</div>
                    <div class="pc-status">Online</div>
                  </div>
                </div>
                <button class="pc-contact-btn" type="button" aria-label="Contact Daniel A. al-Bazzal">Contact Me</button>
              </div>
            </div>
            <div class="pc-content">
              <div class="pc-details">
                <h3>Daniel A. al-Bazzal</h3>
                <p>Software Engineer</p>
              </div>
            </div>
          </div>
        </section>
      </div>
      `;
}

// Contact button functionality
function showContactInfo() {
  const contactModal = document.getElementById('contact-modal');
  if (contactModal) {
    // Update the contact modal content with the requested information
    contactModal.innerHTML = `
      <div style="background:#23234a; color:#fff; border-radius:18px; box-shadow:0 8px 48px 0 rgba(0,0,0,0.45); padding:40px 32px 32px 32px; min-width:320px; max-width:90vw; display:flex; flex-direction:column; align-items:center; position:relative;">
        <h2>Contact Information</h2>
        <p style="margin:8px 0;"><strong>Email:</strong> <a href="mailto:bazzaldaniel77@gmail.com" style="color:#a18cd1;">bazzaldaniel77@gmail.com</a></p>
        <p style="margin:8px 0;"><strong>Phone:</strong> <a href="tel:+96170402982" style="color:#a18cd1;">+961 70 402 982</a></p>
        <p style="margin:8px 0;"><strong>Address:</strong> Hamra, Beirut, Lebanon</p>
        <button id="close-contact-modal" style="background:none;border:none;color:#fff;font-size:2rem;position:absolute;top:18px;right:32px;cursor:pointer;">&times;</button>
      </div>
    `;
    
    // Add close functionality
    const closeBtn = contactModal.querySelector('#close-contact-modal');
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        contactModal.style.display = 'none';
      });
      
      contactModal.addEventListener('click', function(e) {
        if (e.target === contactModal) {
          contactModal.style.display = 'none';
        }
      });
    }
    
    contactModal.style.display = 'flex';
  }
}

function addProfileCardTilt(cardWrapper) {
    const card = cardWrapper.querySelector('.pc-card');
    const wrap = cardWrapper;

    function clamp(value, min = 0, max = 100) {
        return Math.min(Math.max(value, min), max);
    }
    function round(value, precision = 3) {
        return parseFloat(value.toFixed(precision));
    }
    function adjust(value, fromMin, fromMax, toMin, toMax) {
        return round(toMin + ((toMax - toMin) * (value - fromMin)) / (fromMax - fromMin));
    }
    function easeInOutCubic(x) {
        return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    }

    let rafId = null;

    function updateCardTransform(offsetX, offsetY) {
        const width = card.clientWidth;
        const height = card.clientHeight;
        const percentX = clamp((100 / width) * offsetX);
        const percentY = clamp((100 / height) * offsetY);
        const centerX = percentX - 50;
        const centerY = percentY - 50;
        const properties = {
            "--pointer-x": `${percentX}%`,
            "--pointer-y": `${percentY}%`,
            "--background-x": `${adjust(percentX, 0, 100, 35, 65)}%`,
            "--background-y": `${adjust(percentY, 0, 100, 35, 65)}%`,
            "--pointer-from-center": `${clamp(Math.hypot(percentY - 50, percentX - 50) / 50, 0, 1)}`,
            "--pointer-from-top": `${percentY / 100}`,
            "--pointer-from-left": `${percentX / 100}`,
            "--rotate-x": `${round(-(centerX / 5))}deg`,
            "--rotate-y": `${round(centerY / 4)}deg`,
        };
        Object.entries(properties).forEach(([property, value]) => {
            wrap.style.setProperty(property, value);
        });
    }

    function createSmoothAnimation(duration, startX, startY) {
        const startTime = performance.now();
        const targetX = wrap.clientWidth / 2;
        const targetY = wrap.clientHeight / 2;
        function animationLoop(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = clamp(elapsed / duration);
            const easedProgress = easeInOutCubic(progress);
            const currentX = adjust(easedProgress, 0, 1, startX, targetX);
            const currentY = adjust(easedProgress, 0, 1, startY, targetY);
            updateCardTransform(currentX, currentY);
            if (progress < 1) {
                rafId = requestAnimationFrame(animationLoop);
            }
        }
        rafId = requestAnimationFrame(animationLoop);
    }

    card.addEventListener("pointerenter", function () {
        if (rafId) cancelAnimationFrame(rafId);
        wrap.classList.add("active");
        card.classList.add("active");
    });
    card.addEventListener("pointermove", function (event) {
        const rect = card.getBoundingClientRect();
        updateCardTransform(event.clientX - rect.left, event.clientY - rect.top);
    });
    card.addEventListener("pointerleave", function (event) {
        createSmoothAnimation(600, event.offsetX, event.offsetY);
        wrap.classList.remove("active");
        card.classList.remove("active");
    });

    // Initial animation
    const initialX = wrap.clientWidth - 70;
    const initialY = 60;
    updateCardTransform(initialX, initialY);
    createSmoothAnimation(1500, initialX, initialY);
}

// User authentication functions
function checkUserSignUp() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        isUserSignedUp = true;
        updateUIForSignedUser();
    } else {
        isUserSignedUp = false;
        updateUIForGuestUser();
    }
    return isUserSignedUp;
}

function signUpUser(name, email, password) {
    // Basic validation
    if (!name.trim() || !email.trim() || !password.trim()) {
        return { success: false, message: 'All fields are required!' };
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        return { success: false, message: 'Please enter a valid email address!' };
    }
    
    if (password.length < 6) {
        return { success: false, message: 'Password must be at least 6 characters long!' };
    }
    
    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const existingUser = existingUsers.find(user => user.email === email);
    
    if (existingUser) {
        return { 
            success: false, 
            message: 'User with this email already exists!', 
            showSignIn: true,
            existingUser: existingUser
        };
    }
    
    // Create new user
    const newUser = {
        name: name.trim(),
        email: email.trim(),
        password: password, // In a real app, this would be hashed
        signUpDate: new Date().toISOString()
    };
    
    // Save to registered users
    existingUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
    
    // Set as current user
    currentUser = newUser;
    isUserSignedUp = true;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    updateUIForSignedUser();
    
    return { success: true, message: 'Sign up successful! Welcome to Random Songs!' };
}

function signInUser(email, password) {
    // Basic validation
    if (!email.trim() || !password.trim()) {
        return { success: false, message: 'Email and password are required!' };
    }
    
    // Find user
    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
    const user = existingUsers.find(u => u.email === email.trim());
    
    if (!user) {
        return { success: false, message: 'No account found with this email address!' };
    }
    
    if (user.password !== password) {
        return { success: false, message: 'Incorrect password!' };
    }
    
    // Sign in user
    currentUser = user;
    isUserSignedUp = true;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    updateUIForSignedUser();
    
    return { success: true, message: `Welcome back, ${user.name.split(' ')[0]}!` };
}

function signOutUser() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    isUserSignedUp = false;
    updateUIForGuestUser();
    
    // Reset to all songs view if in filtered view
    if (filtered) {
        filtered = false;
        filteredSongs = [];
        currentSong = 0;
        updateSong();
        const showAllBtn = document.getElementById('show-all-btn');
        if (showAllBtn) showAllBtn.style.display = 'none';
    }
}

function updateUIForSignedUser() {
    // Update sign up button to show user name or sign out option
    const signUpLink = document.querySelector('a[href="#signup"]');
    if (signUpLink && currentUser) {
        signUpLink.textContent = `Hi, ${currentUser.name.split(' ')[0]}`;
        signUpLink.href = '#profile';
        signUpLink.onclick = function(e) {
            e.preventDefault();
            if (confirm('Do you want to sign out?')) {
                signOutUser();
            }
        };
    }
    
    // Enable favorites and disliked links
    const favoritesLink = document.getElementById('favorites-link');
    const dislikedLink = document.getElementById('disliked-link');
    
    if (favoritesLink) {
        favoritesLink.style.opacity = '1';
        favoritesLink.style.pointerEvents = 'auto';
        favoritesLink.style.cursor = 'pointer';
    }
    
    if (dislikedLink) {
        dislikedLink.style.opacity = '1';
        dislikedLink.style.pointerEvents = 'auto';
        dislikedLink.style.cursor = 'pointer';
    }
}

function updateUIForGuestUser() {
    // Reset sign up button
    const signUpLink = document.querySelector('a[href="#signup"], a[href="#profile"]');
    if (signUpLink) {
        signUpLink.textContent = 'Sign up';
        signUpLink.href = '#signup';
        signUpLink.onclick = null;
    }
    
    // Disable favorites and disliked links
    const favoritesLink = document.getElementById('favorites-link');
    const dislikedLink = document.getElementById('disliked-link');
    
    if (favoritesLink) {
        favoritesLink.style.opacity = '0.5';
        favoritesLink.style.pointerEvents = 'none';
        favoritesLink.style.cursor = 'not-allowed';
    }
    
    if (dislikedLink) {
        dislikedLink.style.opacity = '0.5';
        dislikedLink.style.pointerEvents = 'none';
        dislikedLink.style.cursor = 'not-allowed';
    }
}

// Helper function to get user-specific favorites
function getUserFavorites() {
    if (!isUserSignedUp || !currentUser) return [];
    const userKey = `favorites_${currentUser.email}`;
    const favs = localStorage.getItem(userKey);
    return favs ? JSON.parse(favs) : [];
}

function setUserFavorites(favs) {
    if (!isUserSignedUp || !currentUser) return;
    const userKey = `favorites_${currentUser.email}`;
    localStorage.setItem(userKey, JSON.stringify(favs));
}

// Helper function to get user-specific dislikes
function getUserDisliked() {
    if (!isUserSignedUp || !currentUser) return [];
    const userKey = `disliked_${currentUser.email}`;
    const disliked = localStorage.getItem(userKey);
    return disliked ? JSON.parse(disliked) : [];
}

function setUserDisliked(disliked) {
    if (!isUserSignedUp || !currentUser) return;
    const userKey = `disliked_${currentUser.email}`;
    localStorage.setItem(userKey, JSON.stringify(disliked));
}

// Helper function to get/set favorites
function getFavorites() {
    return getUserFavorites();
}

function setFavorites(favs) {
    setUserFavorites(favs);
}

// Helper function to get/set disliked
function getDisliked() {
    return getUserDisliked();
}

function setDisliked(disliked) {
    setUserDisliked(disliked);
}

// Update UI functions
function updateHeartBtnUI() {
    const heartIcon = document.getElementById('heart-icon');
    const heartBtn = document.getElementById('heart-btn');
    const likePathSidebar = document.getElementById('like-path-sidebar');
    const likeBtnSidebar = document.getElementById('like-btn-sidebar');
    
    if (!heartIcon || !heartBtn) return;

    const isFavorite = getFavorites().includes(songs[currentSong].title);
    
    // Update player controls heart button
    heartBtn.classList.toggle('favorite-active', isFavorite);
    heartIcon.innerHTML = isFavorite 
        ? '<path d="M12 21s-6-4.35-9-8.5C-1.5 7.5 3.5 3 7.5 6.5c2.5 2.25 4.5 2.25 7 0C20.5 3 25.5 7.5 21 12.5c-3 4.15-9 8.5-9 8.5z" fill="#f857a6" stroke="#f857a6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<path d="M12 21s-6-4.35-9-8.5C-1.5 7.5 3.5 3 7.5 6.5c2.5 2.25 4.5 2.25 7 0C20.5 3 25.5 7.5 21 12.5c-3 4.15-9 8.5-9 8.5z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
    
    // Update sidebar like button
    if (likePathSidebar) {
        likePathSidebar.setAttribute('fill', isFavorite ? '#f857a6' : 'none');
        likePathSidebar.setAttribute('stroke', isFavorite ? '#f857a6' : '#fff');
        // Also update the stroke-width to maintain visibility
        likePathSidebar.setAttribute('stroke-width', '2.2');
    }
    
    if (likeBtnSidebar) {
        likeBtnSidebar.classList.toggle('favorite-active', isFavorite);
    }
}

function updateDislikeBtnUI() {
    const dislikeIcon = document.getElementById('dislike-icon');
    const dislikeBtn = document.getElementById('dislike-btn');
    const dislikePathSidebar = document.getElementById('dislike-path-sidebar');
    const dislikeBtnSidebar = document.getElementById('dislike-btn-sidebar');
    
    if (!dislikeIcon || !dislikeBtn) return;

    const isDisliked = getDisliked().includes(songs[currentSong].title);
    
    // Update player controls dislike button
    dislikeBtn.classList.toggle('dislike-active', isDisliked);
    dislikeIcon.innerHTML = isDisliked
        ? '<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 0-2.33 2H17" fill="#ff5858" stroke="#ff5858" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 0-2.33 2H17" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
    
    // Update sidebar dislike button
    if (dislikePathSidebar) {
        dislikePathSidebar.setAttribute('fill', isDisliked ? '#ff5858' : 'none');
        dislikePathSidebar.setAttribute('stroke', isDisliked ? '#ff5858' : '#fff');
        // Also update the stroke-width to maintain visibility
        dislikePathSidebar.setAttribute('stroke-width', '2.2');
    }
    
    if (dislikeBtnSidebar) {
        dislikeBtnSidebar.classList.toggle('dislike-active', isDisliked);
    }
}

// Add tilt effect to album covers
function addTiltEffect(element) {
  if (!element) return;
  
  const inner = element.querySelector('.tilted-card-inner');
  if (!inner) return;
  
  function clamp(value, min = 0, max = 100) {
    return Math.min(Math.max(value, min), max);
  }
  
  function round(value, precision = 3) {
    return parseFloat(value.toFixed(precision));
  }
  
  function adjust(value, fromMin, fromMax, toMin, toMax) {
    return round(toMin + ((toMax - toMin) * (value - fromMin)) / (fromMax - fromMin));
  }
  
  function handleMouseMove(e) {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const width = rect.width;
    const height = rect.height;
    
    const percentX = clamp((100 / width) * x);
    const percentY = clamp((100 / height) * y);
    
    const centerX = percentX - 50;
    const centerY = percentY - 50;
    
    const rotateY = round(centerX / 10); // Reduced sensitivity
    const rotateX = round(-centerY / 10); // Inverted for natural feel
    
    inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0px)`;
  }
  
  function handleMouseEnter() {
    element.style.zIndex = '10';
  }
  
  function handleMouseLeave(e) {
    inner.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    element.style.zIndex = '1';
  }
  
  // Add event listeners
  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseenter', handleMouseEnter);
  element.addEventListener('mouseleave', handleMouseLeave);
}

// Apply tilt effect to all album covers
function initializeAlbumCoverTilt() {
  // Apply to current, previous, and next album covers
  const currentCard = document.getElementById('tilted-card');
  const prevCard = document.getElementById('prev-tilted-card');
  const nextCard = document.getElementById('next-tilted-card');
  
  addTiltEffect(currentCard);
  addTiltEffect(prevCard);
  addTiltEffect(nextCard);
}

// Update song function modification
const originalUpdateSong = updateSong;
window.updateSong = function() {
    if (typeof originalUpdateSong === 'function') {
        originalUpdateSong.apply(this, arguments);
    }
    updateHeartBtnUI();
    updateDislikeBtnUI();
    
    // Reinitialize tilt effects after updating the song
    setTimeout(initializeAlbumCoverTilt, 100);
};