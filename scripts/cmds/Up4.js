const os = require("os");
const moment = require("moment-timezone");

const BRAND = "🪶 RAFSUU ➝ 🌷🩶💋";

module.exports = {
  config: {
    name: "up4",
    version: "18.0",
    author: "RAFSUU",
    countDown: 5,
    role: 0,
    description: "Stylish Serif & Monospace System Status",
    category: "system",
    guide: "{pn}"
  },

  onStart: async function ({ message }) {
    const startTime = Date.now();
    try {
      const uptime = process.uptime();
      const hours = Math.floor(uptime / 3600);
      const mins = Math.floor((uptime % 3600) / 60);
      const secs = Math.floor(uptime % 60);

      const totalRAM = (os.totalmem() / (1024 ** 3)).toFixed(2);
      const usedRAM = ((os.totalmem() - os.freemem()) / (1024 ** 3)).toFixed(2);
      const cpuCores = os.cpus().length;
      const platform = os.platform().toUpperCase();
      const arch = os.arch();
      const timeNow = moment().tz("Asia/Dhaka").format("hh:mm:ss A");
      const ping = Date.now() - startTime;

      const statusMsg = 
`┌─── ⋆⋅☆⋅⋆ ───┐
  𝐒𝐘𝐒𝐓𝐄𝐌 𝐌𝐎𝐍𝐈𝐓𝐎𝐑
└─── ⋆⋅☆⋅⋆ ───┘

◈ 𝐎𝐰𝐧𝐞𝐫 ➢ 𝐑𝐀𝐅𝐒𝐔𝐔 👑
◈ 𝐒𝐭𝐚𝐭𝐮𝐬 ➢ 𝐎𝐧𝐥𝐢𝐧𝐞 🟢
◈ 𝐒𝐩𝐞𝐞𝐝 ➢ \`${ping} ms\` ⚡
◈ 𝐔𝐩𝐭𝐢𝐦𝐞 ➢ \`${hours}h ${mins}m ${secs}s\` ⏳
◈ 𝐌𝐞𝐦𝐨𝐫𝐲 ➢ \`${usedRAM} GB / ${totalRAM} GB\` 🧬
◈ 𝐒𝐞𝐫𝐯𝐞𝐫 ➢ \`${platform} (${arch})\` 🖥️
◈ 𝐂𝐏𝐔 ➢ \`${cpuCores} Cores\` ⚙️
◈ 𝐓𝐢𝐦𝐞 ➢ \`${timeNow}\` 🕰️

⋆⋅☆⋅⋆ ━━━━━━━━━━━━━━ ⋆⋅☆⋅⋆
${BRAND}`;

      return message.reply(statusMsg);

    } catch (err) {
      console.error("[UP ERROR]", err);
      return message.reply("❌ জানু, সিস্টেম ডাটা লোড করতে সমস্যা হয়েছে!");
    }
  }
};
