import { defineAsyncComponent } from 'vue';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import './styles/feather-flow.css';

import AffiliateCTA from './components/AffiliateCTA.vue';
import FeaturedBrand from './components/FeaturedBrand.vue';
import DataChartSvg from './components/DataChartSvg.vue';

const SubscriptionWorkspace = defineAsyncComponent(() => import('./components/SubscriptionWorkspace.vue'));
const TrafficCalculator = defineAsyncComponent(() => import('./components/TrafficCalculator.vue'));
const BrandCompare = defineAsyncComponent(() => import('./components/BrandCompare.vue'));
const CompatibilityMatrix = defineAsyncComponent(() => import('./components/CompatibilityMatrix.vue'));
const DiagnosticFlow = defineAsyncComponent(() => import('./components/DiagnosticFlow.vue'));
const ShortDramaCost = defineAsyncComponent(() => import('./components/ShortDramaCost.vue'));
const EvidencePanel = defineAsyncComponent(() => import('./components/EvidencePanel.vue'));
const JourneyNavigator = defineAsyncComponent(() => import('./components/JourneyNavigator.vue'));
const EntityDirectory = defineAsyncComponent(() => import('./components/EntityDirectory.vue'));
const PriceHistoryChart = defineAsyncComponent(() => import('./components/PriceHistoryChart.vue'));

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('AffiliateCTA', AffiliateCTA);
    app.component('FeaturedBrand', FeaturedBrand);
    app.component('SubscriptionWorkspace', SubscriptionWorkspace);
    app.component('TrafficCalculator', TrafficCalculator);
    app.component('BrandCompare', BrandCompare);
    app.component('CompatibilityMatrix', CompatibilityMatrix);
    app.component('DiagnosticFlow', DiagnosticFlow);
    app.component('ShortDramaCost', ShortDramaCost);
    app.component('EvidencePanel', EvidencePanel);
    app.component('DataChartSvg', DataChartSvg);
    app.component('JourneyNavigator', JourneyNavigator);
    app.component('EntityDirectory', EntityDirectory);
    app.component('PriceHistoryChart', PriceHistoryChart);
  },
} satisfies Theme;
