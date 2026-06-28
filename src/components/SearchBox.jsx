import { useState } from "react";
import { Input, Button } from "antd";
import { useDispatch } from "react-redux";
import { fetchWeather } from "../redux/weatherSlice";

function SearchBox() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();

  function handleSearch() {
    if (city.trim() === "") {
      alert("Please enter a city name");
      return;
    }

    dispatch(fetchWeather(city));
  }

  return (
    <div className="flex gap-2 mb-5">
      <Input
        placeholder="Enter city name"
        value={city}
        onChange={(event) => setCity(event.target.value)}
      />

      <Button type="primary" onClick={handleSearch}>
        Search
      </Button>
    </div>
  );
}

export default SearchBox;