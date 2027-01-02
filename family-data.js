/* ============================================================================
   PATEL & CHACKO FAMILY TREE — SINGLE SOURCE OF TRUTH DATA
   ----------------------------------------------------------------------------
   Person fields:
     first      : First name
     middle     : Optional middle name (hidden on overviews, shown in profiles)
     last       : Optional last name
     branch     : "immediate" | "ansuya" | "dinesh" | "annamma" | "cherian"
     sex        : "M" | "F" | "TBD" (defaults to "TBD" if omitted)
     born       : Optional "YYYY", "YYYY-MM", or "YYYY-MM-DD" (trailing "?" if approx)
     birthPlace : Optional place of birth (city / state / country)
     residence  : Optional current residence (city / state / country)
     passed     : Optional true if deceased
     died       : Optional year/age string (e.g. "2012" or "age 72")
     maidenName : Optional maiden name
     note       : Optional notes
     ph         : true for unknown ancestor placeholders

   Note: Anita Patel (Nikhil's mom)'s extended family is intentionally excluded.
============================================================================ */

const PEOPLE = {
  // ---- Patel · Ansuya's ancestors & siblings ----
  jadav:    { first: "Jadavbhai", last: "Patel", branch: "ansuya", sex: "M" },
  narottam: { first: "Narottamdasbhai", last: "Patel", branch: "ansuya", sex: "M" },
  hetta:    { first: "Hettaben", last: "Patel", branch: "ansuya", sex: "F" },
  mathur:   { first: "Mathurbhai", last: "Patel", branch: "ansuya", sex: "M" },
  maniben:  { first: "Maniben", last: "Patel", branch: "ansuya", sex: "F" },
  ranchhod: { first: "Ranchhod", last: "Patel", branch: "ansuya", sex: "M" },

  ansuya:   { first: "Ansuya", last: "Patel", born: "1946-11-26", branch: "ansuya", sex: "F" },
  dinesh:   { first: "Dinesh", last: "Patel", born: "1940-04-13", branch: "dinesh", sex: "M", passed: true, died: "age 72", note: "Full name Dineshchandra." },
  saroj:    { first: "Sarojben", last: "Patel", branch: "ansuya", sex: "F" },
  pravin:   { first: "Pravinbhai", last: "Patel", branch: "ansuya", sex: "M" },
  savita:   { first: "Savitaben", last: "Patel", branch: "ansuya", sex: "F" },
  dahya:    { first: "Dahyabhai", last: "Patel", branch: "ansuya", sex: "M" },
  kashi:    { first: "Kashiben", last: "Patel", branch: "ansuya", sex: "F" },
  chhota:   { first: "Chhotabhai", last: "Patel", branch: "ansuya", sex: "M" },
  lila:     { first: "Lilaben", last: "Patel", branch: "ansuya", sex: "F" },
  manu:     { first: "Manubhai", last: "Patel", branch: "ansuya", sex: "M" },

  // ---- Immediate Family ----
  rajesh1:  { first: "Rajeshbhai", middle: "Dineshchandra", last: "Patel", born: "1970-01-02", branch: "immediate", sex: "M" },
  anitaP:   { first: "Anita", last: "Patel", born: "1971-05-07", branch: "immediate", sex: "F", note: "Her extended family is excluded from this tree." },
  nayan:    { first: "Nayankumar", middle: "Dineshchandra", last: "Patel", born: "1968-06-10", branch: "immediate", sex: "M" },
  anita:    { first: "Anita", last: "Patel", born: "1969-11-30", branch: "immediate", sex: "F", maidenName: "Chacko" },
  amit:     { first: "Amitabh", middle: "Dineshchandra", last: "Patel", born: "1979-10-06", branch: "immediate", sex: "M" },
  deepali:  { first: "Deepali", last: "Brahmbatt-Patel", branch: "immediate", sex: "F" },

  nikhil1:  { first: "Nikhil", last: "Patel", branch: "immediate", sex: "M" },
  sanam:    { first: "Sanam", last: "Patel", branch: "immediate", sex: "TBD" },
  sonia:    { first: "Sonia", last: "Patel", born: "2000", branch: "immediate", sex: "F" },
  kareena:  { first: "Kareena", last: "Patel", born: "2001-11", branch: "immediate", sex: "F" },
  krishan:  { first: "Krishan", last: "Patel", branch: "immediate", sex: "M" },
  aryana:   { first: "Aryanna", last: "Patel", branch: "immediate", sex: "F", note: "Also spelled Aryana." },

  // ---- Patel · Ansuya's extended descendants ----
  ashit:    { first: "Ashit", last: "Patel", branch: "ansuya", sex: "M" },
  binal:    { first: "Binal", last: "Patel", branch: "ansuya", sex: "F" },
  rajesh2:  { first: "Rajesh", middle: "P.", last: "Patel", branch: "ansuya", sex: "M" },
  hiral:    { first: "Hiral", last: "Patel", branch: "ansuya", sex: "F" },
  mina:     { first: "Mina", branch: "ansuya", sex: "F" },
  expired:  { first: "?", ph: true, branch: "ansuya", sex: "TBD" },
  vasant:   { first: "Vasant", branch: "ansuya", sex: "M" },
  kokila:   { first: "Kokila", branch: "ansuya", sex: "F" },
  suresh:   { first: "Suresh", branch: "ansuya", sex: "M" },
  kanu:     { first: "Kanu", branch: "ansuya", sex: "M" },
  jagdish:  { first: "Jagdish", branch: "ansuya", sex: "M" },
  wife:     { first: "?", ph: true, branch: "ansuya", sex: "F" },
  falguni:  { first: "Falguni", last: "Patel", branch: "ansuya", sex: "F" },
  nikhil2:  { first: "Nikhil", last: "Patel", branch: "ansuya", sex: "M" },
  deepak:   { first: "Deepak", last: "Patel", branch: "ansuya", sex: "M" },
  neha:     { first: "Neha", last: "Patel", branch: "ansuya", sex: "F" },

  aryan:    { first: "Aryan", last: "Patel", branch: "ansuya", sex: "M" },
  ayush:    { first: "Ayush", last: "Patel", branch: "ansuya", sex: "M" },
  ruhi:     { first: "Ruhi", last: "Patel", branch: "ansuya", sex: "F" },
  rahul:    { first: "Rahul", last: "Patel", branch: "ansuya", sex: "M" },
  yogesh:   { first: "Yogesh", branch: "ansuya", sex: "M" },
  son:      { first: "?", ph: true, branch: "ansuya", sex: "M" },
  mira:     { first: "Mira", last: "Patel", branch: "ansuya", sex: "F" },
  hemansu:  { first: "Hemansu", last: "Patel", branch: "ansuya", sex: "M" },
  shiv:     { first: "Shiv", last: "Patel", branch: "ansuya", sex: "M" },

  // ---- Patel · Dinesh's side (Lallubhai, Vasthabhai & Kabhai lines) ----
  vasthabhai:      { first: "Vasthabhai", last: "Patel", branch: "dinesh", sex: "M" },
  fatherVardha:    { first: "Father of Vardha", ph: true, branch: "dinesh", sex: "M" },
  vardha:          { first: "Vardha", last: "Patel", branch: "dinesh", sex: "M" },
  motherLallubhai: { first: "Mother of Lallubhai", ph: true, branch: "dinesh", sex: "F" },
  lallubhai:       { first: "Lallubhai", last: "Patel", branch: "dinesh", sex: "M" },
  kankuba:         { first: "Kankuben", last: "Patel", branch: "dinesh", sex: "F", note: "Also listed as Kankuba." },

  harjibhai:       { first: "Harjibhai", last: "Patel", branch: "dinesh", sex: "M" },
  motherKabhai:    { first: "Mother of Kabhai", ph: true, branch: "dinesh", sex: "F" },
  kabhai:          { first: "Kabhai", last: "Patel", branch: "dinesh", sex: "M" },
  divaliben:       { first: "Divaliben", last: "Patel", branch: "dinesh", sex: "F" },

  chhaganlal:  { first: "Chhaganlal", last: "Patel", born: "1914-09-15", branch: "dinesh", sex: "M", note: "Also spelled Chaganbhai." },
  kashiba:     { first: "Kashiben", last: "Patel", born: "1916-10-05", branch: "dinesh", sex: "F", note: "Also listed as Kashiba / Kasiba." },
  ramesh:      { first: "Ramesh", last: "C.", born: "1948-12-26", branch: "dinesh", sex: "M", note: "Rameshbhai Patel." },
  sumitra:     { first: "Sumitraben", last: "Patel", born: "1948-09-20", branch: "dinesh", sex: "F" },
  rina1:       { first: "Rina", last: "Bardakjy", born: "1975-07-17", branch: "dinesh", sex: "F" },
  andy:        { first: "Andy", last: "Bardakjy", branch: "dinesh", sex: "M" },
  kiran:       { first: "Kiran", last: "Bardakjy", branch: "dinesh", sex: "TBD" },
  ajayR:       { first: "Ajay", last: "Bardakjy", branch: "dinesh", sex: "M", note: "Rina and Andy's son." },
  bhavin:      { first: "Bhavin", last: "Patel", born: "1984-10-30", branch: "dinesh", sex: "M" },

  indu:        { first: "Induben", last: "Patel", born: "1944-12-25?", branch: "dinesh", sex: "F", note: "Birth date has a question mark in the source chart." },
  jagdishIndu: { first: "Jagdishbhai", branch: "dinesh", sex: "M" },
  alpa:        { first: "Alpa", last: "Panwala", born: "1971-07-25", branch: "dinesh", sex: "F" },
  chetanP:     { first: "Chetan", last: "Panwala", branch: "dinesh", sex: "M" },
  divyaP:      { first: "Divya", last: "Panwala", branch: "dinesh", sex: "F" },
  roshanP:     { first: "Roshan", last: "Panwala", branch: "dinesh", sex: "M" },

  niru:        { first: "Niruben", last: "Patel", branch: "dinesh", sex: "F" },
  rameshT:     { first: "Ramesh", last: "T.", branch: "dinesh", sex: "M" },
  jayshree:    { first: "Jayshreeben", last: "Patel", born: "1969-05-07", branch: "dinesh", sex: "F" },
  dilip:       { first: "Dilip", last: "Patel", branch: "dinesh", sex: "M" },
  dilan:       { first: "Dilan", last: "Patel", branch: "dinesh", sex: "M" },
  jenya:       { first: "Jenya", last: "Patel", branch: "dinesh", sex: "F" },
  rohan:       { first: "Rohan", last: "Patel", branch: "dinesh", sex: "M" },
  anil2:       { first: "Anil", last: "Patel", born: "1972-08-30", branch: "dinesh", sex: "M" },
  aradhana:    { first: "Aradhana", last: "Patel", branch: "dinesh", sex: "F" },
  riya:        { first: "Riya", last: "Patel", branch: "dinesh", sex: "F" },
  karisa:      { first: "Karisa", last: "Patel", branch: "dinesh", sex: "F" },
  devan:       { first: "Devan", last: "Patel", branch: "dinesh", sex: "M" },

  chiminbhai:  { first: "Chiminbhai", branch: "dinesh", sex: "M", note: "Also spelled Chimanbhai." },
  dhaiba:      { first: "Dhaiba", branch: "dinesh", sex: "F" },
  madhu:       { first: "Madhu", born: "1934", branch: "dinesh", sex: "F" },
  kantilal:    { first: "Kantilal", born: "1927", branch: "dinesh", sex: "M" },
  chetna:      { first: "Chetna", born: "1956-06-05", branch: "dinesh", sex: "F" },
  shekhar:     { first: "Shekhar", branch: "dinesh", sex: "M" },
  monica:      { first: "Monica", born: "1978-09-01", branch: "dinesh", sex: "F" },
  vikash:      { first: "Vikash", born: "1986", branch: "dinesh", sex: "M" },
  jayesh1:     { first: "Jayesh", born: "1958", branch: "dinesh", sex: "M" },
  pragna:      { first: "Pragna", born: "1959", branch: "dinesh", sex: "F" },
  vishal:      { first: "Vishal", born: "1985", branch: "dinesh", sex: "M" },
  ami:         { first: "Ami", born: "1988", branch: "dinesh", sex: "F" },
  anant:       { first: "Anant", born: "1961-03-27", branch: "dinesh", sex: "M" },
  alka:        { first: "Alka", born: "1962", branch: "dinesh", sex: "F" },
  anish:       { first: "Anish", born: "1988", branch: "dinesh", sex: "M" },
  asha:        { first: "Asha", born: "1992", branch: "dinesh", sex: "F" },
  chandrakant: { first: "Chandrakant", born: "1938", branch: "dinesh", sex: "M" },
  aruna:       { first: "Aruna", branch: "dinesh", sex: "F" },
  chhaya:      { first: "Chhaya", born: "1965-03-11", branch: "dinesh", sex: "F" },
  jayesh2:     { first: "Jayesh", born: "1965-10-05", branch: "dinesh", sex: "M" },
  vijay:       { first: "Vijay", born: "1992-02-04", branch: "dinesh", sex: "M" },
  ajay:        { first: "Ajay", born: "1994-09", branch: "dinesh", sex: "M" },
  anil1:       { first: "Anil", born: "1975", branch: "dinesh", sex: "M" },
  chandramani: { first: "Chandramani", born: "1939-03-01", branch: "dinesh", sex: "F" },
  kanuC:       { first: "Kanu", born: "1938-08-19", branch: "dinesh", sex: "M" },
  nina:        { first: "Nina", born: "1965-12-11", branch: "dinesh", sex: "F" },
  gus:         { first: "Gus", last: "Lahanis", born: "1960", branch: "dinesh", sex: "M" },
  rina2:       { first: "Rina", born: "1972-09-02", branch: "dinesh", sex: "F" },
  tina:        { first: "Tina", born: "1979-05-17", branch: "dinesh", sex: "F" },
  bhagvanji:   { first: "Bhagvanji", born: "1944-05-12", branch: "dinesh", sex: "M" },
  sarojB:      { first: "Saroj", born: "1946-11-19", branch: "dinesh", sex: "F" },
  rupal:       { first: "Rupal", born: "1968-02-03", branch: "dinesh", sex: "TBD" },
  urvashi:     { first: "Urvashi", born: "1976-11-02", branch: "dinesh", sex: "F" },
  sneha:       { first: "Sneha", born: "1980-02-06", branch: "dinesh", sex: "F" },
  bharti:      { first: "Bharti", born: "1949", branch: "dinesh", sex: "F" },
  raman:       { first: "Raman", born: "1945", branch: "dinesh", sex: "M" },
  sunil:       { first: "Sunil", born: "1968-02-16", branch: "dinesh", sex: "M" },
  kamul:       { first: "Kamul", born: "1971", branch: "dinesh", sex: "TBD" },
  chunibhai:   { first: "Chunibhai", branch: "dinesh", sex: "M", note: "Had 2 sons and 1 daughter (not yet added)." },
  hiraben:     { first: "Hiraben", branch: "dinesh", sex: "F", note: "Also noted as Shila." },
  ishwarbhai:  { first: "Ishwarbhai", branch: "dinesh", sex: "M", note: "Had 2 sons and 3 daughters (not yet added)." },
  shantaben:   { first: "Shantaben", branch: "dinesh", sex: "F", note: "Also noted as Ramila." },
  ranchhodbhai:{ first: "Ranchhodbhai", branch: "dinesh", sex: "M", note: "Had 2 sons and 1 daughter (not yet added)." },
  sonaben:     { first: "Sonaben", branch: "dinesh", sex: "F", note: "Also noted as Susila, sister of Shila." },
  ravaben:     { first: "Ravaben", branch: "dinesh", sex: "F", note: "Known as Reva Phoi. Had 3 daughters and 2 sons." },
  dahyabhai:   { first: "Dahyabhai", branch: "dinesh", sex: "M" },

  // ---- Chacko immediate ----
  annamma:  { first: "Annamma", last: "Chacko", born: "1941-07", branch: "annamma", sex: "F" },
  ben:      { first: "Benjamin", last: "Chacko", born: "1979-09-11", branch: "immediate", sex: "M" },
  marisa:   { first: "Marisa", last: "Chacko", branch: "immediate", sex: "F" },

  // ---- Chacko · Annamma's side (Daniel Yohannan) ----
  daniel:      { first: "Daniel", last: "Yohannan", branch: "annamma", sex: "M", note: "Annamma Chacko's father." },
  aleyammaD:   { first: "Aleyamma", last: "Daniel", branch: "annamma", sex: "F", note: "Annamma Chacko's mother." },
  george:      { first: "George", branch: "annamma", sex: "M" },
  joychanG:    { first: "Joychan", branch: "annamma", sex: "M" },
  jacobG:      { first: "Jacob", branch: "annamma", sex: "M", passed: true },
  abrahamD:    { first: "Abraham", branch: "annamma", sex: "M" },
  danielK:     { first: "Daniel", branch: "annamma", sex: "M" },
  wilson:      { first: "Wilson", branch: "annamma", sex: "M" },
  lizzie:      { first: "Lizzie", branch: "annamma", sex: "F" },
  licie:       { first: "Licie", branch: "annamma", sex: "F" },
  mariamma:    { first: "Mariamma", branch: "annamma", sex: "F" },
  babychan:    { first: "John (Babyachan)", last: "Varghese", branch: "annamma", sex: "M" },
  ammalV:      { first: "Ammal", last: "Varghese", branch: "annamma", sex: "F" },
  jason:       { first: "Jason", last: "Varghese", branch: "annamma", sex: "M" },
  shinyJ:      { first: "Shiny", last: "Varghese", branch: "annamma", sex: "F" },
  jobie:       { first: "Jobbin", last: "Varghese", branch: "annamma", sex: "M" },
  jenniferJ:   { first: "Jennifer", last: "Varghese", branch: "annamma", sex: "F" },
  joelB:       { first: "Joel", last: "Varghese", branch: "annamma", sex: "M" },
  prithiJ:     { first: "Prithi", last: "Varghese", branch: "annamma", sex: "F" },
  joychanM:    { first: "John (Joy)", last: "Daniel", branch: "annamma", sex: "M" },
  irisD:       { first: "Iris", branch: "annamma", sex: "F" },
  stacy:       { first: "Stacy", last: "Daniel", branch: "annamma", sex: "F" },
  shawn:       { first: "Shawn", last: "Daniel", branch: "annamma", sex: "M" },
  joseM:       { first: "Jose", last: "John", branch: "annamma", sex: "M" },
  suja:        { first: "Suja", last: "John", branch: "annamma", sex: "F" },
  alan:        { first: "Alan", last: "John", branch: "annamma", sex: "M" },
  ashleyJ:     { first: "Ashley", last: "John", branch: "annamma", sex: "F" },
  susanM:      { first: "Susan", branch: "annamma", sex: "F", passed: true },
  roy:         { first: "Roy", branch: "annamma", sex: "M" },
  joby:        { first: "Joby", branch: "annamma", sex: "TBD" },
  lovely:      { first: "Lovely", last: "Abraham", branch: "annamma", sex: "F" },
  jonathanL:   { first: "Jonathan", branch: "annamma", sex: "M" },
  thomas:      { first: "Thomas", branch: "annamma", sex: "M", passed: true, note: "No children." },
  kunjuma:     { first: "Kunjuma (Aleyamma)", branch: "annamma", sex: "F" },
  sam:         { first: "Sam", last: "Chacko", branch: "annamma", sex: "M" },
  minnie:      { first: "Minnie (Anne)", branch: "annamma", sex: "F" },
  andrew:      { first: "Andrew", branch: "annamma", sex: "M" },
  ashleyS:     { first: "Ashley", branch: "annamma", sex: "F" },
  mercy:       { first: "Mercy", last: "Abraham", branch: "annamma", sex: "F" },
  johnAbraham: { first: "John", last: "Abraham", branch: "annamma", sex: "M" },
  david:       { first: "David", last: "Abraham", branch: "annamma", sex: "M" },
  debbieA:     { first: "Debbie", last: "Abraham", branch: "annamma", sex: "F" },
  lilly:       { first: "Kunjuamma (Lilly)", last: "Samuel", branch: "annamma", sex: "F" },
  babu:        { first: "Matthew (Babu)", last: "Samuel", branch: "annamma", sex: "M" },
  joshuaS:     { first: "Joshua", last: "Samuel", branch: "annamma", sex: "M" },
  jamieS:      { first: "Jamie", last: "Samuel", branch: "annamma", sex: "TBD" },
  pennamma:    { first: "Pennamma", branch: "annamma", sex: "F" },
  shibuP:      { first: "Shibu", branch: "annamma", sex: "TBD" },
  shiny:       { first: "Shiny", branch: "annamma", sex: "F" },
  shancy:      { first: "Shancy", branch: "annamma", sex: "TBD" },

  // ---- Chacko · Cherian Chacko's side & Graceamma's branch ----
  sharedGGF:    { first: "Cherian Ancestor", ph: true, branch: "cherian", sex: "M", note: "Father of brothers Iype Cherian and Graceamma's grandfather." },
  graceammaGF:  { first: "Graceamma's Grandfather", ph: true, branch: "cherian", sex: "M", note: "Brother of Iype Cherian (Anita Chacko's grandfather)." },
  graceammaDad: { first: "Graceamma's Father", ph: true, branch: "cherian", sex: "M", note: "First cousin of Cherian Chacko (Anita Chacko's father)." },
  graceamma:    { first: "Graceamma", branch: "cherian", sex: "F" },
  samachan:     { first: "Samachan", branch: "cherian", sex: "M" },
  sunny:        { first: "Sunny (Samuel)", branch: "cherian", sex: "M" },
  annS:         { first: "Ann", branch: "cherian", sex: "F" },
  alexanderS:   { first: "Alexander", branch: "cherian", sex: "M" },
  angelinaS:    { first: "Angelina", branch: "cherian", sex: "F" },
  israelS:      { first: "Israel", branch: "cherian", sex: "M" },
  eliasS:       { first: "Elias", branch: "cherian", sex: "M" },
  jensy:        { first: "Jensy", branch: "cherian", sex: "F" },
  chrisJ:       { first: "Chris", branch: "cherian", sex: "M" },
  joshuaJ:      { first: "Joshua", branch: "cherian", sex: "M" },
  hannahJ:      { first: "Hannah", branch: "cherian", sex: "F" },
  justinG:      { first: "Justin", branch: "cherian", sex: "M" },
  nizy:         { first: "Nizy", branch: "cherian", sex: "F" },
  eliG:         { first: "Eli", branch: "cherian", sex: "M" },
  judeG:        { first: "Jude", branch: "cherian", sex: "M" },

  chackoC:     { first: "Cherian", middle: "Kothamangalathu", last: "Chacko", branch: "cherian", sex: "M", note: "Also listed as Chacko (Pudeachan)." },
  iype:        { first: "Iype", last: "Cherian", branch: "cherian", sex: "M", note: "Spelled Aipe in the 2002 spreadsheet." },
  annammaCh:   { first: "Annamma", last: "Cherian", branch: "cherian", sex: "F" },
  johnC:       { first: "John", last: "Cheriyan", branch: "cherian", sex: "M" },
  pannamma:    { first: "Pannamma", branch: "cherian", sex: "F" },
  marykutty:   { first: "Marykutty", last: "John", branch: "cherian", sex: "F" },
  matthew:     { first: "Matthew", last: "Varghese", branch: "cherian", sex: "M" },
  leena:       { first: "Leena", branch: "cherian", sex: "F", passed: true, note: "Marked deceased in the spreadsheet." },
  linish:      { first: "Linish", branch: "cherian", sex: "TBD" },
  joelJohn:    { first: "Joel", last: "John", branch: "cherian", sex: "M" },
  jollyJohn:   { first: "Jolly", last: "John", branch: "cherian", sex: "TBD" },
  georgekutty: { first: "Georgekutty", branch: "cherian", sex: "M" },
  susanG:      { first: "Susan", branch: "cherian", sex: "F" },
  joanna:      { first: "Joanna", branch: "cherian", sex: "F" },
  saramma:     { first: "Saramma", branch: "cherian", sex: "F" },
  sheba1:      { first: "Sheba", branch: "cherian", sex: "F" },
  shibuS:      { first: "Shibu", branch: "cherian", sex: "TBD" },
  shane:       { first: "Shane", branch: "cherian", sex: "M" },
  lissy:       { first: "Liccy", branch: "cherian", sex: "F" },
  joseL:       { first: "Jose", branch: "cherian", sex: "M" },
  joelL:       { first: "Joel", branch: "cherian", sex: "M" },
  joe:         { first: "Joe", branch: "cherian", sex: "M" },
  thungemma:   { first: "Thungemma", branch: "cherian", sex: "F" },
  alikutty:    { first: "Aleyamma (Alikutty)", branch: "cherian", sex: "F" },
  johnVC:      { first: "John (V.C.)", branch: "cherian", sex: "M" },
  pappachen:   { first: "Pappachen", branch: "cherian", sex: "M" },
  shirley:     { first: "Shirley", branch: "cherian", sex: "F" },
  samkutty:    { first: "Samkutty", branch: "cherian", sex: "M" },
  sheba2:      { first: "Sheba", branch: "cherian", sex: "F" },
  chinnamma:   { first: "Chinnamma", branch: "cherian", sex: "F" },
  kunyuamma:   { first: "Kunyu-amma", branch: "cherian", sex: "F" },
  biju:        { first: "Biju", branch: "cherian", sex: "M" },
  samuel:      { first: "Samuel", branch: "cherian", sex: "M" },
  ammini:      { first: "Ammini", branch: "cherian", sex: "F" },
  blessy:      { first: "Blessy", branch: "cherian", sex: "F" },
  benji:       { first: "Benji", branch: "cherian", sex: "M" },
  betty:       { first: "Betty", branch: "cherian", sex: "F" },
  prince:      { first: "Prince", branch: "cherian", sex: "M" },
  aaron:       { first: "Aaron", branch: "cherian", sex: "M" },
  bensy:       { first: "Bensy", branch: "cherian", sex: "TBD" },
  abrahamKA:   { first: "Abraham (K.A.)", branch: "cherian", sex: "M", note: "K.A. — A came from his mother Annamma." },
  carolyne:    { first: "Carolyne", branch: "cherian", sex: "F" },
  jaime:       { first: "Jaime", last: "Abraham", branch: "cherian", sex: "F" },
  josh:        { first: "Joshua", last: "Abraham", born: "1983-10-13", branch: "cherian", sex: "M" },
  rachelJ:     { first: "Rachel", last: "Abraham", branch: "cherian", sex: "F" },
  landon:      { first: "Landon", last: "Abraham", born: "2006?", branch: "cherian", sex: "M" },
  conner:      { first: "Conner", last: "Abraham", born: "2008?", branch: "cherian", sex: "M" },
  crew:        { first: "Crew", last: "Abraham", born: "2014?", branch: "cherian", sex: "M" },
  lucy:        { first: "Lucy", last: "Abraham", born: "2017-10?", branch: "cherian", sex: "F" },
  jennifer:    { first: "Jennifer", last: "Abraham", branch: "cherian", sex: "F" }
};

