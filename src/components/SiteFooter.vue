<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const iconUrl = `${import.meta.env.BASE_URL}assets/app-icon.png`
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-content">
        <div class="footer-brand">
          <RouterLink to="/" class="brand">
            <img :src="iconUrl" alt="ClipFX App Icon" />
            <span>ClipFX</span>
          </RouterLink>
          <p>{{ t('footer.tagline') }}</p>
        </div>

        <div class="footer-links">
          <h4>{{ t('footer.legals') }}</h4>
          <ul>
            <li>
              <RouterLink to="/privacy">{{ t('footer.privacy') }}</RouterLink>
            </li>
            <li>
              <a
                href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
                target="_blank"
                rel="noopener"
              >
                {{ t('footer.terms') }}
              </a>
            </li>
          </ul>
        </div>

        <div class="footer-links">
          <h4>{{ t('footer.support') }}</h4>
          <ul>
            <li>
              <RouterLink to="/support">{{ t('footer.contact') }}</RouterLink>
            </li>
            <li>
              <a href="mailto:nikalaichyksiarhei@gmail.com">nikalaichyksiarhei@gmail.com</a>
            </li>
            <li>
              <a href="https://nikalaichyksiarhei.github.io/">{{ t('footer.allApps') }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-copyright">
        {{ t('footer.copyright') }}
      </div>
    </div>
  </footer>
</template>
