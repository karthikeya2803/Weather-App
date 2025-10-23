import { useState } from "react";
import axios from "axios"

function WeatherApp() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function changeCity(e) {
        setCity(e.target.value);
    }

    const fetchWeather = async () => {
        setLoading(true);
        setError("");
        setWeather(null);
        try {
            let apikey = "cd696b3ee615a21fb28ee7c1df1ab4d9";
            let response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`);
            setWeather(response.data);
        } catch (error) {
            setError("Invalid city name or unable to fetch weather.");
        } finally {
            setLoading(false);
        }
    };

    function changeWeather() {
        if (city.trim() === "") {
            setError("Please enter a city name.");
            setWeather(null);
            return;
        }
        fetchWeather();
    }

    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center bg-light" style={{ minHeight: '100vh', overflow: 'hidden' }}>
            <div className="row w-100 justify-content-center" style={{ width: '100%' }}>
                <div className="col-12 col-sm-10 col-md-8 col-lg-6" style={{ margin: '0 auto', maxHeight: '90vh', overflowY: 'auto' }}>
                    <div className="card shadow-lg border-0" style={{ minWidth: '350px', margin: '24px auto', maxHeight: '85vh', overflowY: 'auto', background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)' }}>
                        <div className="card-body">
                            <h1 className="card-title text-center mb-4 fw-bold" style={{ color: '#3a3a3a', textShadow: '1px 1px 8px #fff' }}>Weather App</h1>
                            <div className="mb-3">
                                <label htmlFor="city" className="form-label fw-semibold" style={{ color: '#6a0572' }}>Enter City Name:</label>
                                <input
                                    type="text"
                                    id="city"
                                    className="form-control border-2 border-warning"
                                    style={{ background: 'rgba(255,255,255,0.85)' }}
                                    value={city}
                                    onChange={changeCity}
                                    placeholder="e.g. London"
                                    onKeyDown={e => { if (e.key === 'Enter') changeWeather(); }}
                                />
                            </div>
                            <div className="d-grid gap-2 mb-3">
                                <button type="submit" className="btn btn-warning btn-lg fw-bold shadow" onClick={changeWeather} disabled={loading}>
                                    {loading ? (
                                        <span className="spinner-border spinner-border-sm text-primary" role="status" aria-hidden="true"></span>
                                    ) : (
                                        "Get Weather"
                                    )}
                                </button>
                            </div>
                            {error && (
                                <div className="alert alert-danger text-center fw-semibold" role="alert" style={{ background: 'rgba(255,0,0,0.1)' }}>
                                    {error}
                                </div>
                            )}
                            {weather && weather.main && (
                                <div className="mt-4 p-3 rounded-4" style={{ background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
                                    <h4 className="text-center fw-bold" style={{ color: '#6a0572' }}>Weather in {weather.name}, {weather.sys.country}</h4>
                                    <div className="d-flex flex-column align-items-center">
                                        <h2 className="fw-bold" style={{ color: '#ff6e7f' }}>{Math.round(weather.main.temp)}&deg;C</h2>
                                        <p className="mb-1 fw-semibold" style={{ color: '#3a3a3a' }}>{weather.weather[0].main} ({weather.weather[0].description})</p>
                                        <p className="mb-1">Humidity: <span className="fw-bold text-primary">{weather.main.humidity}%</span></p>
                                        <p className="mb-1">Wind: <span className="fw-bold text-success">{weather.wind.speed} m/s</span></p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}
export default WeatherApp;