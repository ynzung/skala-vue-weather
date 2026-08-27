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

const koreanWeatherStatus = {
  200: '비를 동반한 천둥번개',
  201: '비를 동반한 천둥번개',
  202: '강한 비와 천둥번개',
  210: '약한 천둥번개',
  211: '천둥번개',
  212: '강한 천둥번개',
  221: '불규칙한 천둥번개',
  230: '이슬비를 동반한 천둥번개',
  231: '이슬비를 동반한 천둥번개',
  232: '강한 이슬비와 천둥번개',
  300: '약한 이슬비',
  301: '이슬비',
  302: '강한 이슬비',
  310: '약한 이슬비와 비',
  311: '이슬비와 비',
  312: '강한 이슬비와 비',
  313: '소나기와 이슬비',
  314: '강한 소나기와 이슬비',
  321: '소나기성 이슬비',
  500: '약한 비',
  501: '비',
  502: '강한 비',
  503: '매우 강한 비',
  504: '폭우',
  511: '어는 비',
  520: '약한 소나기',
  521: '소나기',
  522: '강한 소나기',
  531: '불규칙한 소나기',
  600: '약한 눈',
  601: '눈',
  602: '강한 눈',
  611: '진눈깨비',
  612: '약한 소나기성 진눈깨비',
  613: '소나기성 진눈깨비',
  615: '약한 비와 눈',
  616: '비와 눈',
  620: '약한 소낙눈',
  621: '소낙눈',
  622: '강한 소낙눈',
  701: '박무',
  711: '연기',
  721: '연무',
  731: '모래먼지',
  741: '안개',
  751: '황사',
  761: '먼지',
  762: '화산재',
  771: '돌풍',
  781: '토네이도',
  800: '맑음',
  801: '구름 조금',
  802: '구름 많음',
  803: '흐림',
  804: '매우 흐림',
}

const getKoreanWeatherStatus = (weather) =>
  koreanWeatherStatus[weather?.id] ?? weather?.description ?? '정보 없음'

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
  status: getKoreanWeatherStatus(data.weather[0]),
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
      status: getKoreanWeatherStatus(item.weather[0]),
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
