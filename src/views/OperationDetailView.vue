<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ArrowLeft, Clock, FileText, Map, Settings, Plus, Download } from 'lucide-vue-next';

// Use basic Leaflet implementation via plain objects instead of heavy vue wrappers for simplicity and perf in Vue 3
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const route = useRoute();
const router = useRouter();
const activeTab = ref('map');

const operationId = route.params.id;

onMounted(() => {
  // Init Map if map tab is active (which it is by default)
  initMap();
});

const initMap = () => {
  setTimeout(() => {
    const mapContainer = document.getElementById('map-container');
    if (mapContainer && !mapContainer._leaflet_id) {
      const map = L.map('map-container').setView([20.659698, -103.349609], 15);
      
      // Satellite Base Layer (Esri or similar free proxy for demo)
      L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
      }).addTo(map);

      // Add a demo polygon representing the operation area
      const latlngs = [
          [20.66, -103.35],
          [20.66, -103.34],
          [20.65, -103.34],
          [20.65, -103.35]
      ];
      L.polygon(latlngs, {color: '#3b82f6', weight: 2, fillOpacity: 0.2}).addTo(map);
    }
  }, 100);
};
</script>

<template>
  <div class="h-full flex flex-col space-y-4">
    <!-- Context Header -->
    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-3 text-sitemark-600">
        <a-button type="text" shape="circle" @click="router.push('/operations')">
          <ArrowLeft :size="18" />
        </a-button>
        <span class="font-medium hover:text-blue-600 cursor-pointer text-sm">Operations</span>
        <span class="text-sitemark-300">/</span>
        <span class="font-semibold text-sitemark-900">{{ operationId }} - Topography As-Built</span>
      </div>
      <div class="flex space-x-2">
         <a-button size="small"><Settings :size="14" class="mr-1"/> Manage</a-button>
      </div>
    </div>

    <!-- Main Content Split -->
    <div class="flex-1 flex gap-4 min-h-0">
      
      <!-- Left Column: Timeline / Info sidebar -->
      <div class="w-72 flex-none bg-white rounded-xl shadow-sm border border-sitemark-200 p-5 flex flex-col overflow-y-auto">
        <h3 class="font-semibold text-sitemark-800 mb-6 flex items-center">
          <Clock :size="16" class="mr-2 text-blue-500" /> Operation Progress
        </h3>
        
        <a-steps direction="vertical" :current="3" size="small" class="custom-steps mb-8">
          <a-step title="Accepted" description="Oct 10, 09:00 AM" />
          <a-step title="Assigned" description="Oct 10, 11:30 AM" />
          <a-step title="Flights Planned" description="Oct 11, 08:00 AM" />
          <a-step title="In Progress" description="Currently capturing" />
          <a-step title="Data Uploaded" />
        </a-steps>

        <a-divider />

        <div class="space-y-4">
          <div>
            <div class="text-xs text-sitemark-400 uppercase tracking-wider font-semibold mb-1">Details</div>
            <div class="bg-sitemark-50 rounded p-3 text-sm space-y-2">
               <div class="flex justify-between"><span class="text-sitemark-500">Area</span> <span class="font-medium text-sitemark-800">45.2 ha</span></div>
               <div class="flex justify-between"><span class="text-sitemark-500">CRS</span> <span class="font-medium text-sitemark-800">WGS84 / UTM 14N</span></div>
               <div class="flex justify-between"><span class="text-sitemark-500">Pilot</span> <span class="font-medium text-sitemark-800">Alvaro Ruiz</span></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Tabs and Map/Content -->
      <div class="flex-1 bg-white rounded-xl shadow-sm border border-sitemark-200 flex flex-col overflow-hidden">
        <!-- Tabs -->
        <div class="border-b border-sitemark-200 px-4 pt-4 bg-sitemark-50/50">
          <a-tabs v-model:activeKey="activeTab" @change="activeTab === 'map' && initMap()" class="custom-tabs">
            <a-tab-pane key="map">
              <template #tab>
                <span class="flex items-center"><Map :size="16" class="mr-2" /> Map View</span>
              </template>
            </a-tab-pane>
            <a-tab-pane key="activity">
              <template #tab>
                <span class="flex items-center"><Clock :size="16" class="mr-2" /> Activity</span>
              </template>
            </a-tab-pane>
            <a-tab-pane key="documents">
              <template #tab>
                <span class="flex items-center"><FileText :size="16" class="mr-2" /> Documents</span>
              </template>
            </a-tab-pane>
          </a-tabs>
        </div>

        <!-- Tab Content -->
        <div class="flex-1 relative bg-sitemark-50">
          <!-- Map Tab -->
          <div v-show="activeTab === 'map'" id="map-container" class="absolute inset-0 z-0"></div>
          
          <!-- Activity Tab -->
          <div v-show="activeTab === 'activity'" class="p-6 h-full overflow-y-auto z-10 relative bg-white">
            <a-timeline>
              <a-timeline-item color="blue">Pilot assigned to operation <span class="text-xs text-sitemark-400 ml-2">2 hours ago</span></a-timeline-item>
              <a-timeline-item color="green">Flight plan generated <span class="text-xs text-sitemark-400 ml-2">Yesterday</span></a-timeline-item>
              <a-timeline-item color="green">Operation accepted <span class="text-xs text-sitemark-400 ml-2">Oct 10</span></a-timeline-item>
            </a-timeline>
          </div>

          <!-- Documents Tab -->
          <div v-show="activeTab === 'documents'" class="p-6 h-full z-10 relative bg-white">
            <div class="flex justify-end mb-4">
              <a-button type="primary" class="bg-blue-600"><Download :size="14" class="mr-1"/> Upload File</a-button>
            </div>
            <a-empty description="No documents uploaded yet for this operation." />
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<style>
/* Adjust Ant Design steps to look like Sitemark */
.custom-steps .ant-steps-item-title {
  font-size: 14px !important;
  color: #334155 !important;
  font-weight: 500;
}
.custom-steps .ant-steps-item-description {
  font-size: 12px !important;
  color: #94a3b8 !important;
}
.custom-tabs .ant-tabs-nav {
  margin-bottom: 0 !important;
}
.custom-tabs .ant-tabs-tab {
  padding: 8px 16px 12px !important;
}

/* Ensure map z-index is lower than popups if any */
.leaflet-container {
  font-family: inherit;
  z-index: 0;
}
</style>
