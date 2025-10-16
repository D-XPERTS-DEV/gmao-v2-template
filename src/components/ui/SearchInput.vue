`<template>
  <div class="relative w-full">
    <div class="relative">
      <span class="absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon class="text-gray-400" :size="18" />
          </span>
      <input
        ref="inputRef"
        type="text"
        v-model="localSearchTerm"
        @input="onSearchInput"
        @focus="onFocus"
        @blur="onBlur"
        :placeholder="placeholder"
        class="w-full p-2 pl-10 border rounded-lg"
        :class="inputClass"
        :style="inputStyle"
      />
    </div>

    <ul
      v-if="hasFocus"
      :style="{ maxHeight: `${maxHeight}px` }"
      class="absolute bg-white border rounded-lg w-full mt-2 shadow-sm z-10 overflow-y-auto transition-[max-height] duration-200 ease-in-out"
    >
      <li
        v-for="(item, index) in results"
        :key="item.uuid"
        @mousedown.prevent="select(item)"
        :class="[
          'p-2 hover:bg-gray-100 cursor-pointer',
          hasDividers && index < results.length - 1 ? 'border-b' : '',
        ]"
      >
        <slot name="result" :item="item">
          {{ item.name }}
        </slot>
      </li>

      <li
        v-if="!results.length"
        @click.prevent
        class="p-2 text-gray-500 cursor-default text-center"
      >
        <slot name="no-data">
          {{ noDataMessage }}
        </slot>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { SearchIcon } from 'lucide-vue-next';
const props = defineProps({
  mode: {
    type: String,
    default: "local",
    validator: (value) => ["local", "remote"].includes(value),
  },
  filterFunction: {
    type: Function,
    default: null,
  },
  search: {
    type: String,
    default: "",
  },
  options: {
    type: Array,
    required: true,
  },
  placeholder: {
    type: String,
    default: "Search...",
  },
  noDataMessage: {
    type: String,
    default: "No data",
  },
  hasDividers: {
    type: Boolean,
    default: true,
  },
  maxHeight: {
    type: Number,
    default: 200,
  },
  inputClass: {
    type: [String, Array, Object],
    default: "",
  },
  inputStyle: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(["update:search", "select"]);

const localSearchTerm = ref("");
const results = ref([]);
const hasFocus = ref(false);
const inputRef = ref(null);

// Emit search term changes to parent
const onSearchInput = () => {
  emit("update:search", localSearchTerm.value);
};

// Update results based on the mode (local or remote)
const updateResults = () => {
  if (props.mode === "remote") {
    results.value = props.options;
  } else if (props.filterFunction) {
    results.value = props.filterFunction(localSearchTerm.value, props.options);
  } else {
    results.value = props.options;
  }
};

// Watch for changes in options or search term
watch([() => props.options, () => localSearchTerm.value], updateResults, {
  immediate: true,
});

// Handle focus
const onFocus = () => {
  hasFocus.value = true;
  results.value = props.options;
};

// Handle blur
const onBlur = () => {
  localSearchTerm.value = "";
  hasFocus.value = false;
};

// Select an item
const select = (item) => {
  emit("select", item);
  localSearchTerm.value = "";
  results.value = [];
  hasFocus.value = false;

  nextTick(() => {
    inputRef.value?.blur();
  });
};
</script>`