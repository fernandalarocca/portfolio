<script setup lang="ts">
import { MotionConfig } from 'motion-v'

const { initTheme } = useTheme()
const { locale } = useI18n()

onMounted(() => {
  initTheme()
})

useHead(() => ({
  htmlAttrs: {
    lang: locale.value
  }
}))
</script>

<template>
  <MotionConfig reduced-motion="user">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </MotionConfig>
</template>
