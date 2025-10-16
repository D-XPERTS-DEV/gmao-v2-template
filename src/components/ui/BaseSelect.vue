<template>
  <label :for="id" class="mb-1.5 block text-sm font-medium text-gray-700">
    {{ label }}
    <span v-if="required" class="required-star">*</span>
  </label>

  <Listbox v-model="selected">
    <div class="relative">
      <ListboxButton
        :id="id"
        :name="name"
        class="relative w-full cursor-pointer rounded-lg border py-2.5 px-3 text-left text-sm focus:outline-none bg-white"
        :class="[
          error
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10'
            : 'border-gray-300 focus:border-primary-300 focus:ring-primary-500/10',
        ]"
      >
        <span class="block truncate" :class="{ 'placeholder-color': !selected }">
          <template v-if="selected">
            <slot name="selected" :option="selected">
              {{ getLabel(selected) }}
            </slot>
          </template>
          <template v-else>
            {{ placeholder }}
          </template>
        </span>

        <!-- Clear icon -->
        <button
          v-if="selected"
          type="button"
          @click.stop="clearSelection"
          class="absolute inset-y-0 right-8 flex items-center px-1 text-gray-400 hover:text-gray-600"
          aria-label="Clear"
        >
          <X class="w-4 h-4" />
        </button>

        <span class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <ChevronDown class="h-4 w-4 text-gray-500" />
        </span>
      </ListboxButton>

      <Transition
        enter="transition ease-out duration-100"
        enter-from="opacity-0 scale-95"
        enter-to="opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leave-from="opacity-100 scale-100"
        leave-to="opacity-0 scale-95"
      >
        <ListboxOptions
          :class="[
            'absolute z-10 mt-1 w-full overflow-auto rounded-md bg-white py-1 text-sm shadow-lg ring-1 ring-black/5 focus:outline-none',
            dropdownMaxHeight,
          ]"
        >
          <ListboxOption
            v-for="(option, index) in options"
            :key="getValue(option)"
            :value="option"
            class="relative cursor-pointer select-none py-2 pl-8 pr-4 text-gray-800 hover:bg-primary-100 hover:text-primary-800"
            :class="{
              'bg-primary-50 text-primary-90': getValue(option) === getValue(selected),
            }"
          >
            <!-- Separator -->
            <div
              v-if="props.withDivider && index !== 0"
              class="absolute top-0 left-0 w-full border-t border-gray-200"
            />

            <!-- Check Icon -->
            <span
              v-if="getValue(option) === getValue(selected)"
              class="absolute left-2 top-1/2 -translate-y-1/2 text-primary-600"
            >
              <Check class="w-4 h-4 mr-1" />
            </span>

            <!-- Slot or default content -->
            <slot name="option" :option="option">
              <span class="block truncate">{{ getLabel(option) }}</span>
            </slot>
          </ListboxOption>
        </ListboxOptions>
      </Transition>
    </div>
  </Listbox>

  <p v-if="error" class="text-red-500 text-xs mt-1">{{ error }}</p>
</template>

<script setup>
import { computed } from 'vue';
import { Listbox, ListboxButton, ListboxOptions, ListboxOption } from '@headlessui/vue';
import { ChevronDown, Check, X } from 'lucide-vue-next';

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
  dropdownMaxHeight: {
    type: String,
    default: 'max-h-60',
  },
  withDivider: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue']);

const getValue = (option) => {
  if (option === null || option === undefined) return null;
  return props.reduce ? props.reduce(option) : option;
};

const getLabel = (option) => option?.[props.labelKey] ?? '';

const selected = computed({
  get() {
    return (
      props.options.find((o) =>
        props.reduce ? props.reduce(o) === props.modelValue : o === props.modelValue
      ) || null
    );
  },
  set(val) {
    emit('update:modelValue', getValue(val));
  },
});

const clearSelection = () => {
  selected.value = null;
};
</script>
