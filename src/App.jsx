import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Button, Card, Input, Spin, Tag } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { getWeather } from "./redux/weatherSlice";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const inputRef = useRef(null);

  const dispatch = useDispatch();

  const { data, loading, error, recentSearches } = useSelector(
    (state) => state.weather
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSearch = useCallback(() => {
    if (city.trim() === "") {
      return;
    }

    dispatch(getWeather(city.trim()));
    setCity("");
  }, [city, dispatch]);

  return (
    <div className="min-h-screen bg-slate-100 p-6 flex flex-col items-center">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-800">
            Weather Dashboard
          </h1>
          <p className="text-slate-500 mt-2">
            Search any city and view the current weather.
          </p>
        </div>

        <Card className="shadow-md mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              ref={inputRef}
              size="large"
              placeholder="Enter city name, e.g. Dubai"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onPressEnter={handleSearch}
            />

            <Button
              type="primary"
              size="large"
              onClick={handleSearch}
              loading={loading}
            >
              Search
            </Button>
          </div>

          {recentSearches.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-slate-500 mb-2">Recent searches:</p>

              <div className="flex gap-2 flex-wrap">
                {recentSearches.map((item) => (
                  <Tag
                    key={item}
                    color="blue"
                    className="cursor-pointer"
                    onClick={() => dispatch(getWeather(item))}
                  >
                    {item}
                  </Tag>
                ))}
              </div>
            </div>
          )}
        </Card>

        {error && (
          <Alert
            message="Error"
            description={error}
            type="error"
            showIcon
            className="mb-6"
          />
        )}

        {loading && (
          <div className="flex justify-center mt-10">
            <Spin size="large" />
          </div>
        )}

        {!loading && data && (
          <div className="flex justify-center">
            <WeatherCard data={data} />
          </div>
        )}

        {!loading && !data && !error && (
          <Card className="text-center shadow-sm">
            <p className="text-slate-500">
              Search for a city to see the weather.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}

export default App;