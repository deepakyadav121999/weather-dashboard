import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatTime } from '../../utils/helpers';
import { HourlyForecastItem } from '../../types/weather';

interface PrecipitationChartProps {
  data: HourlyForecastItem[];
}

const PrecipitationChart: React.FC<PrecipitationChartProps> = ({ data }) => {
  const chartData = data.map((item) => ({
    time: formatTime(item.dt),
    rain: item.rain?.['1h'] || 0,
    snow: item.snow?.['1h'] || 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis label={{ value: 'Precipitation (mm)', angle: -90, position: 'insideLeft' }} />
        <Tooltip
          contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #ccc' }}
        />
        <Bar dataKey="rain" fill="#3B82F6" name="Rain (mm)" />
        <Bar dataKey="snow" fill="#93C5FD" name="Snow (mm)" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default PrecipitationChart;

