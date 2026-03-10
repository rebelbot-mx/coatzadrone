<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { Search, List, LayoutGrid, Download, Plus } from 'lucide-vue-next';

const router = useRouter();
const viewMode = ref('table');

const columns = [
  { title: '', dataIndex: 'thumbnail', key: 'thumbnail', width: 80 },
  { title: 'Project / Site', dataIndex: 'site', key: 'site', sorter: true },
  { title: 'Data Product', dataIndex: 'product', key: 'product' },
  { title: 'Status', dataIndex: 'status', key: 'status' },
  { title: 'Completed Date', dataIndex: 'completedDate', key: 'completedDate' },
  { title: 'Actions', dataIndex: 'actions', key: 'actions', width: 100 },
];

const data = ref([
  {
    id: 'OP-1029',
    thumbnail: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=100&h=100&fit=crop&q=80',
    site: 'TEST_PERU_NORTH',
    project: 'Eolic Expansion',
    product: 'Topography As-Built',
    status: 'COMPLETED',
    completedDate: 'Oct 12, 2025',
  },
  {
    id: 'OP-1030',
    thumbnail: 'https://images.unsplash.com/photo-1542361345-89ce1f114620?w=100&h=100&fit=crop&q=80',
    site: 'MINING_SECTOR_7',
    project: 'Quarterly Audit',
    product: 'Volumetrics',
    status: 'PLANNED',
    completedDate: '-',
  },
  {
    id: 'OP-1031',
    thumbnail: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=100&h=100&fit=crop&q=80',
    site: 'SOLAR_FIELD_BETA',
    project: 'Preventive Maint',
    product: 'Thermal Inspection',
    status: 'ASSIGNED',
    completedDate: '-',
  }
]);

const goToDetail = (record) => {
  router.push(`/operations/${record.id}`);
};
</script>

<template>
  <div class="h-full flex flex-col bg-white rounded-xl shadow-sm border border-sitemark-200 overflow-hidden">
    <!-- Toolbar -->
    <div class="p-4 border-b border-sitemark-200 flex items-center justify-between bg-sitemark-50/50">
      <div class="flex items-center space-x-3 w-1/3">
        <a-input placeholder="Search operations, sites..." prefix-icon="Search">
          <template #prefix><Search :size="16" class="text-sitemark-400" /></template>
        </a-input>
      </div>
      
      <div class="flex items-center space-x-4">
        <a-radio-group v-model:value="viewMode" button-style="solid" size="middle">
          <a-radio-button value="table">
            <div class="flex items-center space-x-1"><List :size="16" /></div>
          </a-radio-button>
          <a-radio-button value="board">
            <div class="flex items-center space-x-1"><LayoutGrid :size="16" /></div>
          </a-radio-button>
        </a-radio-group>
        <a-divider type="vertical" />
        <a-button><Download :size="16" class="mr-2" /> Export</a-button>
        <a-button type="primary" class="bg-blue-600"><Plus :size="16" class="mr-2" /> Add Operation</a-button>
      </div>
    </div>

    <!-- Data Area -->
    <div class="flex-1 overflow-auto p-4 bg-white">
      <a-table 
        v-if="viewMode === 'table'"
        :columns="columns" 
        :data-source="data" 
        :pagination="false"
        class="custom-table"
        @row="(record) => ({ onClick: () => goToDetail(record) })"
        row-class-name="cursor-pointer hover:bg-sitemark-50 transition-colors"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'thumbnail'">
            <img :src="record.thumbnail" class="w-10 h-10 object-cover rounded shadow-sm border border-sitemark-200" />
          </template>
          
          <template v-else-if="column.key === 'site'">
            <div>
              <div class="font-medium text-sitemark-800">{{ record.site }}</div>
              <div class="text-xs text-sitemark-400">{{ record.id }} • {{ record.project }}</div>
            </div>
          </template>

          <template v-else-if="column.key === 'status'">
            <a-tag :color="record.status === 'COMPLETED' ? 'success' : record.status === 'PLANNED' ? 'warning' : 'processing'" class="rounded-full px-3 py-0.5 border-none font-medium">
              {{ record.status }}
            </a-tag>
          </template>

          <template v-else-if="column.key === 'actions'">
             <a-button type="link" size="small" @click.stop="goToDetail(record)">View</a-button>
          </template>
        </template>
      </a-table>

      <!-- Board View Placeholder -->
      <div v-else class="h-full flex items-center justify-center text-sitemark-400 font-medium">
        Kanban Board View (Coming Soon)
      </div>
    </div>
  </div>
</template>

<style>
/* Clean up Ant Design Table borders to look more like Sitemark (Tailwind/TailwindUI style) */
.custom-table .ant-table-thead > tr > th {
  background-color: #f8fafc !important;
  color: #64748b !important;
  font-weight: 500;
  border-bottom: 1px solid #e2e8f0 !important;
  padding: 12px 16px !important;
}
.custom-table .ant-table-tbody > tr > td {
  border-bottom: 1px solid #f1f5f9 !important;
}
</style>
