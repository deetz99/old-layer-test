<script setup lang="ts">
import { ModalForm } from '#components';

const modal = useModal()

function openModal() {
  modal.open(ModalForm)
}
</script>

<template>
  <UButton label="Open Modal" @click="openModal" />
</template>