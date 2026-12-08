<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <div class="wrap">
    <section class="page-hero">
      <span class="pill">{{ t('support.pill') }}</span>
      <h1>{{ t('support.title') }}</h1>
      <p>{{ t('support.lead') }}</p>
    </section>

    <section class="prose-stack">
      <article class="card prose-card">
        <h2>{{ t('support.contactTitle') }}</h2>
        <p>
          {{ t('support.contactBeforeEmail') }}
          <a class="inline-link" href="mailto:nikalaichyksiarhei@gmail.com">
            nikalaichyksiarhei@gmail.com
          </a>
          {{ t('support.contactAfterEmail') }}
        </p>
        <div class="cta-row">
          <a href="mailto:nikalaichyksiarhei@gmail.com?subject=ClipFX%20Support" class="btn btn-primary">
            {{ t('support.emailCta') }}
          </a>
        </div>
      </article>

      <article class="card prose-card">
        <h2>{{ t('support.sdrTitle') }}</h2>
        <p>{{ t('support.sdrBody') }}</p>
      </article>

      <article class="card prose-card">
        <h2>{{ t('support.restoreTitle') }}</h2>
        <p>{{ t('support.restoreBody') }}</p>
      </article>

      <article class="card prose-card">
        <h2>{{ t('support.icloudTitle') }}</h2>
        <p>{{ t('support.icloudBody') }}</p>
      </article>
    </section>
  </div>
</template>
