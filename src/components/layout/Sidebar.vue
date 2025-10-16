<template>
  <aside
    :class="[
      'flex flex-col bg-white text-gray-900 h-full transition-all duration-300 ease-in-out border-r border-gray-200',
      {
        'lg:w-[290px]': isExpanded || isMobileOpen || isHovered,
        'lg:w-[70px]': !isExpanded && !isHovered,
        'translate-x-0 w-[290px]': isMobileOpen,
        '-translate-x-full': !isMobileOpen,
        'lg:translate-x-0': true,
      },
    ]"
    @mouseenter="!isExpanded && (isHovered = true)"
    @mouseleave="isHovered = false"
  >
    <nav class="py-1 pb-6 flex flex-col overflow-y-auto no-scrollbar">
      <div class="flex flex-col gap-2">
        <div v-for="(menuGroup, groupIndex) in menuGroups" :key="groupIndex">
          <div v-if="menuGroup.title" class="flex items-center text-xs text-gray-400">
            <span
              v-if="isExpanded || isHovered || isMobileOpen"
              class="pl-5 whitespace-nowrap pr-2"
            >
              {{ menuGroup.title }}
            </span>
            <hr class="flex-grow border-t border-gray-200" />
          </div>
          <ul class="flex flex-col gap-1">
            <li v-for="(item, index) in menuGroup.items" :key="item.name">
              <button
                v-if="item.subItems"
                @click="toggleSubmenu(groupIndex, index)"
                :class="[
                  'menu-item group w-full',
                  {
                    'menu-item-active': isSubmenuOpen(groupIndex, index),
                    'menu-item-inactive': !isSubmenuOpen(groupIndex, index),
                  },
                  'lg:justify-start',
                ]"
              >
                <span
                  :class="[
                    isSubmenuOpen(groupIndex, index)
                      ? 'menu-item-icon-active'
                      : 'menu-item-icon-inactive',
                  ]"
                >
                  <component :is="item.icon" />
                </span>
                <span v-if="isExpanded || isHovered || isMobileOpen" class="menu-item-text">{{
                  item.name
                }}</span>
                <ChevronDown
                  v-if="isExpanded || isHovered || isMobileOpen"
                  :class="[
                    'ml-auto w-5 h-5 transition-transform duration-200',
                    {
                      'rotate-180 text-primary-500': isSubmenuOpen(groupIndex, index),
                    },
                  ]"
                />
              </button>
              <router-link
                v-else-if="item.path"
                :to="item.path"
                :class="[
                  'menu-item group',
                  {
                    'menu-item-active': isActive(item.path),
                    'menu-item-inactive': !isActive(item.path),
                  },
                ]"
              >
                <span
                  :class="[
                    isActive(item.path) ? 'menu-item-icon-active' : 'menu-item-icon-inactive',
                  ]"
                >
                  <component :is="item.icon" />
                </span>
                <span v-if="isExpanded || isHovered || isMobileOpen" class="menu-item-text">{{
                  item.name
                }}</span>
              </router-link>
              <transition
                @enter="startTransition"
                @after-enter="endTransition"
                @before-leave="startTransition"
                @after-leave="endTransition"
              >
                <div
                  v-show="
                    isSubmenuOpen(groupIndex, index) && (isExpanded || isHovered || isMobileOpen)
                  "
                >
                  <ul class="mt-2 space-y-1 ml-5">
                    <li v-for="subItem in item.subItems" :key="subItem.name">
                      <router-link
                        :to="subItem.path"
                        :class="[
                          'menu-dropdown-item',
                          {
                            'menu-dropdown-item-active': isActive(subItem.path),
                            'menu-dropdown-item-inactive': !isActive(subItem.path),
                          },
                        ]"
                      >
                        <span class="flex items-center gap-1">
                          <component v-if="subItem.icon" :is="subItem.icon" class="w-3 h-3" />
                          {{ subItem.name }}
                          <span
                            v-if="subItem.new"
                            :class="[
                              'menu-dropdown-badge',
                              {
                                'menu-dropdown-badge-active': isActive(subItem.path),
                                'menu-dropdown-badge-inactive': !isActive(subItem.path),
                              },
                            ]"
                          >
                            new
                          </span>
                          <span
                            v-if="subItem.pro"
                            :class="[
                              'menu-dropdown-badge',
                              {
                                'menu-dropdown-badge-active': isActive(subItem.path),
                                'menu-dropdown-badge-inactive': !isActive(subItem.path),
                              },
                            ]"
                          >
                            pro
                          </span>
                        </span>
                      </router-link>
                    </li>
                  </ul>
                </div>
              </transition>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </aside>
</template>

<script setup>
import { useRoute } from 'vue-router';
import { useSidebar } from '@/composables/useSidebar';
import {
  ChevronDown,
  Circle,
  LayoutDashboard,
  Settings,
} from 'lucide-vue-next';

const { t } = useI18n();
const route = useRoute();

const { isExpanded, isMobileOpen, isHovered, openSubmenu } = useSidebar();

const menuGroups = [
  {
    items: [{ icon: LayoutDashboard, name: t('sidebar.dashboard'), path: '/' }],
  },
  {
    title: t('sidebar.settings.title'),
    items: [
      {
        icon: Settings,
        name: t('sidebar.settings.title'),
        subItems: [
          {
            icon: Circle,
            name: t('sidebar.settings.users'),
            path: '/settings/users',
          },
        ],
      },
    ],
  },
];

const isActive = (path) => route.path === path;

const toggleSubmenu = (groupIndex, itemIndex) => {
  const key = `${groupIndex}-${itemIndex}`;
  openSubmenu.value = openSubmenu.value === key ? null : key;
};

const isAnySubmenuRouteActive = computed(() => {
  return menuGroups.some((group) =>
    group.items.some(
      (item) => item.subItems && item.subItems.some((subItem) => isActive(subItem.path))
    )
  );
});

const isSubmenuOpen = (groupIndex, itemIndex) => {
  const key = `${groupIndex}-${itemIndex}`;
  return (
    openSubmenu.value === key ||
    (isAnySubmenuRouteActive.value &&
      menuGroups[groupIndex].items[itemIndex].subItems?.some((subItem) => isActive(subItem.path)))
  );
};

const startTransition = (el) => {
  el.style.height = 'auto';
  const height = el.scrollHeight;
  el.style.height = '0px';
  el.offsetHeight;
  el.style.height = height + 'px';
};

const endTransition = (el) => {
  el.style.height = '';
};
</script>
