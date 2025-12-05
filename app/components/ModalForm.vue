<script setup lang="ts">
const state = reactive<any>({
  email: undefined,
  password: undefined
})
</script>

<template>
  <UModal>
    <UCard>
      <UForm
        :state="state"
        @submit="() => console.log('Submitted!')"
      >
        <UFormGroup label="Email" name="email">
          <UInput v-model="state.email" />
        </UFormGroup>

        <UFormGroup label="Password" name="password">
          <UInput v-model="state.password" type="password" />
        </UFormGroup>

        <UButton type="submit">
          Submit
        </UButton>
      </UForm>
    </UCard>
  </UModal>
</template>