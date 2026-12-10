<!-- components/BasicSettingsTab.vue -->
<template>
  <div class="p-4">
    <!-- 基本设定说明 -->
    <div class="form-group full-width mb-6">
      <h3 class="section-title mb-2">基本设定</h3>
      <p class="text-sm text-gray-600 mb-4">
        定义爬取任务的全局默认配置。这些设置将应用于所有步骤，除非在步骤级别进行了单独覆盖。
      </p>
    </div>

    <!-- 任务名称 -->
    <div class="form-group full-width mb-3">
      <Label for="taskName">任务名称</Label>
      <Input
        id="taskName"
        v-model="localConfig.name"
        placeholder="books.toscrape 商品監控"
      />
    </div>

    <!-- 描述（精简排版） -->
    <div class="form-group full-width mb-4 space-y-2">
      <Label for="taskDesc" class="block">描述</Label>
      <Textarea
        id="taskDesc"
        v-model="localConfig.description"
        placeholder="任务的简要说明..."
        :rows="1"
      />
    </div>

    <!-- 基础执行参数（网格布局） -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 mb-3">
      <!-- Cron 定时排程 (合并自 22.txt) -->
      <div class="form-group space-y-2 flex flex-col">
        <Label for="cronSchedule" class="block">Cron 定时排程</Label>
        <Input
          id="cronSchedule"
          v-model="localConfig.cron_schedule"
          placeholder="0 0 * * * (每天 midnight)"
        />
        <div class="flex gap-2 mt-1">
          <Button @click="setCron('hourly')" variant="outline" size="sm"
            >每小时</Button
          >
          <Button @click="setCron('daily')" variant="outline" size="sm"
            >每天凌晨</Button
          >
          <Button @click="setCron('manual')" variant="outline" size="sm"
            >手动</Button
          >
        </div>
      </div>

      <!-- 并发数 (合并自 22.txt) -->
      <div class="form-group space-y-2 flex flex-col">
        <Label for="concurrency" class="block">并发数 (Concurrency)</Label>
        <Input
          id="concurrency"
          v-model.number="localConfig.concurrency"
          type="number"
          min="1"
          max="50"
          placeholder="5"
        />
      </div>
    </div>

    <!-- 高级任务设置 - 折叠区 -->
    <div class="form-group full-width mt-6 pt-4 border-t border-gray-200">
      <div
        class="flex items-center justify-between cursor-pointer select-none"
        @click="toggleAdvanced"
      >
        <div>
          <Label class="cursor-pointer font-medium">高级任务选项</Label>
          <p class="text-xs text-gray-500">
            浏览器默认参数与全局脚本配置，通常无需修改
          </p>
        </div>
        <ChevronDown
          :class="{ 'transform rotate-180': advancedOpen }"
          class="h-4 w-4 text-gray-500 transition-transform duration-200"
        />
      </div>

      <div
        v-show="advancedOpen"
        class="mt-4 pl-3 border-l-2 border-gray-200 space-y-3"
      >
        <!-- 默认超时 -->
        <div class="form-group full-width space-y-2">
          <Label for="defaultTimeout" class="block">默认超时 (秒)</Label>
          <Input
            id="defaultTimeout"
            v-model.number="localConfig.default_timeout"
            type="number"
            min="5"
            max="300"
            placeholder="30"
          />
          <p class="text-xs text-gray-500 mt-1">所有步骤的默认请求超时时间</p>
        </div>

        <!-- 默认代理 -->
        <div class="form-group full-width space-y-2">
          <Label for="defaultProxy" class="block">默认代理</Label>
          <Input
            id="defaultProxy"
            v-model="localConfig.default_proxy"
            placeholder="http://proxy.example.com:8080"
          />
          <p class="text-xs text-gray-500 mt-1">可在每个步骤中单独覆盖</p>
        </div>

        <!-- 默认目标 URL (合并自 22.txt) -->
        <div class="form-group full-width space-y-2">
          <Label for="targetUrl" class="block">默认目标 URL</Label>
          <Input
            id="targetUrl"
            v-model="localConfig.target_url"
            placeholder="https://example.com/api"
          />
        </div>

        <!-- 默认用户代理 -->
        <div class="form-group full-width space-y-2">
          <Label for="defaultUserAgent" class="block"
            >默认用户代理 (User-Agent)</Label
          >
          <Input
            id="defaultUserAgent"
            v-model="localConfig.default_user_agent"
            placeholder="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36..."
          />
          <p class="text-xs text-gray-500 mt-1">所有步骤的默认用户代理字符串</p>
        </div>

        <!-- 默认视口大小 -->
        <div class="form-group full-width space-y-2">
          <Label for="defaultViewport" class="block"
            >默认视口大小 (Viewport)</Label
          >
          <Input
            id="defaultViewport"
            v-model="localConfig.default_viewport"
            placeholder="1920x1080"
          />
          <p class="text-xs text-gray-500 mt-1">
            Playwright 步骤的默认浏览器视口大小
          </p>
        </div>

        <!-- 默认执行 JavaScript -->
        <div class="form-group full-width space-y-2">
          <Label for="defaultScript" class="block">默认执行 JavaScript</Label>
          <Textarea
            id="defaultScript"
            v-model="localConfig.default_script"
            placeholder="// 全局脚本代码..."
            :rows="4"
          />
          <p class="text-xs text-gray-500 mt-1">
            所有 Playwright 步骤的默认执行脚本
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-vue-next";
import { ref, watch } from "vue";

export interface ScraperStep {
  id?: string;
  name?: string;
  mode?: "api" | "playwright";
  target_url?: string;
  method?: string;
  params_json?: string;
  headers_json?: string;
  wait_selector?: string;
  script?: string;
  playwright_headers?: string;
  proxy?: string;
  timeout?: number;
  user_agent?: string;
  viewport?: string;
  mappings?: Record<string, string>;
}

export interface ScraperConfig {
  name?: string;
  description?: string;
  cron_schedule?: string;
  concurrency?: number;
  target_url?: string;
  default_timeout?: number;
  default_proxy?: string;
  default_user_agent?: string;
  default_viewport?: string;
  default_script?: string;
  steps?: ScraperStep[];
}

const props = withDefaults(defineProps<{
  config?: ScraperConfig;
}>(), {
  config: () => ({}),
});

const emit = defineEmits<{
  (e: "update:config", value: ScraperConfig): void;
}>();

// 高级设置折叠状态
const advancedOpen = ref(false);
function toggleAdvanced() {
  advancedOpen.value = !advancedOpen.value;
}

// Cron 快捷设置
function setCron(type: string) {
  const cronMap: Record<string, string> = {
    hourly: "0 * * * *",
    daily: "0 0 * * *",
    manual: "",
  };
  localConfig.value.cron_schedule = cronMap[type] || "";
}

// 本地配置状态以便双向绑定
const localConfig = ref<ScraperConfig>({ ...props.config });

// 同步父组件传入的更新
watch(
  () => props.config,
  (newVal) => {
    if (JSON.stringify(newVal) !== JSON.stringify(localConfig.value)) {
      localConfig.value = { ...newVal };
    }
  },
  { deep: true },
);

// 向父组件派发本地变更
watch(
  localConfig,
  (newVal) => {
    emit("update:config", { ...newVal });
  },
  { deep: true },
);
</script>
