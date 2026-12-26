<template>
  <div class="w-color-picker" :class="{ 'is-disabled': disabled }">
    <button
      ref="triggerRef"
      type="button"
      class="w-color-picker__trigger"
      :class="{ 'is-open': isOpen }"
      :disabled="disabled"
      :aria-expanded="isOpen"
      aria-label="选择颜色"
      @click="toggleOpen"
    >
      <span class="w-color-picker__swatch" :style="{ backgroundColor: modelValue }"></span>
      <span v-if="showText" class="w-color-picker__value">{{ modelValue }}</span>
    </button>

    <div v-if="presets.length" class="w-color-picker__presets">
      <button
        v-for="color in presets"
        :key="color"
        type="button"
        class="w-color-picker__preset"
        :class="{ 'is-active': color.toLowerCase() === modelValue.toLowerCase() }"
        :style="{ backgroundColor: color }"
        :aria-label="`Select color ${color}`"
        :disabled="disabled"
        @click="selectPreset(color)"
      />
    </div>

    <Teleport :to="teleportTarget">
      <div
        v-if="isOpen"
        ref="panelRef"
        class="w-color-picker__panel"
        :class="{ 'is-glass': glass }"
        :style="panelStyle"
        role="dialog"
        aria-label="颜色选择器"
      >
        <div
          ref="boardRef"
          class="w-color-picker__board"
          :style="{ backgroundColor: `hsl(${hsv.h}, 100%, 50%)` }"
          @pointerdown="onBoardPointerDown"
        >
          <div class="w-color-picker__board-white" />
          <div class="w-color-picker__board-black" />
          <span
            class="w-color-picker__thumb"
            :style="{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%` }"
          />
        </div>

        <input
          class="w-color-picker__hue"
          type="range"
          min="0"
          max="360"
          :value="hsv.h"
          aria-label="色相"
          @input="onHueInput"
        />

        <div class="w-color-picker__footer">
          <input
            class="w-color-picker__hex"
            type="text"
            :value="hexDraft"
            maxlength="7"
            aria-label="十六进制色值"
            @input="onHexInput"
          />
          <button type="button" class="w-color-picker__ok-btn" @click="isOpen = false">确定</button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useFloatingPopup } from '../../_utils/popup'
import { colorPickerEmits, colorPickerProps } from './interface'

defineOptions({
  name: 'WColorPicker'
})

const props = defineProps(colorPickerProps)
const emit = defineEmits(colorPickerEmits)

const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const boardRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const hexDraft = ref(props.modelValue || '#4827ec')

const { teleportTarget, panelStyle } = useFloatingPopup(triggerRef, panelRef, isOpen, {
  minWidth: 232
})

const hsv = reactive({ h: 250, s: 0.84, v: 0.93 })

const hexToRgb = (hex: string) => {
  const clean = hex.replace('#', '')
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  }
}

const rgbToHsv = (r: number, g: number, b: number) => {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const d = max - min
  let h = 0
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60
    else if (max === gn) h = ((bn - rn) / d + 2) * 60
    else h = ((rn - gn) / d + 4) * 60
  }
  const s = max === 0 ? 0 : d / max
  return { h: Math.round(h), s, v: max }
}

const hsvToHex = (h: number, s: number, v: number) => {
  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c
  let r = 0
  let g = 0
  let b = 0
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  const toHex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

const syncFromHex = (val: string) => {
  const rgb = hexToRgb(val)
  if (!rgb) return
  const parsed = rgbToHsv(rgb.r, rgb.g, rgb.b)
  hsv.h = parsed.h
  hsv.s = parsed.s
  hsv.v = parsed.v
  hexDraft.value = val
}

syncFromHex(props.modelValue || '#4827ec')

watch(
  () => props.modelValue,
  val => {
    if (val && val.toLowerCase() !== hexDraft.value.toLowerCase()) {
      syncFromHex(val)
    }
  }
)

const commitHsv = () => {
  const hex = hsvToHex(hsv.h, hsv.s, hsv.v)
  hexDraft.value = hex
  emit('update:modelValue', hex)
  emit('change', hex)
}

const updateBoardPoint = (clientX: number, clientY: number) => {
  if (!boardRef.value) return
  const rect = boardRef.value.getBoundingClientRect()
  hsv.s = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  hsv.v = Math.min(1, Math.max(0, 1 - (clientY - rect.top) / rect.height))
  commitHsv()
}

const onPointerMove = (e: PointerEvent) => {
  updateBoardPoint(e.clientX, e.clientY)
}

const stopDrag = () => {
  if (typeof window === 'undefined') return
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', stopDrag)
}

const onBoardPointerDown = (e: PointerEvent) => {
  updateBoardPoint(e.clientX, e.clientY)
  if (typeof window !== 'undefined') {
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', stopDrag)
  }
}

onBeforeUnmount(stopDrag)

const onHueInput = (e: Event) => {
  hsv.h = Number((e.target as HTMLInputElement).value)
  commitHsv()
}

const onHexInput = (e: Event) => {
  const val = (e.target as HTMLInputElement).value.trim()
  hexDraft.value = val
  if (/^#[0-9a-fA-F]{6}$/.test(val)) {
    syncFromHex(val)
    emit('update:modelValue', val)
    emit('change', val)
  }
}

const toggleOpen = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
}

const selectPreset = (color: string) => {
  if (props.disabled) return
  syncFromHex(color)
  emit('update:modelValue', color)
  emit('change', color)
}
</script>

<style lang="scss" src="./color-picker.scss" />
