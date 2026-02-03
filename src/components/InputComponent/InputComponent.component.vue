<script setup lang="ts">
defineProps<{
  titulo: string
  modelValue: String | Date | Boolean
  inputType: 'text' | 'date' | 'email' | 'number'
  required?: boolean
  error?: string
  icon?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="input-holder" :class="{ 'has-error': error }">
    <label class="input-label">
      <span class="title">{{ titulo }}</span>
      <span v-if="required" class="required">(Obrigatório)</span>
    </label>
    <input
      class="input-field"
      :class="{ error: error }"
      :type="inputType"
      :value="modelValue"
      @input="onInput"
    />
    <p v-if="error" class="error-message">
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
.input-holder {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 25px;
  min-width: 330px;
}

.input-label {
  display: flex;
  gap: 6px;
  font-size: 14px;
  color: #695ccd;
}
.required {
  color: #717171;
}
.input-label .required {
  opacity: 0.8;
  font-size: 13px;
}

.has-error .input-label,
.has-error .title,
.has-error .required {
  color: #e54848;
}

.input-field {
  height: 38px;
  padding: 0 12px;
  border-radius: 6px;
  border: 1px solid #717171;
  font-size: 14px;
  outline: none;
}

.input-field:focus {
  border-color: #5a5df0;
  box-shadow: 0 0 0 2px rgba(90, 93, 240, 0.15);
  background-color: #fff;
}

.input-field.error {
  border-color: #e54848;
}

.error-message {
  font-size: 12px;
  color: #e54848;
  margin-top: 4px;
}
</style>
