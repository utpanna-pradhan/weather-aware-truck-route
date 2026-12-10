
import { useState } from "react";
import {
  fetchRoutes,
  fetchWeather,
} from "./services/api";
import {
  MapPin,
  Navigation,
  Truck,
  CloudRain,
  Wind,
  Clock,
  Route,
  ArrowUpRight,
  Loader2,
  ShieldCheck,
  Gauge,
  Compass,
  CloudSun,
  AlertCircle,
} from "lucide-react";
import "./App.css";

function App() {
  const [origin, setOrigin] = useState("Sambalpur, Odisha, India");
  const [destination, setDestination] = useState(
    "Bhubaneswar, Odisha, India"
  );

  const [routes, setRoutes] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setRoutes([]);
    setWeather(null);

    try {
      const routeData = await fetchRoutes(origin, destination);

      setRoutes(routeData.routes || []);

      const weatherData = await fetchWeather(
        routeData.origin.latitude,
        routeData.origin.longitude
      );

      setWeather(weatherData.weather);
    } catch (err) {
      console.error("API Error:", err.response?.data || err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Unable to analyze this journey."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (minutes) => {
    if (!minutes) return "N/A";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = Math.round(minutes % 60);

    return hours > 0
      ? `${hours}h ${remainingMinutes}m`
      : `${remainingMinutes} min`;
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="navbar">
        <a href="/" className="brand">
          <div className="brand-icon">
            <Navigation size={21} />
          </div>
          <div>
            <span className="brand-name">NEXROUTE</span>
            <span className="brand-caption">INTELLIGENT LOGISTICS</span>
          </div>
        </a>

        <div className="nav-center">
          <span className="live-indicator" />
          SYSTEM OPERATIONAL
        </div>

        <div className="nav-right">
          <span className="nav-version">PLATFORM 1.0</span>
          <div className="profile-icon">TR</div>
        </div>
      </nav>

      <main className="dashboard">
        <section className="hero-section">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              SMART TRANSPORTATION INTELLIGENCE
            </div>

            <h1>
              Every mile.
              <br />
              <span>Smarter. Safer.</span>
            </h1>

            <p className="hero-description">
              Intelligent truck routing powered by real-time
              weather insights, route analytics, and journey
              intelligence.
            </p>

            <div className="hero-features">
              <span>
                <ShieldCheck size={15} />
                Weather-aware planning
              </span>
              <span>
                <Gauge size={15} />
                Route intelligence
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="visual-glow" />

            <div className="truck-visual">
              <Truck size={82} strokeWidth={1.1} />
            </div>

            <div className="floating-chip chip-top">
              <span className="chip-dot" />
              ROUTE OPTIMIZATION
            </div>

            <div className="floating-chip chip-bottom">
              <CloudSun size={17} />
              WEATHER INTELLIGENCE
            </div>
          </div>
        </section>

        <section className="search-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">JOURNEY CONFIGURATION</span>
              <h2>Plan your journey</h2>
              <p>Enter your transportation details to begin.</p>
            </div>

            <div className="panel-icon">
              <Compass size={23} />
            </div>
          </div>

          <form onSubmit={handleSearch}>
            <div className="form-grid">
              <div className="field-group">
                <label>
                  <MapPin size={15} />
                  ORIGIN LOCATION
                </label>

                <input
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="Enter starting location"
                  required
                />
              </div>

              <div className="field-group">
                <label>
                  <Navigation size={15} />
                  DESTINATION
                </label>

                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Enter destination"
                  required
                />
              </div>
            </div>

            <div className="form-footer">
              <div className="form-note">
                <ShieldCheck size={16} />
                Route data is analyzed through connected services.
              </div>

              <button
                className="analyze-button"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="spin" size={18} />
                    Analyzing journey
                  </>
                ) : (
                  <>
                    Analyze journey
                    <ArrowUpRight size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {error && (
          <div className="error-panel">
            <AlertCircle size={20} />
            <div>
              <strong>Journey analysis failed</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        <section className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon purple">
              <Route size={20} />
            </div>
            <span className="metric-label">ROUTES GENERATED</span>
            <strong>{routes.length || "—"}</strong>
            <span className="metric-foot">Available route options</span>
          </div>

          <div className="metric-card">
            <div className="metric-icon blue">
              <CloudRain size={20} />
            </div>
            <span className="metric-label">WEATHER STATUS</span>
            <strong>{weather ? "Active" : "—"}</strong>
            <span className="metric-foot">Forecast data availability</span>
          </div>

          <div className="metric-card">
            <div className="metric-icon orange">
              <Truck size={20} />
            </div>
            <span className="metric-label">TRANSPORT MODE</span>
            <strong>HGV</strong>
            <span className="metric-foot">Heavy goods vehicle</span>
          </div>

          <div className="metric-card">
            <div className="metric-icon green">
              <ShieldCheck size={20} />
            </div>
            <span className="metric-label">SAFETY ANALYSIS</span>
            <strong>{weather ? "Ready" : "Pending"}</strong>
            <span className="metric-foot">Weather risk assessment</span>
          </div>
        </section>

        {routes.length > 0 && (
          <section className="results-section">
            <div className="results-heading">
              <div>
                <span className="section-kicker">ROUTE INTELLIGENCE</span>
                <h2>Available routes</h2>
                <p>
                  {origin} <span className="inline-arrow">→</span>{" "}
                  {destination}
                </p>
              </div>

              <span className="result-count">
                {routes.length} OPTIONS FOUND
              </span>
            </div>

            <div className="routes-grid">
              {routes.map((route, index) => (
                <article className="route-card" key={route.route_id}>
                  <div className="route-card-top">
                    <div className="route-icon">
                      <Navigation size={20} />
                    </div>
                    <span className="route-number">
                      ROUTE 0{index + 1}
                    </span>
                    <span className="route-arrow">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>

                  <h3>{route.name}</h3>
                  <p className="route-subtitle">
                    Heavy vehicle route
                  </p>

                  <div className="route-stats">
                    <div>
                      <span>DISTANCE</span>
                      <strong>
                        {route.distance_miles ?? "N/A"}
                        <small> mi</small>
                      </strong>
                    </div>

                    <div>
                      <span>EST. DURATION</span>
                      <strong>
                        {formatDuration(route.duration_minutes)}
                      </strong>
                    </div>
                  </div>

                  <div className="route-card-footer">
                    <span>
                      <MapPin size={14} />
                      {route.geometry?.coordinates?.length || 0} map points
                    </span>
                    <span className="route-status">
                      ROUTE FOUND
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {weather && (
          <section className="weather-section">
            <div className="results-heading">
              <div>
                <span className="section-kicker">ATMOSPHERIC INTELLIGENCE</span>
                <h2>Weather overview</h2>
                <p>Forecast data for your selected origin coordinates.</p>
              </div>

              <div className="weather-icon-large">
                <CloudSun size={28} />
              </div>
            </div>

            <div className="weather-location">
              <MapPin size={16} />
              {weather.latitude}, {weather.longitude}
            </div>

            <div className="weather-grid">
              {weather.hourly?.time?.slice(0, 3).map((time, index) => (
                <article className="weather-card" key={time}>
                  <span className="weather-time">{time}</span>

                  <div className="weather-symbol">
                    <CloudRain size={25} />
                  </div>

                  <div className="weather-data">
                    <div>
                      <Wind size={15} />
                      <span>Wind speed</span>
                      <strong>
                        {weather.hourly.wind_speed_10m?.[index] ?? "N/A"}
                      </strong>
                    </div>

                    <div>
                      <CloudRain size={15} />
                      <span>Rainfall</span>
                      <strong>
                        {weather.hourly.rain?.[index] ?? "N/A"}
                      </strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {!routes.length && !loading && !error && (
          <section className="empty-state">
            <div className="empty-icon">
              <Route size={30} />
            </div>
            <h3>Your journey starts here</h3>
            <p>
              Configure your origin and destination above to
              generate route intelligence and weather insights.
            </p>
          </section>
        )}

        {loading && (
          <div className="loading-state">
            <div className="loading-ring" />
            <h3>Analyzing your journey</h3>
            <p>Connecting routing and weather intelligence services...</p>
          </div>
        )}

        <footer className="footer">
          <div className="footer-brand">
            NEXROUTE <span>INTELLIGENT LOGISTICS</span>
          </div>
          <span>Built for safer journeys. © 2026</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