// Normalize defaults so every person has sex ("M" | "F" | "TBD") and computed full name
Object.values(PEOPLE).forEach((p) => {
  if (!p.sex) p.sex = "TBD";
  if (!p.middle) p.middle = "";
  if (!p.last) p.last = "";
  const full = [p.first, p.middle, p.last].filter(Boolean).join(" ");
  if (!p.name) p.name = full;
});

/* ============================================================================
   CANONICAL FAMILY TREES (DEFINED ONCE — IMMEDIATE AUTO-DERIVED BELOW)
============================================================================ */
const u = (people, kids = [], blood = 0, side = null, divorced = false) => ({ people, kids, blood, side, divorced });

// Shared immediate household nodes (defined once, reused everywhere)
const NAYAN_ANITA_KIDS = () => [u(["sonia"]), u(["kareena"])];
const RAJESH_UNIT = () => u(["anitaP", "rajesh1"], [u(["nikhil1"]), u(["sanam"])], 1, null, true);
const AMIT_UNIT = () => u(["deepali", "amit"], [u(["krishan"]), u(["aryana"])], 1);
const BEN_UNIT = () => u(["ben", "marisa"], [], 0);

const DINESH_ANSUYA = u(["ansuya", "dinesh"], [
  RAJESH_UNIT(),
  u(["anita", "nayan"], NAYAN_ANITA_KIDS(), 1),
  AMIT_UNIT()
], 0);

