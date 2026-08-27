import axios from 'axios'

const weatherClient = axios.create({
  baseURL: 'https://api.openweathermap.org/data/2.5',
  timeout: 10000,
})

const koreanCityAliases = {
  서울: 'Seoul,KR',
  부산: 'Busan,KR',
  대구: 'Daegu,KR',
  인천: 'Incheon,KR',
  광주: 'Gwangju,KR',
  대전: 'Daejeon,KR',
  울산: 'Ulsan,KR',
  세종: 'Sejong,KR',
  수원: 'Suwon,KR',
  제주: 'Jeju City,KR',
  춘천: 'Chuncheon,KR',
  강릉: 'Gangneung,KR',
  전주: 'Jeonju,KR',
  청주: 'Cheongju,KR',
  창원: 'Changwon,KR',
  포항: 'Pohang,KR',
}

const getApiKey = () => {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

  if (!apiKey) {
    throw new Error('VITE_OPENWEATHER_API_KEY가 설정되지 않았습니다.')
  }

  return apiKey
}

const normalizeWeather = (data) => ({
  id: String(data.id),
  name: data.name.replace(/-si$/i, ''),
  country: data.sys?.country ?? '',
  temp: Math.round(data.main.temp),
  feelsLike: Math.round(data.main.feels_like),
  tempMin: Math.round(data.main.temp_min),
  tempMax: Math.round(data.main.temp_max),
  humidity: data.main.humidity,
  status: data.weather[0]?.description ?? '정보 없음',
  icon: data.weather[0]?.icon ?? '',
  windSpeed: data.wind?.speed ?? 0,
})

const requestWeather = async (params) => {
  const { data } = await weatherClient.get('/weather', {
    params: {
      ...params,
      appid: getApiKey(),
      units: 'metric',
      lang: 'kr',
    },
  })

  return normalizeWeather(data)
}

export const getWeatherByCity = async (city) => {
  const trimmedCity = city.trim()
  const weather = await requestWeather({ q: koreanCityAliases[trimmedCity] ?? trimmedCity })

  return {
    ...weather,
    name: /[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(trimmedCity) ? trimmedCity : weather.name,
  }
}

export const getWeatherById = (cityId) => requestWeather({ id: cityId })

export const getWeatherByCoords = (latitude, longitude) =>
  requestWeather({ lat: latitude, lon: longitude })

export const getForecastById = async (cityId) => {
  const { data } = await weatherClient.get('/forecast', {
    params: {
      id: cityId,
      appid: getApiKey(),
      units: 'metric',
      lang: 'kr',
    },
  })

  return {
    timezoneOffset: data.city.timezone,
    items: data.list.map((item) => ({
      timestamp: item.dt,
      temp: Math.round(item.main.temp),
      status: item.weather[0]?.description ?? '정보 없음',
      icon: item.weather[0]?.icon ?? '',
      precipitationProbability: Math.round((item.pop ?? 0) * 100),
    })),
  }
}

export const getWeatherErrorMessage = (error) => {
  if (error.response?.status === 401) return 'API 키가 유효하지 않습니다.'
  if (error.response?.status === 404) return '해당 도시를 찾을 수 없습니다.'
  if (error.code === 'ECONNABORTED') return '요청 시간이 초과되었습니다.'
  return error.message || '날씨 정보를 불러오지 못했습니다.'
}
