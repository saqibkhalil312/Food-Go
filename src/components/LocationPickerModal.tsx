import React, { useState } from 'react';
import {
  MapPin,
  Crosshair,
  X,
  Check,
  Building2,
  Navigation,
  Sparkles,
  Search,
  ChevronRight,
  Download,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { CITY_PRESETS, GOOGLE_PLAY_CUSTOMER_APP_URL } from '../data/restaurantsData';

export const LocationPickerModal: React.FC = () => {
  const {
    userLocation,
    isLocationPickerOpen,
    setIsLocationPickerOpen,
    requestUserLocation,
    isDetectingLocation,
    selectManualCity,
  } = useFoodGo();

  const [selectedCityId, setSelectedCityId] = useState<string>(() => {
    const matched = CITY_PRESETS.find(
      (c) => c.cityName.toLowerCase() === userLocation.city.toLowerCase()
    );
    return matched ? matched.id : CITY_PRESETS[0].id;
  });

  const [searchAreaQuery, setSearchAreaQuery] = useState('');

  if (!isLocationPickerOpen) return null;

  const currentPreset =
    CITY_PRESETS.find((c) => c.id === selectedCityId) || CITY_PRESETS[0];

  const filteredAreas = currentPreset.popularAreas.filter((area) =>
    area.name.toLowerCase().includes(searchAreaQuery.toLowerCase())
  );

  const handleUseGps = async () => {
    const success = await requestUserLocation();
    if (success) {
      setIsLocationPickerOpen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fadeIn">
      <div
        id="location-picker-modal"
        className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-white flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-600/30 border border-red-500/40 flex items-center justify-center text-red-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white leading-tight">
                Select Your Delivery Location
              </h3>
              <p className="text-xs text-stone-300">
                Find restaurants & pizza shops closest to you
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsLocationPickerOpen(false)}
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* GPS Auto-Detect Button */}
          <div className="bg-gradient-to-r from-red-50 to-amber-50 border border-red-200/80 p-4 rounded-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Crosshair className={`w-5 h-5 ${isDetectingLocation ? 'animate-spin' : ''}`} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-stone-900 flex items-center gap-1.5">
                    <span>Auto-Detect Current GPS Location</span>
                    <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded font-black uppercase">
                      Recommended
                    </span>
                  </h4>
                  <p className="text-xs text-stone-600 mt-0.5">
                    Accurately sorts closest pizza shops & restaurants with instant delivery estimates.
                  </p>
                </div>
              </div>
              <button
                id="btn-detect-gps-location"
                onClick={handleUseGps}
                disabled={isDetectingLocation}
                className="bg-stone-900 hover:bg-red-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
              >
                <Crosshair className="w-3.5 h-3.5" />
                <span>{isDetectingLocation ? 'Locating...' : 'Use My GPS'}</span>
              </button>
            </div>

            {userLocation.isLiveGps && (
              <div className="mt-3 pt-3 border-t border-red-200/60 flex items-center gap-2 text-xs text-emerald-700 font-semibold">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Currently using Live GPS Pinpoint: {userLocation.areaName}</span>
              </div>
            )}
          </div>

          {/* City Selection Tabs */}
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">
              Select City
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {CITY_PRESETS.map((preset) => {
                const isSelected = selectedCityId === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => {
                      setSelectedCityId(preset.id);
                      setSearchAreaQuery('');
                    }}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-stone-900 text-white border-stone-900 shadow-md'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200'
                    }`}
                  >
                    <div className="text-xs font-bold truncate">{preset.cityName}</div>
                    <div
                      className={`text-[10px] truncate ${
                        isSelected ? 'text-amber-400' : 'text-stone-600'
                      }`}
                    >
                      {preset.popularAreas.length} Hubs
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Area / Sector Search */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-stone-600 uppercase tracking-wider">
                Popular Sectors & Areas in {currentPreset.cityName}
              </label>
              <span className="text-[11px] text-stone-600">
                Click area to set location
              </span>
            </div>

            <div className="relative mb-3">
              <Search className="w-4 h-4 text-stone-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchAreaQuery}
                onChange={(e) => setSearchAreaQuery(e.target.value)}
                placeholder={`Search areas in ${currentPreset.cityName} (e.g. F-7, Saddar, Gulberg)...`}
                className="w-full pl-9 pr-4 py-2 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
              />
            </div>

            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {filteredAreas.map((area) => {
                const isCurrent =
                  userLocation.city.toLowerCase() === currentPreset.cityName.toLowerCase() &&
                  userLocation.areaName.includes(area.name);

                return (
                  <button
                    key={area.name}
                    onClick={() =>
                      selectManualCity(currentPreset.cityName, area.name, {
                        lat: area.lat,
                        lng: area.lng,
                      })
                    }
                    className={`w-full p-2.5 rounded-xl border flex items-center justify-between transition-all text-left cursor-pointer ${
                      isCurrent
                        ? 'bg-red-50 border-red-300 text-red-900 font-bold'
                        : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin
                        className={`w-4 h-4 ${
                          isCurrent ? 'text-red-600' : 'text-stone-600'
                        }`}
                      />
                      <div>
                        <div className="text-xs font-semibold">{area.name}</div>
                        <div className="text-[10px] text-stone-600">
                          {currentPreset.cityName}, Pakistan
                        </div>
                      </div>
                    </div>
                    {isCurrent ? (
                      <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded-md">
                        Selected
                      </span>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-stone-600" />
                    )}
                  </button>
                );
              })}

              {filteredAreas.length === 0 && (
                <div className="p-4 text-center text-xs text-stone-600 bg-stone-50 rounded-xl">
                  No areas matching "{searchAreaQuery}". Click below to use city center.
                  <button
                    onClick={() =>
                      selectManualCity(currentPreset.cityName, currentPreset.defaultArea)
                    }
                    className="block mx-auto mt-2 text-xs font-bold text-red-600 hover:underline"
                  >
                    Use {currentPreset.defaultArea}, {currentPreset.cityName}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer: Google Play App CTA */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="text-stone-600 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Need real-time live map rider tracking on your phone?</span>
          </div>
          <a
            href={GOOGLE_PLAY_CUSTOMER_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-2 shadow-xs transition-colors shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Get the Customer App</span>
          </a>
        </div>
      </div>
    </div>
  );
};
