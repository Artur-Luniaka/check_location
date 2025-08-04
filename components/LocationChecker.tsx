"use client";

import { useState } from "react";
import {
  MapPin,
  Loader2,
  AlertCircle,
  Navigation,
  Globe,
  X,
  Eye,
  EyeOff,
} from "lucide-react";

interface LocationData {
  latitude: number;
  longitude: number;
}

interface IPLocationData {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

export default function LocationChecker() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [ipLocation, setIpLocation] = useState<IPLocationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [ipLoading, setIpLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ipError, setIpError] = useState<string | null>(null);
  const [showLocation, setShowLocation] = useState(true);
  const [showIpLocation, setShowIpLocation] = useState(true);

  const getCurrentLocation = () => {
    setLoading(true);
    setError(null);
    setLocation(null);

    if (!navigator.geolocation) {
      setError("Геолокация не поддерживается вашим браузером");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          setLocation({
            latitude,
            longitude,
          });
        } catch (error) {
          setError("Ошибка при получении координат");
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        let errorMessage = "Неизвестная ошибка";

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Доступ к геолокации запрещен";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Информация о местоположении недоступна";
            break;
          case error.TIMEOUT:
            errorMessage = "Превышено время ожидания";
            break;
        }

        setError(errorMessage);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  const getLocationByIP = async () => {
    setIpLoading(true);
    setIpError(null);
    setIpLocation(null);

    try {
      const response = await fetch("https://ipapi.co/json/");

      if (!response.ok) {
        throw new Error("Ошибка получения данных по IP");
      }

      const data = await response.json();

      if (data.latitude && data.longitude) {
        setIpLocation({
          latitude: data.latitude,
          longitude: data.longitude,
          city: data.city || "Неизвестный город",
          country: data.country_name || "Неизвестная страна",
        });
      } else {
        throw new Error("Не удалось получить координаты по IP");
      }
    } catch (error) {
      console.error("Ошибка при получении местоположения по IP:", error);
      setIpError("Не удалось определить местоположение по IP");
    } finally {
      setIpLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4 relative overflow-hidden">
      {/* Анимированный фон */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="max-w-2xl w-full mx-auto relative z-10">
        <div className="gradient-card rounded-2xl shadow-2xl p-4 sm:p-8 fade-in">
          {/* Заголовок */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 gradient-bg rounded-full mb-4">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Определение местоположения
            </h1>
            <p className="text-gray-300 text-sm">
              Получите точные координаты вашего местоположения
            </p>
          </div>

          {/* Кнопки */}
          <div className="space-y-4 mb-8">
            <button
              onClick={getCurrentLocation}
              disabled={loading}
              className="gradient-button w-full text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-3 text-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Получение координат...
                </>
              ) : (
                <>
                  <Navigation className="w-5 h-5" />
                  Получить точное местоположение
                </>
              )}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-800 text-gray-400">или</span>
              </div>
            </div>

            <button
              onClick={getLocationByIP}
              disabled={ipLoading}
              className="w-full bg-gray-700 hover:bg-gray-600 disabled:bg-gray-600 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-3 text-lg transition-all duration-200"
            >
              {ipLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Получение данных по IP...
                </>
              ) : (
                <>
                  <Globe className="w-5 h-5" />
                  Определить примерное местоположение по IP
                </>
              )}
            </button>
          </div>

          {/* Ошибки */}
          {error && (
            <div className="glass rounded-xl p-4 mb-6 border-l-4 border-red-500 fade-in">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-red-200 mb-1">
                    Ошибка геолокации
                  </p>
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}

          {ipError && (
            <div className="glass rounded-xl p-4 mb-6 border-l-4 border-orange-500 fade-in">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-orange-200 mb-1">
                    Ошибка IP-геолокации
                  </p>
                  <p className="text-orange-300 text-sm">{ipError}</p>
                </div>
              </div>
            </div>
          )}

          {/* Результаты точной геолокации */}
          {location && showLocation && (
            <div className="space-y-6 fade-in">
              {/* Заголовок секции с кнопкой скрытия */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Результаты точной геолокации
                </h3>
                <button
                  onClick={() => setShowLocation(false)}
                  className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
                  title="Скрыть результаты"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Координаты */}
              <div className="glass rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">
                    Точные координаты
                  </h2>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-300 font-medium">Широта</span>
                    <span className="text-blue-400 font-mono text-lg">
                      {location.latitude.toFixed(6)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-300 font-medium">Долгота</span>
                    <span className="text-purple-400 font-mono text-lg">
                      {location.longitude.toFixed(6)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Карта */}
              <div className="glass rounded-xl p-6 shadow-2xl border-2 border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center shadow-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    Карта местоположения
                  </h2>
                </div>
                <div className="map-container aspect-[3/4] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden border-2 border-white/20">
                  <iframe
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                      location.longitude - 0.01
                    },${location.latitude - 0.01},${
                      location.longitude + 0.01
                    },${location.latitude + 0.01}&layer=mapnik&marker=${
                      location.latitude
                    },${location.longitude}`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Карта местоположения"
                    className="rounded-2xl"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Кнопка показа скрытых результатов точной геолокации */}
          {location && !showLocation && (
            <div className="fade-in">
              <button
                onClick={() => setShowLocation(true)}
                className="w-full p-4 glass rounded-xl border-2 border-dashed border-gray-600 hover:border-gray-500 transition-colors duration-200 group"
              >
                <div className="flex items-center justify-center gap-3 text-gray-400 group-hover:text-white">
                  <Eye className="w-5 h-5" />
                  <span className="font-medium">
                    Показать результаты точной геолокации
                  </span>
                </div>
              </button>
            </div>
          )}

          {/* Отступ между блоками */}
          {location && ipLocation && <div className="h-8"></div>}

          {/* Результаты IP-геолокации */}
          {ipLocation && showIpLocation && (
            <div className="space-y-6 fade-in">
              {/* Заголовок секции с кнопкой скрытия */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  Результаты IP-геолокации
                </h3>
                <button
                  onClick={() => setShowIpLocation(false)}
                  className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
                  title="Скрыть результаты"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Адрес */}
              <div className="glass rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">
                    Примерный адрес
                  </h2>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-300 font-medium">Город</span>
                    <span className="text-orange-400 font-medium text-lg">
                      {ipLocation.city}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-300 font-medium">Страна</span>
                    <span className="text-orange-400 font-medium text-lg">
                      {ipLocation.country}
                    </span>
                  </div>
                </div>
              </div>

              {/* Координаты IP */}
              <div className="glass rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-white">
                    Примерные координаты
                  </h2>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-300 font-medium">Широта</span>
                    <span className="text-orange-400 font-mono text-lg">
                      {ipLocation.latitude.toFixed(6)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-300 font-medium">Долгота</span>
                    <span className="text-orange-400 font-mono text-lg">
                      {ipLocation.longitude.toFixed(6)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Карта IP */}
              <div className="glass rounded-xl p-6 shadow-2xl border-2 border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    Карта примерного местоположения
                  </h2>
                </div>
                <div className="map-container aspect-[3/4] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden border-2 border-white/20">
                  <iframe
                    src={`https://www.google.com/maps?q=${ipLocation.latitude},${ipLocation.longitude}&z=14&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Карта примерного местоположения"
                    className="rounded-2xl"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Кнопка показа скрытых результатов IP-геолокации */}
          {ipLocation && !showIpLocation && (
            <div className="fade-in">
              <button
                onClick={() => setShowIpLocation(true)}
                className="w-full p-4 glass rounded-xl border-2 border-dashed border-gray-600 hover:border-gray-500 transition-colors duration-200 group"
              >
                <div className="flex items-center justify-center gap-3 text-gray-400 group-hover:text-white">
                  <Eye className="w-5 h-5" />
                  <span className="font-medium">
                    Показать результаты IP-геолокации
                  </span>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
