import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatTime, convertTemperature } from '../../utils/helpers';
import { TemperatureUnit } from '../../store/slices/settingsSlice';
import { HourlyForecastItem } from '../../types/weather';

interface TemperatureChartProps {
  data: HourlyForecastItem[];
  unit: TemperatureUnit;
}

const TemperatureChart: React.FC<TemperatureChartProps> = ({ data, unit }) => {
  const chartData = data.map((item) => ({
    time: formatTime(item.dt),
    temp: Math.round(convertTemperature(item.main.temp, unit)),
    feelsLike: Math.round(convertTemperature(item.main.feels_like, unit)),
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis
          label={{ value: `Temperature (°${unit === 'fahrenheit' ? 'F' : 'C'})`, angle: -90, position: 'insideLeft' }}
        />
        <Tooltip
          contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #ccc' }}
        />
        <Line
          type="monotone"
          dataKey="temp"
          stroke="#4F46E5"
          strokeWidth={2}
          dot={{ r: 4 }}
          name="Temperature"
        />
        <Line
          type="monotone"
          dataKey="feelsLike"
          stroke="#818CF8"
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={{ r: 4 }}
          name="Feels Like"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default TemperatureChart;

