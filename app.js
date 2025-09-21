const { useState } = React;

const characters = [
    { name: "Luke Skywalker", height: "172", mass: "77", gender: "male" },
    { name: "Darth Vader", height: "202", mass: "136", gender: "male" },
    { name: "Leia Organa", height: "150", mass: "49", gender: "female" },
];

const planets = [
    { name: "Tatooine", climate: "arid", population: "200000" },
    { name: "Alderaan", climate: "temperate", population: "2000000000" },
    { name: "Hoth", climate: "frozen", population: "unknown" },
];

const starships = [
    { name: "Millennium Falcon", model: "YT-1300", crew: "4" },
    { name: "Star Destroyer", model: "Imperial I-class", crew: "47060" },
    { name: "X-wing", model: "T-65 X-wing", crew: "1" },
];

function CharacterCard({ c }) {
    return (
        <div className="col-md-4">
            <div className="card bg-dark text-light">
                <div className="card-body">
                    <h5 className="card-title">{c.name}</h5>
                    <p className="card-text">Height: {c.height}</p>
                    <p className="card-text">Mass: {c.mass}</p>
                    <p className="card-text">Gender: {c.gender}</p>
                </div>
            </div>
        </div>
    );
}

function PlanetCard({ p }) {
    return (
        <div className="col-md-4">
            <div className="card bg-dark text-light">
                <div className="card-body">
                    <h5 className="card-title">{p.name}</h5>
                    <p className="card-text">Climate: {p.climate}</p>
                    <p className="card-text">Population: {p.population}</p>
                </div>
            </div>
        </div>
    );
}

function StarshipCard({ s }) {
    return (
        <div className="col-md-4">
            <div className="card bg-dark text-light">
                <div className="card-body">
                    <h5 className="card-title">{s.name}</h5>
                    <p className="card-text">Model: {s.model}</p>
                    <p className="card-text">Crew: {s.crew}</p>
                </div>
            </div>
        </div>
    );
}

function App() {
    const [tab, setTab] = useState("characters");

    return (
        <div className="container">
            <h1>SWAPI Interface</h1>
            <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                    <a
                        className={`nav-link ${tab === "characters" ? "active" : ""}`}
                        onClick={() => setTab("characters")}
                    >
                        Characters
                    </a>
                </li>
                <li className="nav-item">
                    <a
                        className={`nav-link ${tab === "planets" ? "active" : ""}`}
                        onClick={() => setTab("planets")}
                    >
                        Planets
                    </a>
                </li>
                <li className="nav-item">
                    <a
                        className={`nav-link ${tab === "starships" ? "active" : ""}`}
                        onClick={() => setTab("starships")}
                    >
                        Starships
                    </a>
                </li>
            </ul>

            <div className="row">
                {tab === "characters" &&
                    characters.map((c, i) => <CharacterCard key={i} c={c} />)}

                {tab === "planets" &&
                    planets.map((p, i) => <PlanetCard key={i} p={p} />)}

                {tab === "starships" &&
                    starships.map((s, i) => <StarshipCard key={i} s={s} />)}
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
