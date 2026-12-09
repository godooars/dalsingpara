// ============================================================
//  After editing, also change the v=... number on the data.js line in index.html so phones load the new text.
//  EDIT THIS FILE TO UPDATE THE PAGE. One line = one change.
//  Keep the quotes " " and the comma at the end of each line.
// ============================================================
const SITE = {
  name: "Dalsingpara T.G. Primary School",
  hindi: "75 वर्षों की ज्ञान यात्रा",
  since: "Estd. 1951",
  place: "Dalsingpara Tea Garden, Kalchini, Alipurduar, West Bengal 735208",
  heroImage: "img/book/hero.jpg",

  // LATEST NOTICE (top of page). show: false hides it.
  // eventDate drives the live countdown (Indian time).
  notice: {
    show: true,
    title: "Platinum Jubilee Celebration",
    text: "Saturday, 12 December 2026 · 10 AM. Everyone is welcome.",
    eventDate: "2026-12-12T10:00:00+05:30",
  },

  intro:
    "In 1949 a tea-garden village with no school decided its children deserved one. Elders met, a teacher was found far away in Shillong, and villagers built the first classroom with their own hands. Seventy-five years later the school still stands, and the story belongs to everyone who learned here.",

  stats: [
    ["1949", "First lessons"],
    ["1951", "Govt. approval"],
    ["75", "Years of learning"],
  ],

  // THE STORY: chapters shown with paintings. [year, title, text, image]
  story: [
    ["1939–45", "Far from home", "During the Second World War, young men from these hills served far from home. Two of them were friends: Harka Singh Limbu and Motilal Tamang.", "img/book/01_war.jpg"],
    ["1946", "Coming home", "When the war ended they came back to the hills. Motilal returned to Shillong. Harka Singh Limbu lived in Dalsingpara.", "img/book/03_home.jpg"],
    ["1949", "A village without a school", "Life in Dalsingpara revolved around the tea bushes. There was no school, and almost nobody could read or write.", "img/book/04_village.jpg"],
    ["1949", "The elders meet", "The elders of Dalsingpara and Chhetri Line met to open a centre of learning. The first need was a good teacher. Harka Singh Limbu said he knew one, an old friend in Shillong, and offered to bring him.", "img/book/05_elders.jpg"],
    ["1949", "The journey to Shillong", "With the village's blessing, Harka Singh Limbu set out and travelled to Shillong by bus.", "img/book/07_bus.jpg"],
    ["1949", "Two friends meet again", "In Shillong he met Motilal Tamang, who had passed his Matriculation in First Division in 1938. Motilal did not refuse.", "img/book/08_shillong.jpg"],
    ["1949", "The teacher arrives", "Three days later Motilal Tamang arrived with his wife, their 2-year-old daughter and 3-month-old son. He never went back. Dalsingpara became his home for life.", "img/book/09_arrival.jpg"],
    ["1949", "Built by the village", "The villagers gathered thatch, posts and bamboo and built a small shelter with their own hands.", "img/book/11_build.jpg"],
    ["1949", "First lessons", "Children sat on mats and learned their first letters. Slowly the number of students grew.", "img/book/10_lessons.jpg"],
    ["1951", "A real school", "The Tea Garden Management built a bigger building and took care of the teachers. In 1951 the District Primary School Board approved Dalsingpara T.G. Primary School, and its four teachers became government teachers.", "img/book/12_school.jpg"],
    ["1953–74", "Lanterns, music and plays", "With no electricity and no microphone, Motilal wrote and staged plays such as Sarala (1953), Punarmilan (1955), Sangram (1956), Aadhunik Ramayan (1959), Kartavya (1961) and Chance (1974).", "img/book/13_play.jpg"],
    ["1958", "Sree Ganesh School", "Motilal Tamang founded Sree Ganesh School on the same premises, and trained the young in football, sports, discipline and good manners. Today it is Sree Ganesh High School.", "img/book/14_football.jpg"],
    ["1980", "A father's place, a son's duty", "Motilal Tamang passed away on 20 June 1980. In 1981 his son Dawa Moktan (Tamang) took his place as teacher and served the school for 36 years.", "img/book/15_chair.jpg"],
    ["1996", "A new ground", "On 13 November 1996 the school moved to the Dalsingpara Durga Mandap ground, with help from the Tea Garden Management, the traders' committee and the Ganesh Vidyalaya Committee.", "img/book/16_move.jpg"],
  ],

  // FOUNDERS: [name, line, photo]
  // Painting of the two founders made for the film
  foundersPainting: "img/book/chars.jpg",

  founders: [
    ["Late Harka Singh Limbu", "(Ekhaten Limbu) · Brought the teacher from Shillong", "img/people/harka.jpg"],
    ["Late Motilal Tamang", "First teacher · 1949–1980", "img/people/motilal.jpg"],
  ],
  founderMembers: [
    ["Late Bada Munshi Sarvajit Rana", "img/people/sarvajit.jpg"],
    ["Late Chota Munshi Rajman Rana", "img/people/rajman.jpg"],
    ["Late Dil Bahadur Rana", "img/people/dilbahadur.jpg"],
  ],
  supporters: [
    "Arimardan Rai", "Devilal Chhetri", "Kancha Moktan (Gadi Chaprasi)", "Tarabir Ale",
    "Ambarsing Rana", "Dutta Sing Sanyasi", "Abhinarayan Pradhan", "Dal Bahadur Sanyasi",
    "Kancha Giri", "Mahabir Rathi", "Ramashankar Jaiswal", "Raghunath Sharma",
  ],

  firstTeachers: [
    ["Late Motilal Tamang", "1951–1980"],
    ["Late Babulal Oraon", "1951–1974"],
    ["Late Sushil Bara", "1951–1982"],
    ["Late N.N. Dutta", "1951–1985"],
  ],

  today: "Today the head teacher is Shri Rajesh Jha, with four assistant teachers. Children get free books, uniforms and a daily mid-day meal.",

  // PHOTOS: [file, caption]
  photosToday: [
    ["img/today1.jpg", "Students on the school ground"],
    ["img/school.jpg", "The school today"],
    ["img/today2.jpg", "Classrooms"],
    ["img/today3.jpg", "Classrooms"],
    ["img/today4.jpg", "School ground"],
    ["img/today5.jpg", "Classrooms"],
    ["img/today6.jpg", "School entrance"],
  ],
  photosOld: [
    ["img/old6.jpg", "Old memories"], ["img/old7.jpg", "Old memories"], ["img/old1.jpg", "Old memories"],
    ["img/old2.jpg", "Old memories"], ["img/old3.jpg", "Old memories"], ["img/old4.jpg", "Old memories"],
    ["img/old5.jpg", "Old memories"], ["img/old8.jpg", "Old memories"], ["img/old9.jpg", "Old memories"],
  ],

  inMemory: [
    ["Late Indrakumar Lama", "Former student and teacher, 1987–2004"],
    ["Late Lakshman Sahu", "Teacher, 2006–2023"],
    ["Late Anubha Dutta", "Teacher for 24 years"],
  ],

  // VIDEO: paste the YouTube link when the jubilee film is uploaded.
  videoYouTube: "",

  // LOCATION: paste the Google Maps share link of the school.
  mapLink: "",
  mapSearch: "Dalsingpara T.G. Primary School, Kalchini, Alipurduar",

  // CONTACT: digits with country code, e.g. "919800000000"
  phone: "",
  whatsapp: "",
  email: "",

  credit: "Made with love by goDooars",
};
