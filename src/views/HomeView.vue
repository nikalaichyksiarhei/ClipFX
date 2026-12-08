<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()

const iconUrl = `${import.meta.env.BASE_URL}assets/app-icon.png`
const effects = computed(() => tm('effects.items'))
const freeItems = computed(() => tm('pricing.freeItems'))
const proItems = computed(() => tm('pricing.proItems'))
</script>

<template>
  <div class="wrap">
    <section class="hero">
      <img :src="iconUrl" alt="ClipFX App Icon" class="hero-icon" />
      <div>
        <span class="pill">{{ t('hero.pill') }}</span>
      </div>
      <h1>
        {{ t('hero.titleLine1') }}<br />
        {{ t('hero.titleLine2') }}
      </h1>
      <p class="hero-sub">{{ t('hero.subtitle') }}</p>
      <div class="hero-actions">
        <RouterLink to="/support" class="btn btn-primary">
          {{ t('hero.ctaSupport') }}
        </RouterLink>
        <RouterLink to="/privacy" class="btn btn-secondary">
          {{ t('hero.ctaPrivacy') }}
        </RouterLink>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">{{ t('effects.title') }}</h2>
      <p class="section-lead">{{ t('effects.lead') }}</p>

      <div class="grid-4">
        <article v-for="effect in effects" :key="effect.name" class="card">
          <span class="tag">{{ effect.tag }}</span>
          <h3>{{ effect.name }}</h3>
          <p>{{ effect.desc }}</p>
        </article>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">{{ t('pricing.title') }}</h2>
      <p class="section-lead">{{ t('pricing.lead') }}</p>

      <div class="grid-2">
        <article class="card">
          <span class="tag">{{ t('pricing.freeTag') }}</span>
          <h3>{{ t('pricing.freeTitle') }}</h3>
          <ul class="list">
            <li v-for="(item, index) in freeItems" :key="index">{{ item }}</li>
          </ul>
        </article>

        <article class="card card-pro">
          <span class="tag">{{ t('pricing.proTag') }}</span>
          <h3>{{ t('pricing.proTitle') }}</h3>
          <ul class="list">
            <li v-for="(item, index) in proItems" :key="index">{{ item }}</li>
          </ul>
        </article>
      </div>
    </section>
  </div>
</template>
