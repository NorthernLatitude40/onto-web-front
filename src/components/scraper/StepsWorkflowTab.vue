<template>
  <div class="form-grid">
    <div class="form-group full-width">
      <Label>步骤流程</Label>
      <p class="step-description">
        定义多个步骤，每个步骤可以独立选择爬取模式（API 或 浏览器动态模式）
      </p>

      <div class="steps-container">
        <Card
          v-for="(step, index) in stepList"
          :key="step.id"
          class="mb-3 step-card"
          draggable="true"
          @dragstart="$emit('dragstart', $event, index)"
          @dragover.prevent="$emit('dragover', $event, index)"
          @dragenter.prevent="$emit('dragenter', $event, index)"
          @dragend="$emit('dragend')"
          @drop="$emit('drop', $event, index)"
        >
          <template #header>
            <div class="flex items-center gap-2">
              <span class="font-medium text-gray-800"
                >步骤 {{ index + 1 }}</span
              >
              <span class="step-name" v-if="step.step_name">{{ step.step_name }}</span>
              <div class="ml-auto flex gap-2">
                <Button
                  @click="$emit('duplicate', index)"
                  variant="outline"
                  size="sm"
                >
                  <CopyIcon class="h-4 w-4" />
                </Button>
                <Button
                  @click="$emit('remove', index)"
                  variant="destructive"
                  size="sm"
                >
                  <Trash2Icon class="h-4 w-4" />
                </Button>
              </div>
            </div>
          </template>

          <div class="step-card-content">
            <!-- Basic step fields (always visible) -->
            <div class="form-group full-width mb-3 space-y-2">
              <Label class="block">步骤名称</Label>
              <Input
                v-model="step.step_name"
                placeholder="例如: 初始请求, 详情页抓取"
              />
            </div>
 
            <div class="form-group full-width mb-3 space-y-2">
              <Label class="block">爬取模式</Label>
              <Select v-model="step.mode">
                <SelectTrigger class="w-full">
                  <SelectValue placeholder="选择爬取模式..." />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectItem value="api">API 模式</SelectItem>
                  <SelectItem value="playwright">浏览器模式</SelectItem>
                </SelectContent>
              </Select>
            </div>
 
            <!-- Core fields (always visible) -->
            <component :is="fieldComponents[step.mode]" :step="step" />
          </div>
        </Card>
      </div>

      <Button @click="$emit('add')" variant="outline" size="sm" class="mt-3">
        <PlusIcon class="mr-2 h-4 w-4" /> 添加新步骤
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Step } from "@/composables/useScraperConfig";
import { CopyIcon, PlusIcon, Trash2Icon } from "@lucide/vue";
import { computed, watch, type Component } from "vue";
import StepApiFields from "./StepApiFields.vue";
import StepPlaywrightFields from "./StepPlaywrightFields.vue";

const props = withDefaults(defineProps<{ steps: Step[] }>(), {
  steps: () => [],
});

const emit = defineEmits([
  "add",
  "remove",
  "duplicate",
  "dragstart",
  "dragover",
  "dragenter",
  "dragend",
  "drop",
  "update:steps",
]);

const fieldComponents: Record<string, Component> = {
  api: StepApiFields,
  playwright: StepPlaywrightFields,
};

const stepList = computed(() => props.steps as any[]);

// Handle mode switching and preserve parsing_rules
watch(
  () => props.steps.map((s) => s.mode),
  (newModes, oldModes) => {
    newModes.forEach((newMode, index) => {
      const oldMode = oldModes[index];
      if (oldMode && newMode !== oldMode) {
        // Mode changed - preserve parsing_rules
        emit("update:steps", updateStepMode(index, newMode));
      }
    });
  },
  { deep: true },
);

function updateStepMode(stepIndex: number, newMode: string) {
  const steps = [...props.steps];
  const step = steps[stepIndex] as any;

  // Extract parsing_rules before mode switch
  let parsingRules: any = null;
  if (step.parsing_rules) {
    if (Array.isArray(step.parsing_rules)) {
      parsingRules = [...step.parsing_rules];
    } else {
      parsingRules = { ...step.parsing_rules };
    }
  }

  // Update mode
  step.mode = newMode as "api" | "playwright";

  // Restore parsing_rules after mode switch
  if (parsingRules) {
    if (Array.isArray(parsingRules)) {
      step.parsing_rules = parsingRules;
    } else {
      step.parsing_rules = parsingRules;
    }
  }

  return steps;
}
</script>
