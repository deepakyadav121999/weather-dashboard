import React from 'react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatTime, formatWindSpeed, getWindDirection } from '../../utils/helpers';
import { TemperatureUnit } from '../../store/slices/settingsSlice';
import { HourlyForecastItem } from '../../types/weather';

interface WindChartProps {
  data: HourlyForecastItem[];
  unit: TemperatureUnit;
}

const WindChart: React.FC<WindChartProps> = ({ data, unit }) => {
  const chartData = data.map((item) => {
    const windSpeed = unit === 'fahrenheit' ? item.wind.speed * 2.237 : item.wind.speed * 3.6;
    return {
      time: formatTime(item.dt),
      speed: Math.round(windSpeed * 10) / 10,
      direction: getWindDirection(item.wind.deg),
      deg: item.wind.deg,
    };
  });

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis
          yAxisId="left"
          label={{
            value: `Wind Speed (${unit === 'fahrenheit' ? 'mph' : 'km/h'})`,
            angle: -90,
            position: 'insideLeft',
          }}
        />
        <Tooltip
          contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', border: '1px solid #ccc' }}
          formatter={(value: any, name: string) => {
            if (name === 'Direction') {
              return [value, 'Direction'];
            }
            return [value, name];
          }}
        />
        <Bar yAxisId="left" dataKey="speed" fill="#10B981" name="Wind Speed" />
        <Line
          yAxisId="left"
          type="monotone"
          dataKey="deg"
          stroke="#EF4444"
          strokeWidth={2}
          dot={false}
          name="Direction"
          hide
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default WindChart;

