module.exports = {
  config: {
    name: "kiss",
    aliases: ["chumma", "umma"],
    version: "2.5",
    author: "RAFSUU",
    countDown: 5,
    role: 0,
    description: "Text-based romantic & funny kiss command",
    category: "fun",
    guide: "{pn} @mention অথবা কারো মেসেজে রিপ্লাই দিয়ে লিখুন"
  },

  onStart: async function ({ api, message, event, usersData, threadsData, args }) {
    try {
      const senderID = event.senderID;
      let targetID = Object.keys(event.mentions || {})[0];

      if (!targetID && event.messageReply) {
        targetID = event.messageReply.senderID;
      }

      if (!targetID && args.length > 0) {
        const mentionName = args.join(" ").replace(/^@/, "").trim().toLowerCase();
        const threadData = await threadsData.get(event.threadID);
        if (threadData && threadData.members) {
          const found = threadData.members.find(m => m.name && m.name.toLowerCase().includes(mentionName));
          if (found) targetID = found.userID;
        }
      }

      if (!targetID) {
        return message.reply("কাকে কিস দিবি জানু? কাউকে মেনশন কর অথবা তার মেসেজে রিপ্লাই দিয়ে `/kiss` লেখ! 😘💋");
      }

      if (targetID === senderID) {
        return message.reply("আয়নার সামনে গিয়ে নিজেকে নিজেই উম্মাহ দে! 😂🪞💋");
      }

      let senderName = await usersData.getName(senderID);
      if (!senderName || senderName === "null") {
        const info = await api.getUserInfo(senderID);
        senderName = info[senderID]?.name || "কেউ একজন";
      }

      let targetName = await usersData.getName(targetID);
      if (!targetName || targetName === "null") {
        const info = await api.getUserInfo(targetID);
        targetName = info[targetID]?.name || "জানু";
      }

      const kissReplies = [
        `উম্মাহ!! 😘💋 ${senderName} লজ্জায় লাল হয়ে ${targetName}-এর গালে একটা মিষ্টি কিস দিয়ে দিল! 🙈💖`,
        `💋✨ ${senderName} দৌড়ে এসে ${targetName}-এর কপালে একটা ভালোবাসার চুমু এঁকে দিল! 🥰🌹`,
        `😘🔥 ${senderName}-এর ফ্লাইং কিস গিয়ে সোজা ${targetName}-এর হৃদয়ে ল্যান্ড করেছে! 💘🚀`,
        `🙈💕 চুপিচুপি এসে ${senderName} টুক করে ${targetName}-এর গালে একটা উম্মাহ দিয়ে পালাল! 🏃‍♂️💨💋`,
        `😘🍫 ${senderName} এমন মিষ্টি একটা কিস দিল ${targetName}-কে যে আশেপাশের বাতাসও রোমান্টিক হয়ে গেল! 🌸✨`,
        `💋⚡ ${senderName}-এর সারপ্রাইজ কিস খেয়ে ${targetName} একদম স্ট্যাচু হয়ে গেছে! লজ্জায় টমেটো! 🍅😳`,
        `🥰💞 ${senderName} খুব আদর করে ${targetName}-এর হাতে আর গালে ভালোবাসার চুমু দিল! 🌷👑`,
        `😘🎉 উম্মাহহহ!! ${senderName} একসাথে ১০০টা ফ্লাইং কিস পাঠাল ${targetName}-এর জন্য! 💋💌`
      ];

      const randomText = kissReplies[Math.floor(Math.random() * kissReplies.length)];

      return message.reply({
        body: `╔════════════════════╗\n   💋 𝐒𝐖𝐄𝐄𝐓 𝐊𝐈𝐒𝐒 😘\n╚════════════════════╝\n\n${randomText}`,
        mentions: [
          { tag: senderName, id: senderID },
          { tag: targetName, id: targetID }
        ]
      });

    } catch (err) {
      console.error("[KISS ERROR]", err);
      return message.reply("❌ কিস দিতে গিয়ে লজ্জা পেয়ে গেছি!");
    }
  }
};
