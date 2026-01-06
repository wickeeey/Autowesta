import React from 'react';
import { Wind, Thermometer, Cloud, Droplet, Gauge } from 'lucide-react';

export default function WeatherDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 p-8 flex items-center justify-center">
      <div className="grid grid-cols-2 gap-6 max-w-4xl w-full">
        {/* Windspeed */}
        <div className="bg-slate-700/30 backdrop-blur rounded-3xl p-8 border border-slate-600/30 flex flex-col items-center justify-center">
          <Wind className="w-16 h-16 text-white mb-4" strokeWidth={1.5} />
          <div className="text-7xl font-light text-white mb-2">
            12<span className="text-4xl">mph</span>
          </div>
          <div className="text-xl text-white font-light">Windspeed</div>
        </div>

        {/* Temperature */}
        <div className="bg-slate-700/30 backdrop-blur rounded-3xl p-8 border border-slate-600/30 flex flex-col items-center justify-center">
          <Thermometer className="w-16 h-16 text-white mb-4" strokeWidth={1.5} />
          <div className="text-7xl font-light text-white mb-2">
            21<span className="text-4xl">°</span>
          </div>
          <div className="text-xl text-white font-light">Temperature</div>
        </div>

        {/* Precipitation */}
        <div className="bg-slate-700/30 backdrop-blur rounded-3xl p-8 border border-slate-600/30 flex flex-col items-center justify-center">
          <Cloud className="w-16 h-16 text-white mb-4" strokeWidth={1.5} />
          <div className="relative">
            <div className="absolute -bottom-2 left-4 flex gap-2">
              <div className="w-1 h-4 bg-white rounded-full"></div>
              <div className="w-1 h-4 bg-white rounded-full"></div>
              <div className="w-1 h-4 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="text-7xl font-light text-white mb-2 mt-4">
            0,2<span className="text-4xl">mm</span>
          </div>
          <div className="text-xl text-white font-light">Precipitation</div>
        </div>

        {/* Humidity */}
        <div className="bg-slate-700/30 backdrop-blur rounded-3xl p-8 border border-slate-600/30 flex flex-col items-center justify-center">
          <Droplet className="w-16 h-16 text-white mb-4" strokeWidth={1.5} />
          <div className="text-7xl font-light text-white mb-2">
            81<span className="text-4xl">%</span>
          </div>
          <div className="text-xl text-white font-light">Humidity</div>
        </div>

        {/* Pressure */}
        <div className="bg-slate-700/30 backdrop-blur rounded-3xl p-8 border border-slate-600/30 flex flex-col items-center justify-center col-span-1">
          <Gauge className="w-16 h-16 text-white mb-4" strokeWidth={1.5} />
          <div className="text-7xl font-light text-white mb-2">1017</div>
          <div className="text-xl text-white font-light">Pressure</div>
        </div>
      </div>
    </div>
  );
}
