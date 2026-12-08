<template>
  <div class="space-y-4">
    <!-- 明确说明字段映射是步骤级配置 -->
    <div class="form-group full-width mb-4">
      <h4 class="font-semibold mb-2">字段映射 (Mappings)</h4>
      <p class="text-sm text-gray-600 mb-3">将响应中的数据字段映射到输出结构中</p>
    </div>

    <!-- 可视化选择器 -->
    <div v-if="showVisualPicker" class="mb-4 p-3 bg-gray-50 rounded-lg">
      <h5 class="font-medium mb-2">可视化点选</h5>
      <p class="text-sm text-gray-600 mb-3">选择要提取的数据元素</p>
      <Button variant="outline" size="sm" @click="startVisualSelection">
        启动可视化选择器
      </Button>
    </div>

    <!-- 会话 ID 拉取 -->
    <div v-if="showSessionPicker" class="mb-4 p-3 bg-gray-50 rounded-lg">
      <h5 class="font-medium mb-2">会话 ID 拉取</h5>
      <p class="text-sm text-gray-600 mb-3">从上一步输出中获取值</p>
      <Button variant="outline" size="sm" @click="pullFromSession">
        从会话拉取
      </Button>
    </div>

    <!-- 映射表单 -->
    <div class="space-y-3">
      <div v-for="(mapping, index) in modelValue" :key="index" class="flex gap-2 items-end">
        <div class="flex-1">
          <Label :for="`output-${index}`">输出字段</Label>
          <Input
            :id="`output-${index}`"
            v-model="modelValue[index].output"
            placeholder="e.g., user_id, product_name"
            @blur="validateMapping(index)"
          />
        </div>
        
        <div class="flex-1">
          <Label :for="`source-${index}`">源字段</Label>
          <Select v-model="modelValue[index].source">
            <SelectTrigger class="w-full">
              <SelectValue placeholder="选择源字段..." />
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectItem
                v-for="field in availableFields"
                :key="field"
                :value="field"
              >
                {{ field }}
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          @click="removeMapping(index)"
          class="mt-6"
        >
          移除
        </Button>
      </div>
    </div>

    <!-- 添加映射按钮 -->
    <div class="mt-4">
      <Button variant="outline" @click="addMapping">
        + 添加字段映射
      </Button>
    </div>

    <!-- 验证错误提示 -->
    <div v-if="validationErrors.length > 0" class="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
      <h5 class="font-semibold mb-2 text-red-800">验证错误</h5>
      <ul class="text-sm text-red-700 list-disc pl-5 space-y-1">
        <li v-for="(error, i) in validationErrors" :key="i">{{ error }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import Button from '../../ui/button/Button.vue';
import Label from '../../ui/label/Label.vue';
import Input from '../../ui/input/Input.vue';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '../../ui/select';

interface Mapping {
  output: string;
  source: string;
}

const props = defineProps<{
  modelValue: Mapping[];
  availableFields: string[];
}>();

const emit = defineEmits(['update:modelValue']);

const validationErrors = ref<string[]>([]);
const showVisualPicker = ref(true);
const showSessionPicker = ref(true);

// 本地映射状态以便双向绑定
const localMappings = ref<Mapping[]>([]);

watch(
  () => props.modelValue,
  (newVal) => {
    localMappings.value = newVal;
    validateAll();
  },
  { immediate: true, deep: true }
);

watch(
  () => localMappings.value,
  (newVal) => {
    emit('update:modelValue', newVal);
  },
  { deep: true }
);

function addMapping() {
  localMappings.value.push({ output: '', source: '' });
}

function removeMapping(index: number) {
  localMappings.value.splice(index, 1);
  validateAll();
}

function validateMapping(index: number) {
  const mapping = localMappings.value[index];
  const errors: string[] = [];
  
  if (!mapping.output || mapping.output.trim() === '') {
    errors.push(`输出字段 ${index + 1} 不能为空`);
  }
  
  if (!mapping.source || mapping.source.trim() === '') {
    errors.push(`源字段 ${index + 1} 不能为空`);
  } else if (!props.availableFields.includes(mapping.source)) {
    errors.push(`源字段 ${index + 1} 无效，请选择有效选项`);
  }
  
  // 检查重复的输出字段
  const outputs = localMappings.value.map(m => m.output.trim()).filter(Boolean);
  if (outputs.length !== new Set(outputs).size) {
    errors.push('存在重复的输出字段名称');
  }
  
  validationErrors.value = errors;
}

function validateAll() {
  validationErrors.value = [];
  localMappings.value.forEach((_, index) => validateMapping(index));
}

function startVisualSelection() {
  // TODO: 实现可视化选择器逻辑
  console.log('启动可视化选择器');
}

function pullFromSession() {
  // TODO: 从会话拉取数据
  console.log('从会话拉取数据');
}
</script>