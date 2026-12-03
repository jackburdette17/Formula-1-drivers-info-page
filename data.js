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
// Shown when a driver's name is clicked on the team page.
// born = YYYY-MM-DD (age is calculated automatically)
// karting = age they started karting. Lines marked VERIFY need a fact-check.
const DRIVERS = [
  { first: "george", name: "George Russell", team: "mercedes",
    born: "1998-02-15", place: "King's Lynn, England",
    karting: 7, // VERIFY
    bio: "George Russell came up through the Mercedes junior program, winning the GP3 and Formula 2 titles before his debut with Williams in 2019. He joined Mercedes in 2022 and has been a frontrunner there since, also serving as a director of the drivers' union." },
  { first: "kimi", name: "Kimi Antonelli", team: "mercedes",
    born: "2006-08-25", place: "Bologna, Italy",
    karting: 6, // VERIFY
    bio: "Kimi Antonelli was fast-tracked by Mercedes through the junior categories and stepped into F1 in 2025 as one of the youngest drivers ever to start a grand prix. 2026 is his second season with the team." },
  { first: "charles", name: "Charles Leclerc", team: "ferrari",
    born: "1997-10-16", place: "Monte Carlo, Monaco",
    karting: 4, // VERIFY
    bio: "Charles Leclerc is Monaco's most famous racing driver and a product of the Ferrari Driver Academy. He debuted with Sauber in 2018 and moved to Ferrari in 2019, where he has become the team's lead driver and a regular pole-position contender." },
  { first: "lewis", name: "Lewis Hamilton", team: "ferrari",
    born: "1985-01-07", place: "Stevenage, England",
    karting: 6, // VERIFY
    bio: "Lewis Hamilton is a seven-time World Champion and holds the all-time records for wins and poles. After twelve seasons at Mercedes, he moved to Ferrari in 2025, fulfilling a long-held ambition to drive for the Scuderia." },
  { first: "lando", name: "Lando Norris", team: "mclaren",
    born: "1999-11-13", place: "Bristol, England",
    karting: 7, // VERIFY
    bio: "Lando Norris has driven for McLaren since his debut in 2019 and grew into the team's leader as it returned to the front. He won his first Drivers' Championship in 2025 and starts 2026 as the reigning World Champion." },
  { first: "oscar", name: "Oscar Piastri", team: "mclaren",
    born: "2001-04-06", place: "Melbourne, Australia",
    karting: 11, // VERIFY
    bio: "Oscar Piastri won the Formula 3 and Formula 2 titles in consecutive seasons before debuting with McLaren in 2023. He took his first grand prix wins in 2024 and has been a title contender alongside Norris." },
  { first: "max", name: "Max Verstappen", team: "redbull",
    born: "1997-09-30", place: "Hasselt, Belgium",
    karting: 4, // VERIFY
    bio: "Max Verstappen made his F1 debut at 17 and became a grand prix winner in his first race for Red Bull in 2016. He won four straight World Championships from 2021 to 2024 and is under contract with the team through 2028." },
  { first: "isack", name: "Isack Hadjar", team: "redbull",
    born: "2004-09-28", place: "Paris, France",
    karting: 8, // VERIFY
    bio: "Isack Hadjar progressed through the Red Bull junior program and made his F1 debut with Racing Bulls in 2025, earning a podium that year. He was promoted to the senior Red Bull team for 2026, alongside Max Verstappen." },
  { first: "alex", name: "Alex Albon", team: "williams",
    born: "1996-03-23", place: "London, England",
    karting: 8, // VERIFY
    bio: "Alex Albon was born in London and races under the Thai flag. After a stint with Red Bull, he rebuilt his career at Williams from 2022 and has become the team's anchor as it works its way back up the grid." },
  { first: "carlos", name: "Carlos Sainz", team: "williams",
    born: "1994-09-01", place: "Madrid, Spain",
    karting: 8, // VERIFY
    bio: "Carlos Sainz is the son of two-time World Rally Champion Carlos Sainz Sr. He has won grands prix with Ferrari and Williams, and he joined Williams in 2025 after four seasons at Ferrari." },
  { first: "liam", name: "Liam Lawson", team: "racingbulls",
    born: "2002-02-11", place: "Hastings, New Zealand",
    karting: 7, // VERIFY
    bio: "Liam Lawson is a New Zealander from the Red Bull junior program who made his F1 debut as a substitute in 2023. He had a short early-season stint at Red Bull in 2025 before returning to Racing Bulls." },
  { first: "arvid", name: "Arvid Lindblad", team: "racingbulls",
    born: "2007-08-08", place: "London, England",
    karting: 7, // VERIFY
    bio: "Arvid Lindblad is a British driver of Swedish and Indian heritage from the Red Bull junior program. He is the only rookie on the 2026 grid and the youngest driver in the field." },
  { first: "fernando", name: "Fernando Alonso", team: "astonmartin",
    born: "1981-07-29", place: "Oviedo, Spain",
    karting: 3, // VERIFY
    bio: "Fernando Alonso is a two-time World Champion (2005 and 2006) and the most experienced driver on the grid. He has been with Aston Martin since 2023 and remains one of the sport's most competitive veterans." },
  { first: "lance", name: "Lance Stroll", team: "astonmartin",
    born: "1998-10-29", place: "Montreal, Canada",
    karting: 7, // VERIFY
    bio: "Lance Stroll is a Canadian driver who won the European Formula 3 title before reaching F1 with Williams in 2017. He has driven for the team now called Aston Martin since 2019, which is owned by his father's consortium." },
  { first: "esteban", name: "Esteban Ocon", team: "haas",
    born: "1996-09-17", place: "Evreux, France",
    karting: 4, // VERIFY
    bio: "Esteban Ocon won the GP3 title and reached F1 in 2016. He won the 2021 Hungarian Grand Prix with Alpine and moved to Haas in 2025, where he continues in 2026." },
  { first: "oliver", name: "Oliver Bearman", team: "haas",
    born: "2005-05-08", place: "Chelmsford, England",
    karting: 6, // VERIFY
    bio: "Oliver Bearman, a Ferrari Driver Academy member, made a standout F1 debut for Ferrari in Saudi Arabia in 2024 as a late substitute. He became a full-time Haas driver in 2025." },
  { first: "nico", name: "Nico Hulkenberg", team: "audi",
    born: "1987-08-19", place: "Emmerich am Rhein, Germany",
    karting: 8, // VERIFY
    bio: "Nico Hulkenberg is one of F1's most experienced drivers and won the 2015 24 Hours of Le Mans. He took his first F1 podium in 2025 with Sauber, which became the Audi works team for 2026." },
  { first: "gabriel", name: "Gabriel Bortoleto", team: "audi",
    born: "2004-10-14", place: "Osasco, Brazil",
    karting: 7, // VERIFY
    bio: "Gabriel Bortoleto won the 2023 Formula 3 and 2024 Formula 2 championships as a rookie in each. He debuted with Sauber in 2025 and now drives for the Audi team." },
  { first: "pierre", name: "Pierre Gasly", team: "alpine",
    born: "1996-02-07", place: "Rouen, France",
    karting: 7, // VERIFY
    bio: "Pierre Gasly won the 2020 Italian Grand Prix with AlphaTauri and has driven for Alpine since 2023. He is the team's lead driver heading into 2026." },
  { first: "franco", name: "Franco Colapinto", team: "alpine",
    born: "2003-05-27", place: "Pilar, Argentina",
    karting: 8, // VERIFY
    bio: "Franco Colapinto is Argentina's first F1 driver in over two decades. He debuted with Williams in 2024 and moved to Alpine in 2025, bringing a large fan following." },
  { first: "sergio", name: "Sergio Perez", team: "cadillac",
    born: "1990-01-26", place: "Guadalajara, Mexico",
    karting: 6, // VERIFY
    bio: "Sergio Perez is a Mexican veteran with six grand prix wins and is known for strong tire management. After driving for Red Bull from 2021 to 2024, he returns in 2026 to help launch the new Cadillac team." },
  { first: "valtteri", name: "Valtteri Bottas", team: "cadillac",
    born: "1989-08-28", place: "Nastola, Finland",
    karting: 5, // VERIFY
    bio: "Valtteri Bottas is a Finnish driver with ten grand prix wins, most of them during his five seasons as Lewis Hamilton's Mercedes teammate. He returns to the grid in 2026 as part of Cadillac's debut lineup." }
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

function ageFrom(isoDate) {
  const b = new Date(isoDate + "T00:00:00");
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  const m = now.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--;
  return age;
}

function getParam(name) {
  return new URLSearchParams(location.search).get(name);
}
