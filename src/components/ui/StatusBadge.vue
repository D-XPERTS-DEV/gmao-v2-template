<template>
  <span :class="[baseClass, variantClass, props.class]">
    <slot>{{ resolvedText }}</slot>
  </span>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const props = defineProps({
  variant: {
    type: String,
    default: 'default',
  },
  defaultText: {
    type: String,
    default: '',
  },
  class: {
    type: String,
    default: '',
  },
});

const baseClass = 'inline-block rounded-md px-2 py-1 text-xs';

const variantClass = computed(() => {
  switch (props.variant) {
    case 'success':
      return 'bg-green-100 text-green-800';
    case 'error':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-200 text-gray-800';
  }
});

const resolvedText = computed(() => {
  if (props.defaultText) return props.defaultText;

  switch (props.variant) {
    case 'success':
      return t('common.table.status.active');
    case 'error':
      return t('common.table.status.inactive');
    default:
      return '-';
  }
});
</script>