const PATEL = u(["jadav"], [
  u(["hetta", "narottam"], [
    u(["maniben", "ranchhod"], [
      u(["saroj", "pravin"], [
        u(["binal", "ashit"], [u(["aryan"]), u(["ayush"])], 1),
        u(["hiral", "rajesh2"], [u(["ruhi"]), u(["rahul"])], 1)
      ], 1),
      u(["savita", "dahya"], [
        u(["mina", "expired"], [], 0),
        u(["kokila", "vasant"], [u(["yogesh"])], 1)
      ], 0),
      u(["kashi", "chhota"], [
        u(["suresh"]),
        u(["kanu"]),
        u(["wife", "jagdish"], [u(["son"])], 1)
      ], 0),
      u(["lila", "manu"], [
        u(["falguni", "nikhil2"], [u(["mira"]), u(["hemansu"])], 0),
        u(["neha", "deepak"], [u(["shiv"])], 1)
      ], 0),
      DINESH_ANSUYA
    ], 1, "mathur")
  ], 1)
]);

const CHHAGANLAL = u(["chhaganlal", "kashiba"], [
  DINESH_ANSUYA,
  u(["ramesh", "sumitra"], [
    u(["rina1", "andy"], [u(["kiran"]), u(["ajayR"])], 0),
    u(["bhavin"])
  ], 0),
  u(["indu", "jagdishIndu"], [
    u(["alpa", "chetanP"], [u(["divyaP"]), u(["roshanP"])], 0)
  ], 0),
  u(["niru", "rameshT"], [
    u(["jayshree", "dilip"], [u(["dilan"]), u(["jenya"]), u(["rohan"])], 0),
    u(["anil2", "aradhana"], [u(["riya"]), u(["karisa"]), u(["devan"])], 0)
  ], 0)
], 0);
DINESH_ANSUYA.bloodBy = new Map([[CHHAGANLAL, 1]]);

