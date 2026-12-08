<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
const permissionItems = computed(() => tm('privacy.s3Items'))
</script>

<template>
  <div class="wrap">
    <section class="page-hero">
      <span class="pill">{{ t('privacy.pill') }}</span>
      <h1>{{ t('privacy.title') }}</h1>
      <p>{{ t('privacy.lead') }}</p>
    </section>

    <section class="prose-stack">
      <article class="card prose-card">
        <h2>{{ t('privacy.s1Title') }}</h2>
        <p>{{ t('privacy.s1Body') }}</p>
      </article>

      <article class="card prose-card">
        <h2>{{ t('privacy.s2Title') }}</h2>
        <p>{{ t('privacy.s2Body') }}</p>
      </article>

      <article class="card prose-card">
        <h2>{{ t('privacy.s3Title') }}</h2>
        <ul class="list">
          <li v-for="(item, index) in permissionItems" :key="index">
            <strong>{{ item.label }}</strong> {{ item.text }}
          </li>
        </ul>
      </article>

      <article class="card prose-card">
        <h2>{{ t('privacy.s4Title') }}</h2>
        <p>{{ t('privacy.s4Body') }}</p>
      </article>

      <article class="card prose-card">
        <h2>{{ t('privacy.s5Title') }}</h2>
        <p>{{ t('privacy.s5Attribution') }}</p>
        <p>
          {{ t('privacy.s5Questions') }}
          <a class="inline-link" href="mailto:nikalaichyksiarhei@gmail.com">
            nikalaichyksiarhei@gmail.com
          </a>.
        </p>
      </article>
    </section>
  </div>
</template>
