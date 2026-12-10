<template>
  <div>
    <div class="form-group full-width mb-3 space-y-2">
      <Label class="block">请求 URL</Label>
      <Input
        v-model="step.target_url"
        placeholder="https://example.com/api/endpoint"
      />
    </div>

    <div class="form-group full-width mb-3 space-y-2">
      <Label class="block">请求方式</Label>
      <Select v-model="step.method">
        <SelectTrigger class="w-full">
          <SelectValue placeholder="选择请求方法..." />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectItem value="GET">GET</SelectItem>
          <SelectItem value="POST">POST</SelectItem>
          <SelectItem value="PUT">PUT</SelectItem>
          <SelectItem value="DELETE">DELETE</SelectItem>
        </SelectContent>
      </Select>
    </div>

    <div class="form-group full-width mb-3 space-y-2">
      <Label class="block">请求参数 (JSON)</Label>
      <Textarea
        v-model="step.params_json"
        placeholder='{"param1": "value1", "param2": "value2"}'
        :rows="4"
      />
    </div>

    <div class="form-group full-width mb-3 space-y-2">
      <Label class="block">Headers (JSON)</Label>
      <Textarea
        v-model="step.headers_json"
        placeholder='{"Content-Type": "application/json"}'
        :rows="4"
      />
    </div>

    <div class="form-group full-width mb-3 space-y-2">
      <Label class="block">超时时间 (秒)</Label>
      <Input
        v-model.number="step.timeout"
        type="number"
        placeholder="默认: 30"
      />
    </div>

    <!-- 高级设置 - 折叠面板 -->
    <div class="mt-6 p-4 bg-gray-50 rounded-lg">
      <button
        type="button"
        @click="showAdvanced = !showAdvanced"
        class="flex items-center justify-between w-full text-left font-medium"
      >
        <span>高级设置</span>
        <svg
          :class="{ 'transform rotate-180': showAdvanced }"
          class="w-4 h-4 transition-transform duration-200"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      
      <div v-if="showAdvanced" class="mt-4 space-y-3">
        <div class="form-group full-width mb-3 space-y-2">
          <Label class="block">User-Agent 覆盖</Label>
          <Input
            v-model="step.user_agent"
            placeholder="自定义 User-Agent (可选)"
          />
        </div>

        <div class="form-group full-width mb-3 space-y-2">
          <Label class="block">代理覆盖</Label>
          <Input
            v-model="step.proxy"
            placeholder="http://user:pass@host:port 或留空使用默认代理"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const props = defineProps<{ step: any }>();
const showAdvanced = ref(false);
</script>