const CHIMINBHAI = u(["chiminbhai", "dhaiba"], [
  u(["madhu", "kantilal"], [
    u(["chetna", "shekhar"], [u(["monica"]), u(["vikash"])], 0),
    u(["jayesh1", "pragna"], [u(["vishal"]), u(["ami"])], 0),
    u(["anant", "alka"], [u(["anish"]), u(["asha"])], 0)
  ], 0),
  u(["chandrakant", "aruna"], [
    u(["chhaya", "jayesh2"], [u(["vijay"]), u(["ajay"])], 0),
    u(["anil1"])
  ], 0),
  u(["chandramani", "kanuC"], [u(["nina", "gus"]), u(["rina2"]), u(["tina"])], 0),
  u(["bhagvanji", "sarojB"], [u(["rupal"]), u(["urvashi"]), u(["sneha"])], 0),
  u(["bharti", "raman"], [u(["sunil"]), u(["kamul"])], 0)
], 0);

const LALLUBHAI = u(["vasthabhai", "fatherVardha"], [
  u(["vardha", "motherLallubhai"], [
    u(["lallubhai", "kankuba"], [
      CHHAGANLAL,
      CHIMINBHAI,
      u(["chunibhai", "hiraben"]),
      u(["ishwarbhai", "shantaben"]),
      u(["ranchhodbhai", "sonaben"]),
      u(["ravaben", "dahyabhai"])
    ], 0)
  ], 0)
], 0);

