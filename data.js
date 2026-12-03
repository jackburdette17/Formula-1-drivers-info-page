// ---- Settings -------------------------------------------------------------
// Images live in the same folder as the HTML files. If you ever move them
// into a subfolder, change this one line (example: "images/").
const IMAGE_PATH = "";

// ---- Teams ----------------------------------------------------------------
// Logo file: <id>.jpg
// Lines marked VERIFY need a fact-check.
const TEAMS = [
  { id: "mercedes", name: "Mercedes", color: "#27F4D2",
    bio: "Mercedes is based in Brackley, England, and dominated the hybrid era with eight straight constructors' titles from 2014 to 2021. For 2026 the team pairs the experienced George Russell with Italian rookie-turned-second-year driver Kimi Antonelli, a young talent developed through its own junior program." },
  { id: "ferrari", name: "Ferrari", color: "#E8002D",
    bio: "Based in Maranello, Italy, Scuderia Ferrari is F1's oldest and most successful team and has competed in every championship season since 1950. Its 2026 lineup is Monaco's Charles Leclerc alongside seven-time World Champion Lewis Hamilton, who joined in 2025." },
  { id: "mclaren", name: "McLaren", color: "#FF8000",
    bio: "McLaren, founded by Bruce McLaren in 1963 and based in Woking, England, has returned to the front of the grid in recent seasons. Lando Norris, the reigning World Champion, and Australian Oscar Piastri make up one of the strongest lineups in the field." }, // VERIFY recent titles
  { id: "redbull", name: "Red Bull", color: "#3671C6",
    bio: "Red Bull Racing, based in Milton Keynes, England, entered F1 in 2005 and has won multiple drivers' and constructors' championships. Four-time World Champion Max Verstappen leads the team in 2026, joined by France's Isack Hadjar, who was promoted from Racing Bulls." },
  { id: "williams", name: "Williams", color: "#1868DB",
    bio: "Founded in 1977 by Frank Williams and Patrick Head and based in Grove, England, Williams has won nine constructors' championships and is working its way back up the grid. Alex Albon and Carlos Sainz give the team a pair of experienced race winners and strong development drivers." },
  { id: "racingbulls", name: "Racing Bulls", color: "#6692FF",
    bio: "Racing Bulls is Red Bull's sister team, based in Faenza, Italy, in the former Minardi factory, and it has also raced as Toro Rosso and AlphaTauri. It acts as a proving ground for young talent, with Liam Lawson of New Zealand and 2026 rookie Arvid Lindblad of Britain." },
  { id: "astonmartin", name: "Aston Martin", color: "#229971",
    bio: "Aston Martin, based at Silverstone, England, took its current name in 2021 and is owned by a consortium led by Lawrence Stroll. Its drivers are two-time World Champion Fernando Alonso, the most experienced driver on the grid, and Lawrence's son Lance Stroll, and it moves to Honda power in 2026." }, // VERIFY Honda
  { id: "haas", name: "Haas", color: "#B6BABD",
    bio: "Haas, owned by American businessman Gene Haas and based in Kannapolis, North Carolina, joined F1 in 2016 as the only U.S.-owned team on the grid at the time. In 2026 it fields Frenchman Esteban Ocon and young Briton Oliver Bearman." },
  { id: "audi", name: "Audi", color: "#F50537",
    bio: "Audi takes over the former Sauber team for 2026, running from the Swiss base in Hinwil while building its own power unit in Germany. The lineup mixes veteran Nico Hulkenberg of Germany with Brazil's Gabriel Bortoleto, who is entering his second F1 season." },
  { id: "alpine", name: "Alpine", color: "#00A1E8",
    bio: "Alpine is the French manufacturer team, with its chassis built in Enstone, England, in a factory that has raced under many names since the 1980s. For 2026 it fields France's Pierre Gasly and Argentina's Franco Colapinto, and it switches to Mercedes engines." }, // VERIFY Mercedes engines
  { id: "cadillac", name: "Cadillac", color: "#C9A227",
    bio: "Cadillac is the newest team on the grid, joining in 2026 as the eleventh team and backed by General Motors. It brings in a veteran lineup of Mexico's Sergio Perez and Finland's Valtteri Bottas, who have 16 grand prix wins between them." } // VERIFY
];

// ---- Drivers --------------------------------------------------------------
// Driver names are shown as text (no driver photos needed).
const DRIVERS = [
  { first: "george",   name: "George Russell",        team: "mercedes" },
  { first: "kimi",     name: "Kimi Antonelli",        team: "mercedes" },
  { first: "charles",  name: "Charles Leclerc",       team: "ferrari" },
  { first: "lewis",    name: "Lewis Hamilton",        team: "ferrari" },
  { first: "lando",    name: "Lando Norris",          team: "mclaren" },
  { first: "oscar",    name: "Oscar Piastri",         team: "mclaren" },
  { first: "max",      name: "Max Verstappen",        team: "redbull" },
  { first: "isack",    name: "Isack Hadjar",          team: "redbull" },
  { first: "alex",     name: "Alex Albon",            team: "williams" },
  { first: "carlos",   name: "Carlos Sainz",          team: "williams" },
  { first: "liam",     name: "Liam Lawson",           team: "racingbulls" },
  { first: "arvid",    name: "Arvid Lindblad",        team: "racingbulls" },
  { first: "fernando", name: "Fernando Alonso",       team: "astonmartin" },
  { first: "lance",    name: "Lance Stroll",          team: "astonmartin" },
  { first: "esteban",  name: "Esteban Ocon",          team: "haas" },
  { first: "oliver",   name: "Oliver Bearman",        team: "haas" },
  { first: "nico",     name: "Nico Hulkenberg",       team: "audi" },
  { first: "gabriel",  name: "Gabriel Bortoleto",     team: "audi" },
  { first: "pierre",   name: "Pierre Gasly",          team: "alpine" },
  { first: "franco",   name: "Franco Colapinto",      team: "alpine" },
  { first: "sergio",   name: "Sergio Perez",          team: "cadillac" },
  { first: "valtteri", name: "Valtteri Bottas",       team: "cadillac" }
];

// ---- Helpers --------------------------------------------------------------
const teamById = id => TEAMS.find(t => t.id === id);
const driversOf = teamId => DRIVERS.filter(d => d.team === teamId);

// Builds an <img> that swaps to a gray placeholder if the file is missing.
function makeImg(file, label, cls) {
  const wrap = document.createElement("div");
  wrap.className = "imgwrap " + (cls || "");
  const img = document.createElement("img");
  img.src = IMAGE_PATH + file;
  img.alt = label;
  img.onerror = () => {
    wrap.innerHTML = "";
    const ph = document.createElement("div");
    ph.className = "placeholder";
    ph.textContent = label;
    wrap.appendChild(ph);
  };
  wrap.appendChild(img);
  return wrap;
}

function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}
