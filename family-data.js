/* ============================================================================
   PATEL & CHACKO FAMILY TREE — SINGLE SOURCE OF TRUTH DATA
   ----------------------------------------------------------------------------
   Person fields:
     name       : Full name (middle names auto-hide on overviews, show in profiles)
     branch     : "immediate" | "ansuya" | "dinesh" | "annamma" | "cherian"
     sex        : "M" | "F" | "TBD" (defaults to "TBD" if omitted)
     born       : Optional "YYYY", "YYYY-MM", or "YYYY-MM-DD" (trailing "?" if approx)
     passed     : Optional true if deceased
     died       : Optional year/age string (e.g. "2012" or "age 72")
     location   : Optional city / state / country
     maidenName : Optional maiden name
     note       : Optional notes
     ph         : true for unknown ancestor placeholders

   Note: Anita Patel (Nikhil's mom)'s extended family is intentionally excluded.
============================================================================ */

const PEOPLE = {
  // ---- Patel · Ansuya's ancestors & siblings ----
  jadav:    { name: "Jadavbhai Patel", branch: "ansuya", sex: "M" },
  narottam: { name: "Narottamdasbhai Patel", branch: "ansuya", sex: "M" },
  hetta:    { name: "Hettaben Patel", branch: "ansuya", sex: "F" },
  mathur:   { name: "Mathurbhai Patel", branch: "ansuya", sex: "M" },
  maniben:  { name: "Maniben Patel", branch: "ansuya", sex: "F" },
  ranchhod: { name: "Ranchhod Patel", branch: "ansuya", sex: "M" },

  ansuya:   { name: "Ansuya Patel", born: "1946-11-26", branch: "ansuya", sex: "F" },
  dinesh:   { name: "Dinesh Patel", born: "1940-04-13", branch: "dinesh", sex: "M", passed: true, died: "age 72", note: "Full name Dineshchandra." },
  saroj:    { name: "Sarojben Patel", branch: "ansuya", sex: "F" },
  pravin:   { name: "Pravinbhai Patel", branch: "ansuya", sex: "M" },
  savita:   { name: "Savitaben Patel", branch: "ansuya", sex: "F" },
  dahya:    { name: "Dahyabhai Patel", branch: "ansuya", sex: "M" },
  kashi:    { name: "Kashiben Patel", branch: "ansuya", sex: "F" },
  chhota:   { name: "Chhotabhai Patel", branch: "ansuya", sex: "M" },
  lila:     { name: "Lilaben Patel", branch: "ansuya", sex: "F" },
  manu:     { name: "Manubhai Patel", branch: "ansuya", sex: "M" },

  // ---- Immediate Family ----
  rajesh1:  { name: "Rajeshbhai Dineshchandra Patel", born: "1970-01-02", branch: "immediate", sex: "M" },
  anitaP:   { name: "Anita Patel", born: "1971-05-07", branch: "immediate", sex: "F", note: "Her extended family is excluded from this tree." },
  nayan:    { name: "Nayankumar Dineshchandra Patel", born: "1968-06-10", branch: "immediate", sex: "M" },
  anita:    { name: "Anita (Chacko) Patel", born: "1969-11-30", branch: "immediate", sex: "F", maidenName: "Chacko" },
  amit:     { name: "Amitabh Dineshchandra Patel", born: "1979-10-06", branch: "immediate", sex: "M" },
  deepali:  { name: "Deepali Brahmbatt-Patel", branch: "immediate", sex: "F" },

  nikhil1:  { name: "Nikhil Patel", branch: "immediate", sex: "M" },
  sanam:    { name: "Sanam Patel", branch: "immediate", sex: "TBD" },
  sonia:    { name: "Sonia Patel", born: "2000", branch: "immediate", sex: "F" },
  kareena:  { name: "Kareena Patel", born: "2001-11", branch: "immediate", sex: "F" },
  krishan:  { name: "Krishan Patel", branch: "immediate", sex: "M" },
  aryana:   { name: "Aryanna Patel", branch: "immediate", sex: "F", note: "Also spelled Aryana." },

  // ---- Patel · Ansuya's extended descendants ----
  ashit:    { name: "Ashit Patel", branch: "ansuya", sex: "M" },
  binal:    { name: "Binal Patel", branch: "ansuya", sex: "F" },
  rajesh2:  { name: "Rajesh P. Patel", branch: "ansuya", sex: "M" },
  hiral:    { name: "Hiral Patel", branch: "ansuya", sex: "F" },
  mina:     { name: "Mina", branch: "ansuya", sex: "F" },
  expired:  { name: "?", ph: true, branch: "ansuya", sex: "TBD" },
  vasant:   { name: "Vasant", branch: "ansuya", sex: "M" },
  kokila:   { name: "Kokila", branch: "ansuya", sex: "F" },
  suresh:   { name: "Suresh", branch: "ansuya", sex: "M" },
  kanu:     { name: "Kanu", branch: "ansuya", sex: "M" },
  jagdish:  { name: "Jagdish", branch: "ansuya", sex: "M" },
  wife:     { name: "?", ph: true, branch: "ansuya", sex: "F" },
  falguni:  { name: "Falguni Patel", branch: "ansuya", sex: "F" },
  nikhil2:  { name: "Nikhil Patel", branch: "ansuya", sex: "M" },
  deepak:   { name: "Deepak Patel", branch: "ansuya", sex: "M" },
  neha:     { name: "Neha Patel", branch: "ansuya", sex: "F" },

  aryan:    { name: "Aryan Patel", branch: "ansuya", sex: "M" },
  ayush:    { name: "Ayush Patel", branch: "ansuya", sex: "M" },
  ruhi:     { name: "Ruhi Patel", branch: "ansuya", sex: "F" },
  rahul:    { name: "Rahul Patel", branch: "ansuya", sex: "M" },
  yogesh:   { name: "Yogesh", branch: "ansuya", sex: "M" },
  son:      { name: "?", ph: true, branch: "ansuya", sex: "M" },
  mira:     { name: "Mira Patel", branch: "ansuya", sex: "F" },
  hemansu:  { name: "Hemansu Patel", branch: "ansuya", sex: "M" },
  shiv:     { name: "Shiv Patel", branch: "ansuya", sex: "M" },

  // ---- Patel · Dinesh's side (Lallubhai, Vasthabhai & Kabhai lines) ----
  vasthabhai:      { name: "Vasthabhai Patel", branch: "dinesh", sex: "M" },
  fatherVardha:    { name: "Father of Vardha", ph: true, branch: "dinesh", sex: "M" },
  vardha:          { name: "Vardha Patel", branch: "dinesh", sex: "M" },
  motherLallubhai: { name: "Mother of Lallubhai", ph: true, branch: "dinesh", sex: "F" },
  lallubhai:       { name: "Lallubhai Patel", branch: "dinesh", sex: "M" },
  kankuba:         { name: "Kankuben Patel", branch: "dinesh", sex: "F", note: "Also listed as Kankuba." },

  harjibhai:       { name: "Harjibhai Patel", branch: "dinesh", sex: "M" },
  motherKabhai:    { name: "Mother of Kabhai", ph: true, branch: "dinesh", sex: "F" },
  kabhai:          { name: "Kabhai Patel", branch: "dinesh", sex: "M" },
  divaliben:       { name: "Divaliben Patel", branch: "dinesh", sex: "F" },

  chhaganlal:  { name: "Chhaganlal Patel", born: "1914-09-15", branch: "dinesh", sex: "M", note: "Also spelled Chaganbhai." },
  kashiba:     { name: "Kashiben Patel", born: "1916-10-05", branch: "dinesh", sex: "F", note: "Also listed as Kashiba / Kasiba." },
  ramesh:      { name: "Ramesh C.", born: "1948-12-26", branch: "dinesh", sex: "M", note: "Rameshbhai Patel." },
  sumitra:     { name: "Sumitraben Patel", born: "1948-09-20", branch: "dinesh", sex: "F" },
  rina1:       { name: "Rina Bardakjy", born: "1975-07-17", branch: "dinesh", sex: "F" },
  andy:        { name: "Andy Bardakjy", branch: "dinesh", sex: "M" },
  kiran:       { name: "Kiran Bardakjy", branch: "dinesh", sex: "TBD" },
  ajayR:       { name: "Ajay Bardakjy", branch: "dinesh", sex: "M", note: "Rina and Andy's son." },
  bhavin:      { name: "Bhavin Patel", born: "1984-10-30", branch: "dinesh", sex: "M" },

  indu:        { name: "Induben Patel", born: "1944-12-25?", branch: "dinesh", sex: "F", note: "Birth date has a question mark in the source chart." },
  jagdishIndu: { name: "Jagdishbhai", branch: "dinesh", sex: "M" },
  alpa:        { name: "Alpa Panwala", born: "1971-07-25", branch: "dinesh", sex: "F" },
  chetanP:     { name: "Chetan Panwala", branch: "dinesh", sex: "M" },
  divyaP:      { name: "Divya Panwala", branch: "dinesh", sex: "F" },
  roshanP:     { name: "Roshan Panwala", branch: "dinesh", sex: "M" },

  niru:        { name: "Niruben Patel", branch: "dinesh", sex: "F" },
  rameshT:     { name: "Ramesh T.", branch: "dinesh", sex: "M" },
  jayshree:    { name: "Jayshreeben Patel", born: "1969-05-07", branch: "dinesh", sex: "F" },
  dilip:       { name: "Dilip Patel", branch: "dinesh", sex: "M" },
  dilan:       { name: "Dilan Patel", branch: "dinesh", sex: "M" },
  jenya:       { name: "Jenya Patel", branch: "dinesh", sex: "F" },
  rohan:       { name: "Rohan Patel", branch: "dinesh", sex: "M" },
  anil2:       { name: "Anil Patel", born: "1972-08-30", branch: "dinesh", sex: "M" },
  aradhana:    { name: "Aradhana Patel", branch: "dinesh", sex: "F" },
  riya:        { name: "Riya Patel", branch: "dinesh", sex: "F" },
  karisa:      { name: "Karisa Patel", branch: "dinesh", sex: "F" },
  devan:       { name: "Devan Patel", branch: "dinesh", sex: "M" },

  chiminbhai:  { name: "Chiminbhai", branch: "dinesh", sex: "M", note: "Also spelled Chimanbhai." },
  dhaiba:      { name: "Dhaiba", branch: "dinesh", sex: "F" },
  madhu:       { name: "Madhu", born: "1934", branch: "dinesh", sex: "F" },
  kantilal:    { name: "Kantilal", born: "1927", branch: "dinesh", sex: "M" },
  chetna:      { name: "Chetna", born: "1956-06-05", branch: "dinesh", sex: "F" },
  shekhar:     { name: "Shekhar", branch: "dinesh", sex: "M" },
  monica:      { name: "Monica", born: "1978-09-01", branch: "dinesh", sex: "F" },
  vikash:      { name: "Vikash", born: "1986", branch: "dinesh", sex: "M" },
  jayesh1:     { name: "Jayesh", born: "1958", branch: "dinesh", sex: "M" },
  pragna:      { name: "Pragna", born: "1959", branch: "dinesh", sex: "F" },
  vishal:      { name: "Vishal", born: "1985", branch: "dinesh", sex: "M" },
  ami:         { name: "Ami", born: "1988", branch: "dinesh", sex: "F" },
  anant:       { name: "Anant", born: "1961-03-27", branch: "dinesh", sex: "M" },
  alka:        { name: "Alka", born: "1962", branch: "dinesh", sex: "F" },
  anish:       { name: "Anish", born: "1988", branch: "dinesh", sex: "M" },
  asha:        { name: "Asha", born: "1992", branch: "dinesh", sex: "F" },
  chandrakant: { name: "Chandrakant", born: "1938", branch: "dinesh", sex: "M" },
  aruna:       { name: "Aruna", branch: "dinesh", sex: "F" },
  chhaya:      { name: "Chhaya", born: "1965-03-11", branch: "dinesh", sex: "F" },
  jayesh2:     { name: "Jayesh", born: "1965-10-05", branch: "dinesh", sex: "M" },
  vijay:       { name: "Vijay", born: "1992-02-04", branch: "dinesh", sex: "M" },
  ajay:        { name: "Ajay", born: "1994-09", branch: "dinesh", sex: "M" },
  anil1:       { name: "Anil", born: "1975", branch: "dinesh", sex: "M" },
  chandramani: { name: "Chandramani", born: "1939-03-01", branch: "dinesh", sex: "F" },
  kanuC:       { name: "Kanu", born: "1938-08-19", branch: "dinesh", sex: "M" },
  nina:        { name: "Nina", born: "1965-12-11", branch: "dinesh", sex: "F" },
  gus:         { name: "Gus Lahanis", born: "1960", branch: "dinesh", sex: "M" },
  rina2:       { name: "Rina", born: "1972-09-02", branch: "dinesh", sex: "F" },
  tina:        { name: "Tina", born: "1979-05-17", branch: "dinesh", sex: "F" },
  bhagvanji:   { name: "Bhagvanji", born: "1944-05-12", branch: "dinesh", sex: "M" },
  sarojB:      { name: "Saroj", born: "1946-11-19", branch: "dinesh", sex: "F" },
  rupal:       { name: "Rupal", born: "1968-02-03", branch: "dinesh", sex: "TBD" },
  urvashi:     { name: "Urvashi", born: "1976-11-02", branch: "dinesh", sex: "F" },
  sneha:       { name: "Sneha", born: "1980-02-06", branch: "dinesh", sex: "F" },
  bharti:      { name: "Bharti", born: "1949", branch: "dinesh", sex: "F" },
  raman:       { name: "Raman", born: "1945", branch: "dinesh", sex: "M" },
  sunil:       { name: "Sunil", born: "1968-02-16", branch: "dinesh", sex: "M" },
  kamul:       { name: "Kamul", born: "1971", branch: "dinesh", sex: "TBD" },
  chunibhai:   { name: "Chunibhai", branch: "dinesh", sex: "M", note: "Had 2 sons and 1 daughter (not yet added)." },
  hiraben:     { name: "Hiraben", branch: "dinesh", sex: "F", note: "Also noted as Shila." },
  ishwarbhai:  { name: "Ishwarbhai", branch: "dinesh", sex: "M", note: "Had 2 sons and 3 daughters (not yet added)." },
  shantaben:   { name: "Shantaben", branch: "dinesh", sex: "F", note: "Also noted as Ramila." },
  ranchhodbhai:{ name: "Ranchhodbhai", branch: "dinesh", sex: "M", note: "Had 2 sons and 1 daughter (not yet added)." },
  sonaben:     { name: "Sonaben", branch: "dinesh", sex: "F", note: "Also noted as Susila, sister of Shila." },
  ravaben:     { name: "Ravaben", branch: "dinesh", sex: "F", note: "Known as Reva Phoi. Had 3 daughters and 2 sons." },
  dahyabhai:   { name: "Dahyabhai", branch: "dinesh", sex: "M" },

  // ---- Chacko immediate ----
  annamma:  { name: "Annamma Chacko", born: "1941-07", branch: "annamma", sex: "F" },
  ben:      { name: "Benjamin Chacko", born: "1979-09-11", branch: "immediate", sex: "M" },
  marisa:   { name: "Marisa Chacko", branch: "immediate", sex: "F" },

  // ---- Chacko · Annamma's side (Daniel Yohannan) ----
  daniel:      { name: "Daniel Yohannan", branch: "annamma", sex: "M", note: "Annamma Chacko's father." },
  aleyammaD:   { name: "Aleyamma Daniel", branch: "annamma", sex: "F", note: "Annamma Chacko's mother." },
  george:      { name: "George", branch: "annamma", sex: "M" },
  joychanG:    { name: "Joychan", branch: "annamma", sex: "M" },
  jacobG:      { name: "Jacob", branch: "annamma", sex: "M", passed: true },
  abrahamD:    { name: "Abraham", branch: "annamma", sex: "M" },
  danielK:     { name: "Daniel", branch: "annamma", sex: "M" },
  wilson:      { name: "Wilson", branch: "annamma", sex: "M" },
  lizzie:      { name: "Lizzie", branch: "annamma", sex: "F" },
  licie:       { name: "Licie", branch: "annamma", sex: "F" },
  mariamma:    { name: "Mariamma", branch: "annamma", sex: "F" },
  babychan:    { name: "John Varghese (Babyachan)", branch: "annamma", sex: "M" },
  ammalV:      { name: "Ammal Varghese", branch: "annamma", sex: "F" },
  jason:       { name: "Jason Varghese", branch: "annamma", sex: "M" },
  shinyJ:      { name: "Shiny Varghese", branch: "annamma", sex: "F" },
  jobie:       { name: "Jobbin Varghese", branch: "annamma", sex: "M" },
  jenniferJ:   { name: "Jennifer Varghese", branch: "annamma", sex: "F" },
  joelB:       { name: "Joel Varghese", branch: "annamma", sex: "M" },
  prithiJ:     { name: "Prithi Varghese", branch: "annamma", sex: "F" },
  joychanM:    { name: "John (Joy) Daniel", branch: "annamma", sex: "M" },
  irisD:       { name: "Iris", branch: "annamma", sex: "F" },
  stacy:       { name: "Stacy Daniel", branch: "annamma", sex: "F" },
  shawn:       { name: "Shawn Daniel", branch: "annamma", sex: "M" },
  joseM:       { name: "Jose John", branch: "annamma", sex: "M" },
  suja:        { name: "Suja John", branch: "annamma", sex: "F" },
  alan:        { name: "Alan John", branch: "annamma", sex: "M" },
  ashleyJ:     { name: "Ashley John", branch: "annamma", sex: "F" },
  susanM:      { name: "Susan", branch: "annamma", sex: "F", passed: true },
  roy:         { name: "Roy", branch: "annamma", sex: "M" },
  joby:        { name: "Joby", branch: "annamma", sex: "TBD" },
  lovely:      { name: "Lovely Abraham", branch: "annamma", sex: "F" },
  jonathanL:   { name: "Jonathan", branch: "annamma", sex: "M" },
  thomas:      { name: "Thomas", branch: "annamma", sex: "M", passed: true, note: "No children." },
  kunjuma:     { name: "Kunjuma (Aleyamma)", branch: "annamma", sex: "F" },
  sam:         { name: "Sam Chacko", branch: "annamma", sex: "M" },
  minnie:      { name: "Minnie (Anne)", branch: "annamma", sex: "F" },
  andrew:      { name: "Andrew", branch: "annamma", sex: "M" },
  ashleyS:     { name: "Ashley", branch: "annamma", sex: "F" },
  mercy:       { name: "Mercy Abraham", branch: "annamma", sex: "F" },
  johnAbraham: { name: "John Abraham", branch: "annamma", sex: "M" },
  david:       { name: "David Abraham", branch: "annamma", sex: "M" },
  debbieA:     { name: "Debbie Abraham", branch: "annamma", sex: "F" },
  lilly:       { name: "Kunjuamma (Lilly) Samuel", branch: "annamma", sex: "F" },
  babu:        { name: "Matthew (Babu) Samuel", branch: "annamma", sex: "M" },
  joshuaS:     { name: "Joshua Samuel", branch: "annamma", sex: "M" },
  jamieS:      { name: "Jamie Samuel", branch: "annamma", sex: "TBD" },
  pennamma:    { name: "Pennamma", branch: "annamma", sex: "F" },
  shibuP:      { name: "Shibu", branch: "annamma", sex: "TBD" },
  shiny:       { name: "Shiny", branch: "annamma", sex: "F" },
  shancy:      { name: "Shancy", branch: "annamma", sex: "TBD" },

  // ---- Chacko · Cherian Chacko's side & Graceamma's branch ----
  sharedGGF:    { name: "Cherian Ancestor", ph: true, branch: "cherian", sex: "M", note: "Father of brothers Iype Cherian and Graceamma's grandfather." },
  graceammaGF:  { name: "Graceamma's Grandfather", ph: true, branch: "cherian", sex: "M", note: "Brother of Iype Cherian (Anita Chacko's grandfather)." },
  graceammaDad: { name: "Graceamma's Father", ph: true, branch: "cherian", sex: "M", note: "First cousin of Cherian Chacko (Anita Chacko's father)." },
  graceamma:    { name: "Graceamma", branch: "cherian", sex: "F" },
  samachan:     { name: "Samachan", branch: "cherian", sex: "M" },
  sunny:        { name: "Sunny (Samuel)", branch: "cherian", sex: "M" },
  annS:         { name: "Ann", branch: "cherian", sex: "F" },
  alexanderS:   { name: "Alexander", branch: "cherian", sex: "M" },
  angelinaS:    { name: "Angelina", branch: "cherian", sex: "F" },
  israelS:      { name: "Israel", branch: "cherian", sex: "M" },
  eliasS:       { name: "Elias", branch: "cherian", sex: "M" },
  jensy:        { name: "Jensy", branch: "cherian", sex: "F" },
  chrisJ:       { name: "Chris", branch: "cherian", sex: "M" },
  joshuaJ:      { name: "Joshua", branch: "cherian", sex: "M" },
  hannahJ:      { name: "Hannah", branch: "cherian", sex: "F" },
  justinG:      { name: "Justin", branch: "cherian", sex: "M" },
  nizy:         { name: "Nizy", branch: "cherian", sex: "F" },
  eliG:         { name: "Eli", branch: "cherian", sex: "M" },
  judeG:        { name: "Jude", branch: "cherian", sex: "M" },

  chackoC:     { name: "Cherian Kothamangalathu Chacko", branch: "cherian", sex: "M", note: "Also listed as Chacko (Pudeachan)." },
  iype:        { name: "Iype Cherian", branch: "cherian", sex: "M", note: "Spelled Aipe in the 2002 spreadsheet." },
  annammaCh:   { name: "Annamma Cherian", branch: "cherian", sex: "F" },
  johnC:       { name: "John Cheriyan", branch: "cherian", sex: "M" },
  pannamma:    { name: "Pannamma", branch: "cherian", sex: "F" },
  marykutty:   { name: "Marykutty John", branch: "cherian", sex: "F" },
  matthew:     { name: "Matthew Varghese", branch: "cherian", sex: "M" },
  leena:       { name: "Leena", branch: "cherian", sex: "F", passed: true, note: "Marked deceased in the spreadsheet." },
  linish:      { name: "Linish", branch: "cherian", sex: "TBD" },
  joelJohn:    { name: "Joel John", branch: "cherian", sex: "M" },
  jollyJohn:   { name: "Jolly John", branch: "cherian", sex: "TBD" },
  georgekutty: { name: "Georgekutty", branch: "cherian", sex: "M" },
  susanG:      { name: "Susan", branch: "cherian", sex: "F" },
  joanna:      { name: "Joanna", branch: "cherian", sex: "F" },
  saramma:     { name: "Saramma", branch: "cherian", sex: "F" },
  sheba1:      { name: "Sheba", branch: "cherian", sex: "F" },
  shibuS:      { name: "Shibu", branch: "cherian", sex: "TBD" },
  shane:       { name: "Shane", branch: "cherian", sex: "M" },
  lissy:       { name: "Liccy", branch: "cherian", sex: "F" },
  joseL:       { name: "Jose", branch: "cherian", sex: "M" },
  joelL:       { name: "Joel", branch: "cherian", sex: "M" },
  joe:         { name: "Joe", branch: "cherian", sex: "M" },
  thungemma:   { name: "Thungemma", branch: "cherian", sex: "F" },
  alikutty:    { name: "Aleyamma (Alikutty)", branch: "cherian", sex: "F" },
  johnVC:      { name: "John (V.C.)", branch: "cherian", sex: "M" },
  pappachen:   { name: "Pappachen", branch: "cherian", sex: "M" },
  shirley:     { name: "Shirley", branch: "cherian", sex: "F" },
  samkutty:    { name: "Samkutty", branch: "cherian", sex: "M" },
  sheba2:      { name: "Sheba", branch: "cherian", sex: "F" },
  chinnamma:   { name: "Chinnamma", branch: "cherian", sex: "F" },
  kunyuamma:   { name: "Kunyu-amma", branch: "cherian", sex: "F" },
  biju:        { name: "Biju", branch: "cherian", sex: "M" },
  samuel:      { name: "Samuel", branch: "cherian", sex: "M" },
  ammini:      { name: "Ammini", branch: "cherian", sex: "F" },
  blessy:      { name: "Blessy", branch: "cherian", sex: "F" },
  benji:       { name: "Benji", branch: "cherian", sex: "M" },
  betty:       { name: "Betty", branch: "cherian", sex: "F" },
  prince:      { name: "Prince", branch: "cherian", sex: "M" },
  aaron:       { name: "Aaron", branch: "cherian", sex: "M" },
  bensy:       { name: "Bensy", branch: "cherian", sex: "TBD" },
  abrahamKA:   { name: "Abraham (K.A.)", branch: "cherian", sex: "M", note: "K.A. — A came from his mother Annamma." },
  carolyne:    { name: "Carolyne", branch: "cherian", sex: "F" },
  jaime:       { name: "Jaime Abraham", branch: "cherian", sex: "F" },
  josh:        { name: "Joshua Abraham", born: "1983-10-13", branch: "cherian", sex: "M" },
  rachelJ:     { name: "Rachel Abraham", branch: "cherian", sex: "F" },
  landon:      { name: "Landon Abraham", born: "2006?", branch: "cherian", sex: "M" },
  conner:      { name: "Conner Abraham", born: "2008?", branch: "cherian", sex: "M" },
  crew:        { name: "Crew Abraham", born: "2014?", branch: "cherian", sex: "M" },
  lucy:        { name: "Lucy Abraham", born: "2017-10?", branch: "cherian", sex: "F" },
  jennifer:    { name: "Jennifer Abraham", branch: "cherian", sex: "F" }
};

// Normalize defaults so every person always has sex ("M" | "F" | "TBD")
Object.values(PEOPLE).forEach((p) => {
  if (!p.sex) p.sex = "TBD";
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