const KABHAI_PATEL = (() => {
  const kNode = u(["kabhai", "divaliben"], [CHHAGANLAL], 0);
  CHHAGANLAL.bloodBy = new Map([[kNode, 1]]);
  return u(["harjibhai", "motherKabhai"], [kNode], 0);
})();

const CHACKO_ANNAMMA = u(["annamma", "chackoC"], [
  u(["anita", "nayan"], NAYAN_ANITA_KIDS(), 0),
  BEN_UNIT()
], 0);

const DANIEL = u(["daniel", "aleyammaD"], [
  u(["george"], [u(["joychanG"]), u(["jacobG"])]),
  u(["abrahamD"], [u(["danielK"]), u(["wilson"]), u(["lizzie"]), u(["licie"])]),
  u(["mariamma"], [
    u(["babychan", "ammalV"], [
      u(["jason", "shinyJ"], [], 0),
      u(["jobie", "jenniferJ"], [], 0),
      u(["joelB", "prithiJ"], [], 0)
    ], 0),
    u(["joychanM", "irisD"], [u(["stacy"]), u(["shawn"])], 0),
    u(["joseM", "suja"], [u(["alan"]), u(["ashleyJ"])], 0),
    u(["susanM"], [
      u(["roy"]),
      u(["joby"]),
      u(["lovely", "jonathanL"], [], 0)
    ])
  ]),
  u(["thomas"]),
  u(["kunjuma"], [
    u(["sam", "minnie"], [u(["andrew"]), u(["ashleyS"])], 0),
    u(["mercy", "johnAbraham"], [u(["david"]), u(["debbieA"])], 0),
    u(["lilly", "babu"], [u(["joshuaS"]), u(["jamieS"])], 0)
  ]),
  CHACKO_ANNAMMA,
  u(["pennamma"], [u(["shibuP"]), u(["shiny"]), u(["shancy"])])
]);

