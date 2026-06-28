import { Card, Statistic, Tag } from "antd";
import useWeatherInfo from "../hooks/useWeatherInfo";

function WeatherCard({ data }) {
  const weatherInfo = useWeatherInfo(data.current.weather_code);

  return (
    <Card className="w-full max-w-xl shadow-lg">
      <div className="text-center mb-6">
        <div className="text-6xl mb-2">{weatherInfo.icon}</div>

        <h2 className="text-2xl font-bold">
          {data.location.name}, {data.location.country}
        </h2>

        <Tag color="blue" className="mt-2">
          {weatherInfo.label}
        </Tag>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <Statistic
            title="Temperature"
            value={data.current.temperature_2m}
            suffix={data.current_units.temperature_2m}
          />
        </Card>

        <Card>
          <Statistic
            title="Humidity"
            value={data.current.relative_humidity_2m}
            suffix={data.current_units.relative_humidity_2m}
          />
        </Card>

        <Card>
          <Statistic
            title="Wind Speed"
            value={data.current.wind_speed_10m}
            suffix={data.current_units.wind_speed_10m}
          />
        </Card>
      </div>

      <p className="text-center text-gray-500 mt-5">
        Last updated: {data.current.time}
      </p>
    </Card>
  );
}

export default WeatherCard;