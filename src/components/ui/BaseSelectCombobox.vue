<template>
  <div class="mb-6">
    <label :for="id" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
      {{ label }}
      <span v-if="required" class="required-star">*</span>
    </label>

    <Combobox as="div" v-model="selected">
      <div class="relative">
        <ComboboxInput
          :id="id"
          :name="name"
          class="w-full rounded-lg border py-2.5 px-3 focus:outline-none text-sm text-gray-800 bg-white dark:bg-gray-900"
          :class="[
            error
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10'
              : 'border-gray-300 focus:border-primary-300 focus:ring-primary-500/10',
          ]"
          :displayValue="(val) => getLabel(val)"
          @change="onQueryChange"
          :placeholder="placeholder"
        />

        <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-3">
          <ChevronDown class="h-4 w-4 text-gray-500" />
        </ComboboxButton>

        <Transition
          enter="transition ease-out duration-100"
          enter-from="opacity-0 scale-95"
          enter-to="opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leave-from="opacity-100 scale-100"
          leave-to="opacity-0 scale-95"
        >
          <ComboboxOptions
            class="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white dark:bg-gray-800 py-1 text-sm shadow-lg ring-1 ring-black/5 focus:outline-none"
          >
            <ComboboxOption
              v-for="option in filteredOptions"
              :key="getValue(option)"
              :value="option"
              @click="handleSelect"
              class="relative cursor-pointer select-none py-2 pl-8 pr-4 hover:bg-primary-100 dark:hover:bg-primary-600 hover:text-primary-800 dark:hover:text-white"
              :class="{
                'bg-primary-50 text-primary-900': getValue(option) === getValue(selected),
              }"
            >
              <span
                v-if="getValue(option) === getValue(selected)"
                class="absolute left-2 top-1/2 -translate-y-1/2 text-primary-600"
              >
                <Check class="w-4 h-4 mr-1" />
              </span>
              <span class="block truncate">{{ getLabel(option) }}</span>
            </ComboboxOption>
          </ComboboxOptions>
        </Transition>
      </div>
    </Combobox>

    <p v-if="error" class="text-red-500 text-xs mt-1">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
  ComboboxOption,
} from '@headlessui/vue';
import { ChevronDown, Check } from 'lucide-vue-next';

const props = defineProps({
  modelValue: [String, Number, Object],
  id: String,
  name: String,
  label: String,
  options: {
    type: Array,
    default: () => [],
  },
  labelKey: {
    type: String,
    default: 'label',
  },
  reduce: Function,
  placeholder: String,
  required: Boolean,
  error: String,
});

const emit = defineEmits(['update:modelValue']);
const query = ref('');

const selected = ref(
  props.options.find((o) =>
    props.reduce ? props.reduce(o) === props.modelValue : o === props.modelValue
  ) || null
);

const getLabel = (option) => option?.[props.labelKey] ?? '';
const getValue = (option) => (props.reduce ? props.reduce(option) : option);

const filteredOptions = computed(() => {
  if (!query.value) return props.options;
  return props.options.filter((opt) =>
    getLabel(opt).toLowerCase().includes(query.value.toLowerCase())
  );
});

watch(
  () => selected.value,
  (val) => {
    emit('update:modelValue', getValue(val));
  }
);

const onQueryChange = (event) => {
  query.value = event.target.value;
  const match = props.options.find((opt) => getLabel(opt) === query.value);
  if (!match) selected.value = null;
};

const handleSelect = () => {
  query.value = '';
};
</script>
