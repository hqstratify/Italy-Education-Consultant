import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';

/**
 * Multi-page build: the home page, the contact page and three legal pages.
 * Each becomes a real static route (/contact/, /privacy-policy/,
 * /terms-and-conditions/, /disclaimer/), so deep links and browser
 * back/forward work on any host with no server rewrites and no client-side
 * router.
 */
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        contact: resolve(__dirname, 'contact/index.html'),
        // Guide pages P1–P5 (brief section 3)
        p1: resolve(__dirname, 'italy-university-admissions/index.html'),
        p2: resolve(__dirname, 'cost-of-studying-in-italy/index.html'),
        p3: resolve(__dirname, 'italy-student-visa-checklist/index.html'),
        p4: resolve(__dirname, 'declaration-of-value-italy/index.html'),
        p5: resolve(__dirname, 'study-in-italy-without-ielts/index.html'),
        p6: resolve(__dirname, 'dsu-scholarship-italy/index.html'),
        p7: resolve(__dirname, 'education-loan-for-italy/index.html'),
        p8: resolve(__dirname, 'study-in-italy-after-12th/index.html'),
        p9: resolve(__dirname, 'masters-in-italy/index.html'),
        p10: resolve(__dirname, 'universitaly-pre-enrolment/index.html'),
        p11: resolve(__dirname, 'student-stories/index.html'),
        p12: resolve(__dirname, 'medicine-in-italy/index.html'),
        p13: resolve(__dirname, 'part-time-work-in-italy/index.html'),
        // Locations — hub + Delhi (long page) + the 17 short pages
        locations: resolve(__dirname, 'locations/index.html'),
        loc1: resolve(__dirname, 'italy-education-consultants-delhi/index.html'),
        loc2: resolve(__dirname, 'italy-education-consultants-noida/index.html'),
        loc3: resolve(__dirname, 'italy-education-consultants-ghaziabad/index.html'),
        loc4: resolve(__dirname, 'italy-education-consultants-faridabad/index.html'),
        loc5: resolve(__dirname, 'italy-education-consultants-lucknow/index.html'),
        loc6: resolve(__dirname, 'italy-education-consultants-meerut/index.html'),
        loc7: resolve(__dirname, 'italy-education-consultants-jaipur/index.html'),
        loc8: resolve(__dirname, 'italy-education-consultants-mumbai/index.html'),
        loc9: resolve(__dirname, 'italy-education-consultants-pune/index.html'),
        loc10: resolve(__dirname, 'italy-education-consultants-hyderabad/index.html'),
        loc11: resolve(__dirname, 'italy-education-consultants-kolkata/index.html'),
        loc12: resolve(__dirname, 'italy-education-consultants-chennai/index.html'),
        loc13: resolve(__dirname, 'italy-education-consultants-bangalore/index.html'),
        loc14: resolve(__dirname, 'italy-education-consultants-chandigarh/index.html'),
        loc15: resolve(__dirname, 'italy-education-consultants-dehradun/index.html'),
        loc16: resolve(__dirname, 'italy-education-consultants-dubai/index.html'),
        loc17: resolve(__dirname, 'italy-education-consultants-nepal/index.html'),
        loc18: resolve(__dirname, 'italy-education-consultants-bangladesh/index.html'),
        loc19: resolve(__dirname, 'italy-education-consultants-rohini/index.html'),
        privacy: resolve(__dirname, 'privacy-policy/index.html'),
        terms: resolve(__dirname, 'terms-and-conditions/index.html'),
        disclaimer: resolve(__dirname, 'disclaimer/index.html'),
      },
    },
  },
});
