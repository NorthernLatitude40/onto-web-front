<template>
  <div>
    <div class="form-group full-width mb-3">
      <Label>页面 URL</Label>
      <Input v-model="step.target_url" placeholder="https://example.com/page" />
    </div>

    <div class="form-group full-width mb-3">
      <Label>等待选择器</Label>
      <Input
        v-model="step.wait_selector"
        placeholder=".content-loaded, #main-content"
      />
    </div>

    <div class="form-group full-width mb-3">
      <Label>执行 JavaScript</Label>
      <Textarea
        v-model="step.script"
        placeholder="// 返回数据的函数&#10;document.querySelector('.data').textContent"
        :rows="6"
      />
    </div>

    <!-- Playwright 高级选项 -->
    <div class="form-group full-width mb-3">
      <Label>头部设置 (JSON)</Label>
      <Textarea
        v-model="step.playwright_headers"
        placeholder='{"User-Agent": "Mozilla/5.0...", "Accept-Language": "zh-CN"}'
        :rows="4"
      />
    </div>

    <div class="form-group full-width mb-3">
      <Label>代理设置</Label>
      <Input v-model="step.proxy" placeholder="http://proxy-server:8080" />
    </div>

    <div class="form-group full-width mb-3">
      <Label>超时 (秒)</Label>
      <Input v-model.number="step.timeout" type="number" min="5" max="300" placeholder="30" />
    </div>

    <div class="form-group full-width mb-3">
      <Label>用户代理</Label>
      <Input v-model="step.user_agent" placeholder="Mozilla/5.0 (Windows NT 10.0; Win64; x64)" />
    </div>

    <div class="form-group full-width mb-3">
      <Label>视图大小</Label>
      <Input v-model="step.viewport" placeholder="1920,1080" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import Label from '../ui/label/Label.vue';
import Input from '../ui/input/Input.vue';
import Textarea from '../ui/textarea/Textarea.vue';

const props = defineProps<{
  step: {
    id?: string;
    name?: string;
    mode?: 'api' | 'playwright';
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
  };
}>();

const emit = defineEmits(['update:step']);

function updateStep() {
  emit('update:step', props.step);
}

watch(
  () => [
    props.step.target_url,
    props.step.wait_selector,
    props.step.script,
    props.step.playwright_headers,
    props.step.proxy,
    props.step.timeout,
    props.step.user_agent,
    props.step.viewport,
  ],
  () => {
    updateStep();
  },
  { deep: true }
);
</script>
