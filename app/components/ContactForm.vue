<script setup lang="ts">
import { AlertCircle, CheckCircle2, Info, Send } from '@lucide/vue'
import type { ContactValidationErrors } from '~/types/portfolio'
import { validateContactPayload } from '~/utils/contactValidation'

const { t } = useI18n()
const {
  isServiceConfigured,
  isCheckingStatus,
  prefillSubject
} = useContactAvailability()

const formState = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  website: ''
})

const errors = ref<ContactValidationErrors>({})
const hasAttemptedSubmit = ref(false)
const submitStatus = ref<'idle' | 'submitting' | 'success' | 'error'>('idle')
const serverErrorMessage = ref('')
const mountedAt = ref<number>(Date.now())

watch(
  prefillSubject,
  (val) => {
    if (val) {
      formState.subject = val
    }
  },
  { immediate: true }
)

onMounted(() => {
  mountedAt.value = Date.now()
})

const validateField = (field: keyof ContactValidationErrors) => {
  const result = validateContactPayload(formState)
  if (result.errors[field]) {
    errors.value = { ...errors.value, [field]: result.errors[field] }
  } else {
    errors.value = { ...errors.value, [field]: undefined }
  }
}

const handleFieldInput = (field: keyof ContactValidationErrors) => {
  if (errors.value[field]) {
    validateField(field)
  }
}

const validateFieldOnBlur = (field: keyof ContactValidationErrors) => {
  if (!hasAttemptedSubmit.value && formState[field].trim().length === 0) {
    return
  }
  validateField(field)
}

const handleSubmit = async () => {
  if (
    submitStatus.value === 'submitting' ||
    isCheckingStatus.value ||
    !isServiceConfigured.value
  ) return

  hasAttemptedSubmit.value = true
  serverErrorMessage.value = ''
  const result = validateContactPayload(formState)
  errors.value = result.errors

  if (!result.valid) {
    submitStatus.value = 'error'
    return
  }

  submitStatus.value = 'submitting'

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: formState.name,
        email: formState.email,
        subject: formState.subject,
        message: formState.message,
        website: formState.website,
        elapsedMs: Date.now() - mountedAt.value
      }
    })

    submitStatus.value = 'success'
    formState.name = ''
    formState.email = ''
    formState.subject = ''
    formState.message = ''
    formState.website = ''
    errors.value = {}
    hasAttemptedSubmit.value = false
    mountedAt.value = Date.now()
  } catch (err: unknown) {
    submitStatus.value = 'error'
    const fetchErr = err as {
      statusCode?: number
      data?: { code?: string; errors?: ContactValidationErrors }
    }

    if (fetchErr?.data?.errors) {
      errors.value = fetchErr.data.errors
    }

    if (fetchErr?.statusCode === 503 || fetchErr?.data?.code === 'CONTACT_SERVICE_UNCONFIGURED') {
      serverErrorMessage.value = t('contact.errorUnconfigured')
    } else {
      serverErrorMessage.value = t('contact.errorGeneric')
    }
  }
}
</script>

