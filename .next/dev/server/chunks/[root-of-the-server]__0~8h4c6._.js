module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/app/api/preferences/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
/* ─────────────────────────────────────────────────────────
   📡 PREFERENCES API — Google Sheets Integration
   
   Receives song + cake choices and pushes them to a
   Google Sheet via Apps Script web app.
   
   SETUP (5 min):
   1. Create a Google Sheet with headers: Timestamp | Song | Cake | Dance
   2. Go to Extensions → Apps Script
   3. Paste this script:
   
      function doPost(e) {
        const sheet = SpreadsheetApp.getActiveSheet();
        const data = JSON.parse(e.postData.contents);
        sheet.appendRow([new Date(), data.song, data.cake, data.dance]);
        return ContentService.createTextOutput(
          JSON.stringify({ status: "ok" })
        ).setMimeType(ContentService.MimeType.JSON);
      }
   
   4. Deploy → New Deployment → Web App
      - Execute as: Me
      - Who has access: Anyone
   5. Copy the deployment URL and paste it below ↓
   ───────────────────────────────────────────────────────── */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
// ⚠️  PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE
const GOOGLE_SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycbzbgZfT4JFDK4QY6nhrAgK0J4Hj0NUe4HYJesmGmkEOt2M3u3W7NX_ZJvpG7NN5POoq8A/exec";
async function POST(req) {
    try {
        const body = await req.json();
        const { song, cake, dance } = body;
        // ─── Always log to server console as backup ───
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.log("🎵 Song preference:", song);
        console.log("🎂 Cake preference:", cake);
        console.log("💃 Dance answer:", dance);
        console.log("⏰ Timestamp:", new Date().toISOString());
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        // ─── Forward to Google Sheets if URL is configured ───
        if ("TURBOPACK compile-time truthy", 1) {
            await fetch(GOOGLE_SHEET_WEBHOOK, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    song,
                    cake,
                    dance,
                    timestamp: new Date().toISOString()
                })
            });
        } else //TURBOPACK unreachable
        ;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Invalid request"
        }, {
            status: 400
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0~8h4c6._.js.map