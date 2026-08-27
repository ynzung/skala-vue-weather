<script setup>
import sunImage from '@/assets/sun.svg'
import cloudImage from '@/assets/cloud.svg'
</script>

<template>
  <div class="about-page">
    <section class="about-intro">
      <div class="intro-text">
        <span class="about-label">WEATHER APP</span>
        <h1>지역별 날씨를<br />확인해 보세요.</h1>
        <p>
          도시 이름을 검색하거나 내 위치 버튼을 눌러<br />
          현재 날씨와 시간대별 예보를 확인할 수 있습니다.
        </p>
        <RouterLink class="start-button" to="/">날씨 확인하기 <span>→</span></RouterLink>
      </div>
      <div class="weather-visual" aria-hidden="true">
        <img class="sun-image" :src="sunImage" alt="" />
        <img class="cloud-image cloud-image--back" :src="cloudImage" alt="" />
        <img class="cloud-image cloud-image--front" :src="cloudImage" alt="" />
      </div>
    </section>

    <section class="about-features">
      <div class="feature-heading">
        <span>FEATURES</span>
        <h2>이런 기능이 있어요</h2>
      </div>
      <ul>
        <li>
          <span class="feature-icon">01</span>
          <strong>지역 검색</strong>
          <p>한글이나 영문으로 도시를 검색할 수 있습니다.</p>
        </li>
        <li>
          <span class="feature-icon">02</span>
          <strong>날씨 예보</strong>
          <p>현재 날씨와 5일간의 시간대별 예보를 확인할 수 있습니다.</p>
        </li>
        <li>
          <span class="feature-icon">03</span>
          <strong>현재 위치</strong>
          <p>위치 권한을 허용하면 현재 지역의 날씨를 보여 줍니다.</p>
        </li>
      </ul>
    </section>

    <div class="about-footer">
      <p>Vue 3 · Pinia · Vue Router · OpenWeather API</p>
      <RouterLink to="/">날씨 보러 가기 →</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.about-page {
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: var(--shadow-card);
}
.about-intro {
  min-height: 420px;
  padding: 64px 64px 58px;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(260px, 0.7fr);
  align-items: center;
  gap: 40px;
  background:
    radial-gradient(circle at 88% 16%, rgb(170 195 210 / 28%), transparent 32%),
    linear-gradient(135deg, #eef5f8, #f8fafc 65%);
  border-bottom: 1px solid var(--color-border);
}
.about-label {
  color: var(--color-primary-dark);
  font-size: 0.75rem;
  font-weight: 750;
  letter-spacing: 0.14em;
}
.about-intro h1 {
  margin: 18px 0 20px;
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.28;
  letter-spacing: -0.05em;
  font-weight: 700;
}
.about-intro p {
  margin: 0;
  color: var(--color-muted);
  line-height: 1.8;
}
.start-button {
  margin-top: 28px;
  padding: 11px 16px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: white;
  background: var(--color-primary);
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 700;
  transition:
    background-color 0.2s,
    transform 0.2s;
}
.start-button:hover {
  background: var(--color-primary-dark);
  transform: translateY(-2px);
}
.weather-visual {
  position: relative;
  width: 250px;
  height: 220px;
  justify-self: center;
}
.sun-image {
  position: absolute;
  top: 0;
  right: 4px;
  width: 142px;
  height: 142px;
}
.cloud-image {
  position: absolute;
  width: 220px;
  height: auto;
}
.cloud-image--back {
  right: 0;
  bottom: 30px;
  width: 185px;
  opacity: 0.5;
}
.cloud-image--front {
  bottom: -6px;
  left: -8px;
}
.about-features {
  padding: 44px 56px 48px;
}
.feature-heading span {
  color: var(--color-primary);
  font-size: 0.6875rem;
  font-weight: 750;
  letter-spacing: 0.12em;
}
.feature-heading h2 {
  margin: 6px 0 22px;
  font-size: 1.125rem;
  font-weight: 700;
}
.about-features ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.about-features li {
  min-width: 0;
  padding: 22px;
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  border: 1px solid var(--color-border);
  border-radius: 13px;
}
.about-features strong {
  margin-top: 18px;
  font-weight: 700;
}
.feature-icon {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  color: var(--color-primary-dark);
  background: var(--color-primary-soft);
  border-radius: 9px;
  font-size: 0.6875rem;
  font-weight: 800;
}
.about-features p {
  margin: 8px 0 0;
  color: var(--color-muted);
  font-size: 0.875rem;
  line-height: 1.7;
}
.about-footer {
  padding: 22px 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: #f8fafc;
}
.about-footer p {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.8125rem;
}
.about-footer a {
  color: var(--color-primary-dark);
  font-size: 0.875rem;
  font-weight: 700;
}
.about-footer a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
@media (max-width: 600px) {
  .about-intro,
  .about-features {
    padding: 36px 24px;
  }
  .about-intro {
    min-height: 0;
    grid-template-columns: 1fr;
  }
  .weather-visual {
    width: 220px;
    height: 180px;
  }
  .sun-image {
    width: 112px;
    height: 112px;
  }
  .cloud-image--back {
    bottom: 30px;
  }
  .about-features ul {
    grid-template-columns: 1fr;
  }
  .about-footer {
    padding: 20px 24px;
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