<template>
  <form
    novalidate
    data-testid="contact-form"
    class="surface-card w-full min-w-0 max-w-full space-y-5 rounded-2xl p-6 sm:p-8"
    @submit.prevent="handleSubmit"
  >
    <div class="flex items-center justify-between gap-2">
      <h3 class="text-lg font-bold text-(--text-primary)">
        {{ t('contact.formTitle') }}
      </h3>
    </div>

    <!-- Honest status notice when email service is not configured -->
    <div
      v-if="!isCheckingStatus && !isServiceConfigured"
      data-testid="contact-unconfigured-notice"
      role="status"
      class="flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-800 dark:text-amber-200"
    >
      <Info class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        <p class="font-semibold">{{ t('contact.serviceUnavailableTitle') }}</p>
        <p class="mt-0.5 opacity-90">{{ t('contact.serviceUnavailableDescription') }}</p>
      </div>
    </div>

    <!-- Honeypot anti-spam field (hidden from assistive tech and visual users) -->
    <div class="sr-only" aria-hidden="true">
      <label for="contact-website">Website</label>
      <input
        id="contact-website"
        v-model="formState.website"
        type="text"
        name="website"
        tabindex="-1"
        autocomplete="off"
      />
    </div>

    <!-- Name -->
    <div>
      <label for="contact-name" class="block text-sm font-medium text-(--text-primary)">
        {{ t('contact.fields.name') }}
      </label>
      <input
        id="contact-name"
        v-model="formState.name"
        data-testid="contact-input-name"
        type="text"
        name="name"
        required
        autocomplete="name"
        :placeholder="t('contact.fields.namePlaceholder')"
        :aria-invalid="Boolean(errors.name)"
        :aria-describedby="errors.name ? 'contact-name-error' : undefined"
        class="mt-1.5 w-full rounded-xl border bg-(--bg-canvas) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition-colors"
        :class="
          errors.name ? 'border-rose-500' : 'border-(--border-subtle) focus:border-brand-cyan'
        "
        @input="handleFieldInput('name')"
        @blur="validateFieldOnBlur('name')"
      />
      <p
        v-if="errors.name"
        id="contact-name-error"
        role="alert"
        class="mt-1.5 text-xs font-medium text-rose-500"
      >
        {{ t(errors.name) }}
      </p>
    </div>

    <!-- Email -->
    <div>
      <label for="contact-email" class="block text-sm font-medium text-(--text-primary)">
        {{ t('contact.fields.email') }}
      </label>
      <input
        id="contact-email"
        v-model="formState.email"
        data-testid="contact-input-email"
        type="email"
        name="email"
        required
        autocomplete="email"
        :placeholder="t('contact.fields.emailPlaceholder')"
        :aria-invalid="Boolean(errors.email)"
        :aria-describedby="errors.email ? 'contact-email-error' : undefined"
        class="mt-1.5 w-full rounded-xl border bg-(--bg-canvas) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition-colors"
        :class="
          errors.email ? 'border-rose-500' : 'border-(--border-subtle) focus:border-brand-cyan'
        "
        @input="handleFieldInput('email')"
        @blur="validateFieldOnBlur('email')"
      />
      <p
        v-if="errors.email"
        id="contact-email-error"
        role="alert"
        class="mt-1.5 text-xs font-medium text-rose-500"
      >
        {{ t(errors.email) }}
      </p>
    </div>

    <!-- Subject -->
    <div>
      <label for="contact-subject" class="block text-sm font-medium text-(--text-primary)">
        {{ t('contact.fields.subject') }}
      </label>
      <input
        id="contact-subject"
        v-model="formState.subject"
        data-testid="contact-input-subject"
        type="text"
        name="subject"
        required
        :placeholder="t('contact.fields.subjectPlaceholder')"
        :aria-invalid="Boolean(errors.subject)"
        :aria-describedby="errors.subject ? 'contact-subject-error' : undefined"
        class="mt-1.5 w-full rounded-xl border bg-(--bg-canvas) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition-colors"
        :class="
          errors.subject ? 'border-rose-500' : 'border-(--border-subtle) focus:border-brand-cyan'
        "
        @input="handleFieldInput('subject')"
        @blur="validateFieldOnBlur('subject')"
      />
      <p
        v-if="errors.subject"
        id="contact-subject-error"
        role="alert"
        class="mt-1.5 text-xs font-medium text-rose-500"
      >
        {{ t(errors.subject) }}
      </p>
    </div>

    <!-- Message -->
    <div>
      <label for="contact-message" class="block text-sm font-medium text-(--text-primary)">
        {{ t('contact.fields.message') }}
      </label>
      <textarea
        id="contact-message"
        v-model="formState.message"
        data-testid="contact-input-message"
        name="message"
        rows="4"
        required
        :placeholder="t('contact.fields.messagePlaceholder')"
        :aria-invalid="Boolean(errors.message)"
        :aria-describedby="errors.message ? 'contact-message-error' : undefined"
        class="mt-1.5 w-full rounded-xl border bg-(--bg-canvas) px-3.5 py-2.5 text-sm text-(--text-primary) placeholder:text-(--text-muted) transition-colors"
        :class="
          errors.message ? 'border-rose-500' : 'border-(--border-subtle) focus:border-brand-cyan'
        "
        @input="handleFieldInput('message')"
        @blur="validateFieldOnBlur('message')"
      />
      <p
        v-if="errors.message"
        id="contact-message-error"
        role="alert"
        class="mt-1.5 text-xs font-medium text-rose-500"
      >
        {{ t(errors.message) }}
      </p>
    </div>

    <!-- Server Feedback -->
    <div
      v-if="submitStatus === 'success'"
      data-testid="contact-success-alert"
      role="status"
      class="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
    >
      <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>
        <p class="font-semibold">{{ t('contact.successTitle') }}</p>
        <p class="text-xs opacity-90">{{ t('contact.successDescription') }}</p>
      </div>
    </div>

    <div
      v-if="submitStatus === 'error' && serverErrorMessage"
      data-testid="contact-error-alert"
      role="alert"
      class="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
    >
      <AlertCircle class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{{ serverErrorMessage }}</span>
    </div>

    <button
      type="submit"
      data-testid="contact-submit-btn"
      :disabled="
        submitStatus === 'submitting' ||
        isCheckingStatus ||
        !isServiceConfigured
      "
      class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-blue/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      <Send class="h-4 w-4" aria-hidden="true" />
      <span>{{
        submitStatus === 'submitting' ? t('contact.submitting') : t('contact.submit')
      }}</span>
    </button>
  </form>
</template>
