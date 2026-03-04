<template>
  <div>
    <!-- 父子组件通信：通过 props 传递数据，子组件通过 $emit 触发事件 -->
    <ChildComponent :message="parentMessage" @child-event="handleChildEvent" />

    <!-- v-model 双向绑定 -->
    <ChildComponentVModel v-model="sharedData" />

    <!-- 跨层级通信：通过 provide/inject -->
    <GrandParentComponent />

    <!-- 任意组件通信：通过 mitt 事件总线 -->
    <button @click="emitEvent">Emit Event</button>

    <!-- 全局状态管理：通过 Pinia -->
    <p>Global Count: {{ globalCount }}</p>
    <button @click="incrementGlobalCount">Increment Global Count</button>
  </div>
</template>

<script>
import { provide, inject, ref } from 'vue';
import mitt from 'mitt';
// import { useGlobalStore } from '@/store';

const emitter = mitt();

export default {
  name: 'Home',
  components: {
    ChildComponent: {
      props: ['message'],
      template: '<div>{{ message }} <button @click="$emit(\'child-event\', \"Child Event Triggered\")">Trigger Event</button></div>'
    },
    ChildComponentVModel: {
      props: ['modelValue'],
      emits: ['update:modelValue'],
      template: '<input :value="modelValue" @input="$emit(\'update:modelValue\', $event.target.value)" />'
    },
    GrandParentComponent: {
      template: '<ParentComponent />',
      components: {
        ParentComponent: {
          template: '<ChildComponentInject />',
          components: {
            ChildComponentInject: {
              setup() {
                const injectedValue = inject('providedValue');
                return { injectedValue };
              },
              template: '<div>Injected Value: {{ injectedValue }}</div>'
            }
          },
          setup() {
            provide('providedValue', 'Provided Data');
          }
        }
      }
    }
  },
  setup() {
    // const globalStore = useGlobalStore();
    const globalCount = globalStore.count;
    const incrementGlobalCount = globalStore.increment;

    const parentMessage = 'Hello from Parent';
    const sharedData = ref('Shared Data');

    const handleChildEvent = (event) => {
      console.log(event);
    };

    const emitEvent = () => {
      emitter.emit('custom-event', 'Event Data');
    };

    emitter.on('custom-event', (data) => {
      console.log('Received Event:', data);
    });

    return {
      parentMessage,
      sharedData,
      handleChildEvent,
      emitEvent,
      globalCount,
      incrementGlobalCount
    };
  }
};
</script>

<style>
/* 添加一些样式以便更好地展示组件 */
</style>