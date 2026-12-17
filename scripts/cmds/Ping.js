.cmd install ping.js const os = require("os");
const fs = require("fs-extra");
const path = require("path");
const moment = require("moment-timezone");

/**
 * Converts a string into a bold sans-serif Unicode style.
 * @param {string} text
 * @returns {string}
 */
function toBoldSans(text) {
	const map = {
		A: "𝗔", B: "𝗕", C: "𝗖", D: "𝗗", E: "𝗘", F: "𝗙", G: "𝗚", H: "𝗛", I: "𝗜", J: "𝗝", K: "𝗞", L: "𝗟", M: "𝗠",
		N: "𝗡", O: "𝗢", P: "𝗣", Q: "𝗤", R: "𝗥", S: "𝗦", T: "𝗧", U: "𝗨", V: "𝗩", W: "𝗪", X: "𝗫", Y: "𝗬", Z: "𝗭",
		a: "𝗮", b: "𝗯", c: "𝗰", d: "𝗱", e: "𝗲", f: "𝗳", g: "𝗴", h: "𝗵", i: "𝗶", j: "𝗷", k: "𝗸", l: "𝗹", m: "𝗺",
		n: "𝗻", o: "𝗼", p: "𝗽", q: "𝗾", r: "𝗿", s: "𝘀", t: "𝘁", u: "𝘂", v: "𝘃", w: "𝘄", x: "𝘅", y: "𝘆", z: "𝘇",
		0: "𝟬", 1: "𝟭", 2: "𝟮", 3: "𝟯", 4: "𝟰", 5: "𝟱", 6: "𝟲", 7: "𝟳", 8: "𝟴", 9: "𝟵"
	};
	return String(text).split("").map((ch) => map[ch] || ch).join("");
}

/**
 * Formats byte count into human-readable units.
 * @param {number} bytes
 * @returns {string}
 */
function formatBytes(bytes) {
	const safeBytes = Math.max(0, Number(bytes) || 0);
	if (safeBytes === 0) return "0 B";
	const units = ["B", "KB", "MB", "GB", "TB"];
	const idx = Math.min(units.length - 1, Math.floor(Math.log(safeBytes) / Math.log(1024)));
	const value = safeBytes / Math.pow(1024, idx);
	return `${value.toFixed(idx === 0 ? 0 : 2)} ${units[idx]}`;
}

/**
 * Formats seconds into days, hours, minutes, and seconds.
 * @param {number} totalSeconds
 * @returns {string}
 */
function formatDuration(totalSeconds) {
	const secs = Math.max(0, Math.floor(Number(totalSeconds) || 0));
	const days = Math.floor(secs / 86400);
	const hours = Math.floor((secs % 86400) / 3600);
	const minutes = Math.floor((secs % 3600) / 60);
	const seconds = secs % 60;

	const parts = [];
	if (days > 0) parts.push(`${days}d`);
	if (hours > 0) parts.push(`${hours}h`);
	if (minutes > 0) parts.push(`${minutes}m`);
	parts.push(`${seconds}s`);
	return parts.join(" ");
}

/**
 * Builds a compact visual progress bar.
 * @param {number} percent
 * @param {number} length
 * @returns {string}
 */
function buildProgressBar(percent, length = 10) {
	const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
	const filled = Math.round((clamped / 100) * length);
	return "▰".repeat(filled) + "▱".repeat(Math.max(0, length - filled));
}

/**
 * Reads disk usage for the given directory path using Node's statfsSync.
 * @param {string} targetPath
 * @returns {{ total: number, free: number, used: number, usedPercent: number } | null}
 */
function getDiskInfo(targetPath) {
	try {
		if (typeof fs.statfsSync !== "function") return null;
		const stats = fs.statfsSync(targetPath);
		const blockSize = Number(stats.bsize) || 4096;
		const total = (Number(stats.blocks) || 0) * blockSize;
		const free = (Number(stats.bavail) || 0) * blockSize;
		const used = Math.max(0, total - free);
		const usedPercent = total > 0 ? (used / total) * 100 : 0;
		return { total, free, used, usedPercent };
	} catch {
		return null;
	}
}

module.exports = {
	config: {
		name: "ping.js",
		aliases: ["ping", "stats"],
		version: "2.0",
		author: "JABED",
		countDown: 5,
		role: 0,
		description: {
			en: "Display stylish live bot uptime, ping latency, runtime status, memory, and storage info.",
			bn: "বটের লাইভ আপটাইম, পিং লেটেন্সি, রানিং স্ট্যাটাস, মেমোরি ও স্টোরেজ তথ্য দেখায়।"
		},
		category: "info",
		guide: {
			en: "{pn}",
			bn: "{pn}"
		}
	},

	langs: {
		en: {
			header: "⚡ 𝗦𝗬𝗦𝗧𝗘𝗠 𝗦𝗧𝗔𝗧𝗨𝗦 & 𝗨𝗣𝗧𝗜𝗠𝗘 ⚡",
			botUptime: "Bot Uptime",
			hostUptime: "Host Uptime",
			ping: "Ping Latency",
			responseTime: "Send Roundtrip",
			status: "Running State",
			statusValue: "ONLINE & ACTIVE",
			memory: "Process / System RAM",
			storage: "Disk Storage",
			storageUnavailable: "Disk stats unavailable on this runtime",
			platform: "Runtime & Host",
			timestamp: "Checked At",
			footer: "✨ All systems nominal • Live telemetry ✨",
			error: "⚠️ Unable to fetch system telemetry right now. Please try again shortly."
		},
		bn: {
			header: "⚡ 𝗦𝗬𝗦𝗧𝗘𝗠 𝗦𝗧𝗔𝗧𝗨𝗦 & 𝗨𝗣𝗧𝗜𝗠𝗘 ⚡",
			botUptime: "বট আপটাইম",
			hostUptime: "হোস্ট আপটাইম",
			ping: "পিং লেটেন্সি",
			responseTime: "মেসেজ রাউন্ডট্রিপ",
			status: "রানিং স্ট্যাটাস",
			statusValue: "অনলাইন ও সক্রিয়",
			memory: "প্রসেস / সিস্টেম র‍্যাম",
			storage: "ডিস্ক স্টোরেজ",
			storageUnavailable: "এই রানটাইমে ডিস্ক তথ্য পাওয়া যাচ্ছে না",
			platform: "রানটাইম ও হোস্ট",
			timestamp: "চেক করার সময়",
			footer: "✨ সব সিস্টেম সচল আছে • লাইভ তথ্য ✨",
			error: "⚠️ এই মুহূর্তে সিস্টেমের তথ্য আনা যাচ্ছে না। কিছুক্ষণ পর আবার চেষ্টা করুন।"
		}
	},

	onStart: async function ({ event, message, usersData, threadsData, getLang }) {
		const startTime = Date.now();
		try {
			const sentMsg = await message.reply("⏳");
			const roundtripMs = Math.max(1, Date.now() - startTime);

			const eventAgeMs = event && event.timestamp ? Math.abs(Date.now() - Number(event.timestamp)) : null;