const GRACEAMMA_BRANCH = u(["graceammaGF"], [
  u(["graceammaDad"], [
    u(["graceamma", "samachan"], [
      u(["sunny", "annS"], [u(["alexanderS"]), u(["angelinaS"]), u(["israelS"]), u(["eliasS"])], 0),
      u(["jensy", "chrisJ"], [u(["joshuaJ"]), u(["hannahJ"])], 0),
      u(["justinG", "nizy"], [u(["eliG"]), u(["judeG"])], 0)
    ], 0)
  ], 0)
], 0);

const IYPE_BRANCH = u(["iype", "annammaCh"], [
  u(["johnC", "pannamma"], [
    u(["marykutty", "matthew"], [u(["leena"]), u(["linish"]), u(["joelJohn"]), u(["jollyJohn"])], 0),
    u(["thungemma"]),
    u(["georgekutty", "susanG"], [u(["joanna"])], 0),
    u(["saramma"], [u(["sheba1"]), u(["shibuS"]), u(["shane"])], 0),
    u(["lissy", "joseL"], [u(["joelL"]), u(["joe"])], 0)
  ], 0),
  u(["alikutty", "johnVC"], [
    u(["pappachen", "shirley"], [], 0),
    u(["samkutty", "sheba2"], [], 0),
    u(["chinnamma"]),
    u(["kunyuamma"]),
    u(["biju"])
  ], 0),
  CHACKO_ANNAMMA,
  u(["samuel", "ammini"], [
    u(["blessy"]),
    u(["benji"]),
    u(["betty", "prince"], [u(["aaron"])], 0),
    u(["bensy"])
  ], 0),
  u(["abrahamKA", "carolyne"], [
    u(["jaime"]),
    u(["josh", "rachelJ"], [u(["landon"]), u(["conner"]), u(["crew"]), u(["lucy"])], 0),
    u(["jennifer"])
  ], 0)
], 0);
CHACKO_ANNAMMA.bloodBy = new Map([[IYPE_BRANCH, 1]]);

