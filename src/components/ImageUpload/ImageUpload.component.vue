<script setup lang="ts">
import { fileToBase64 } from '@/services/fileToBase6'
import { ref, watch } from 'vue'

const props = defineProps<{
  modelValue?: File | string | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | null): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const previewUrl = ref<string | null>(null)

function openFilePicker() {
  inputRef.value?.click()
}

async function onFileChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  const base64 = await fileToBase64(file)
  emit('update:modelValue', base64)
  previewUrl.value = URL.createObjectURL(file)
}

watch(
  () => props.modelValue,
  (value) => {
    if (typeof value === 'string') {
      previewUrl.value = value
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="image-upload">
    <input
      ref="inputRef"
      type="file"
      class="hidden-input"
      accept="image/png,image/jpeg"
      @change="onFileChange"
    />

    <div class="upload-box" @click="openFilePicker">
      <template v-if="previewUrl">
        <img class="preview-image" :src="previewUrl" alt="Visualizacao" />
      </template>

      <template v-else>
        <div class="asset-upload-container">
          <img src="@/assets/upload-light.svg" width="24" height="24" />
          <span style="margin: 15px 35px">Escolha uma imagem .jpg ou .png no seu dispositivo</span>
          <button class="select-img-btn" @click.prevent>Selecionar</button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.image-upload {
  width: 100%;
  height: 170px;
  margin-bottom: 25px;
}

.hidden-input {
  display: none;
}

.upload-box {
  height: 100%;
  border: 1px dashed #717171;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  cursor: pointer;
  transition: 0.2s;
  overflow: hidden;
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.upload-box:hover {
  border-color: #5a5df0;
}

.upload-box img {
  max-height: 100%;
  max-width: 100%;
  object-fit: cover;
  border-radius: 4px;
}

.asset-upload-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.select-img-btn {
  color: #695ccd;
  background-color: #fff;
  height: 40px;
  width: 140px;
  border: 1px solid #695ccd;
  border-radius: 24px;
  font-size: 16px;
  line-height: 22px;
  cursor: pointer;
}
</style>
