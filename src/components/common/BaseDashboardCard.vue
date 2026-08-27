<template>
  <section class="dashboard-section">
    <h2>
      <slot name="title"></slot>
    </h2>
    <div class="dashboard-section__content">
      <slot></slot>
    </div>
  </section>
</template>

<style scoped>
.dashboard-section {
  margin-bottom: 18px;
  padding: 24px;
  background: var(--color-surface);
  border: 1px solid rgb(226 232 240 / 80%);
  border-radius: 18px;
  box-shadow: 0 10px 28px rgb(15 23 42 / 6%);
}
.dashboard-section h2 {
  margin: 0 0 18px;
  font-size: 1.125rem;
  letter-spacing: -0.02em;
  font-weight: 700;
}
.dashboard-section__content {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
@media (max-width: 700px) {
  .dashboard-section {
    padding: 18px;
    border-radius: 14px;
  }
  .dashboard-section__content {
    grid-template-columns: 1fr;
  }
}
</style>