const IYPE = u(["sharedGGF"], [IYPE_BRANCH, GRACEAMMA_BRANCH], 0);

// Auto-derived Immediate Tree: clones exact ancestor chains from the canonical trees
// above so family relationships only ever live in one place!
const IMMEDIATE = (() => {
  const clonePathTo = (node, target, replacement) => {
    if (node === target) return replacement;
    for (const k of node.kids || []) {
      const childClone = clonePathTo(k, target, replacement);
      if (childClone) {
        const copy = u([...node.people], [childClone], node.blood, node.side, node.divorced);
        if (k.bloodBy && k.bloodBy.has(node)) {
          childClone.bloodBy = childClone.bloodBy || new Map();
          childClone.bloodBy.set(copy, k.bloodBy.get(node));
        }
        return copy;
      }
    }
    return null;
  };

  const shared = u(["nayan", "anita"], NAYAN_ANITA_KIDS(), 0);
  const ansuyaDinesh = u(["ansuya", "dinesh"], [RAJESH_UNIT(), AMIT_UNIT(), shared], 0);
  const chackoAnnamma = u(["annamma", "chackoC"], [shared, BEN_UNIT()], 0);
  shared.bloodBy = new Map([[chackoAnnamma, 1]]);

  const chhaganlalImm = u(["chhaganlal", "kashiba"], [ansuyaDinesh], 0);
  ansuyaDinesh.bloodBy = new Map([[chhaganlalImm, 1]]);

  const ansuyaLine = clonePathTo(PATEL, DINESH_ANSUYA, ansuyaDinesh);
  const dineshPatLine = clonePathTo(LALLUBHAI, CHHAGANLAL, chhaganlalImm);
  const dineshMatLine = clonePathTo(KABHAI_PATEL, CHHAGANLAL, chhaganlalImm);
  const annammaLine = clonePathTo(DANIEL, CHACKO_ANNAMMA, chackoAnnamma);
  const cherianLine = clonePathTo(IYPE, CHACKO_ANNAMMA, chackoAnnamma);

  return {
    root: ansuyaLine,
    attach: [dineshPatLine, dineshMatLine, annammaLine, cherianLine]
  };
})();

const TREES_DEF = {
  immediate: { label: "Immediate", root: IMMEDIATE.root, attach: IMMEDIATE.attach },
  patel:     { label: "Patel",     root: PATEL, attach: [LALLUBHAI] },
  chacko:    { label: "Chacko",    root: DANIEL, attach: [IYPE] }
};
