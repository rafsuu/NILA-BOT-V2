module.exports = {
  config: {
    name: "slap",
    aliases: ["thappor", "chor"],
    version: "2.5",
    author: "RAFSUU",
    countDown: 5,
    role: 0,
    description: "Text-based funny slap command with mentions or reply",
    category: "fun",
    guide: "{pn} @mention অথবা কারো মেসেজে রিপ্লাই দিয়ে লিখুন"
  },

  onStart: async function ({ api, message, event, usersData, threadsData, args }) {
    try {
      const senderID = event.senderID;
      let targetID = Object.keys(event.mentions || {})[0];

      // যদি রিপ্লাই দেওয়া হয়
      if (!targetID && event.messageReply) {
        targetID = event.messageReply.senderID;
      }

      // যদি মেনশন কাজ না করে, তবে @নাম থেকে গ্রুপের মেম্বার খুঁজে বের করা
      if (!targetID && args.length > 0) {
        const mentionName = args.join(" ").replace(/^@/, "").trim().toLowerCase();
        const threadData = await threadsData.get(event.threadID);
        if (threadData && threadData.members) {
          const found = threadData.members.find(m => m.name && m.name.toLowerCase().includes(mentionName));
          if (found) targetID = found.userID;
        }
      }

      if (!targetID) {
        return message.reply("কাকে থাপ্পড় মারবি জানু? কাউকে মেনশন কর অথবা তার মেসেজে রিপ্লাই দিয়ে `/slap` লেখ! 🐤");
      }

      if (targetID === senderID) {
        return message.reply("পাগল নাকি! নিজের গালে নিজেই ঠাস করে থাপ্পড় মারলি কেন? 🥴👋");
      }

      let senderName = await usersData.getName(senderID);
      if (!senderName || senderName === "null") {
        const info = await api.getUserInfo(senderID);
        senderName = info[senderID]?.name || "কেউ একজন";
      }

      let targetName = await usersData.getName(targetID);
      if (!targetName || targetName === "null") {
        const info = await api.getUserInfo(targetID);
        targetName = info[targetID]?.name || "বেচারা";
      }

      const funnyReplies = [
        `ঠাস!! 👋💥 ${senderName} এমন জোরে ${targetName}-এর গালে থাপ্পড় মারল যে, ${targetName} এখন আকাশে তারা গুনছে! ✨😵`,
        `👋⚡ ${senderName} উড়ে এসে জুড়ে বসে ${targetName}-এর গালে ৫ ভোল্টের এক থাপ্পড় বসিয়ে দিল! দাঁত সব নড়ে গেছে! 🦷😂`,
        `চটাস!! 🖐️🔥 ${senderName}-এর হাতের জাদুকরী থাপ্পড় খেয়ে ${targetName} সোজা মঙ্গল গ্রহে ল্যান্ড করেছে! 🚀👽`,
        `👋😵‍💫 ${senderName} কষে এক চড় মারল ${targetName}-কে! গালের মধ্যে ৫ আঙুলের ছাপ বসে গেছে একদম পার্মানেন্ট! 🖐️🎨`,
        `ঠাসসস!! 💥 ${senderName}-এর থাপ্পড় খেয়ে ${targetName} বলছে— "আব্বা আর কোনোদিন এমন করব না!" 😭🙏`,
        `👋🌪️ ${senderName} এমন স্পিডে ${targetName}-কে থাপ্পড় মারল যে বাতাসের বেগে আশেপাশের সবার চুল উড়ে গেল! 💇‍♂️💨`,
        `ধুম!! 👋💣 ${senderName}-এর প্রো-ম্যাক্স থাপ্পড় খেয়ে ${targetName}-এর মোবাইল রিস্টার্ট হয়ে গেছে! 📵🤪`,
        `🖐️🎶 ঠাস করে এমন সুরেলা চড় মারল ${senderName}, যে ${targetName}-এর কানের ভেতর এখনো "টিং টং" বাজছে! 🔔😵`,
        `👋🧱 ${senderName}-এর হাতের থাপ্পড় খেয়ে ${targetName} দেয়ালের সাথে পোস্টার হয়ে লেগে গেছে! 🖼️🤣`,
        `চটাসস!! 👋🌶️ ${senderName} এমন ঝাল থাপ্পড় মারল যে ${targetName}-এর চোখ দিয়ে নোনা পানি বের হয়ে গেল! 🥹💧`,
        `👋🦖 ডাইনোসর স্টাইলে ${senderName} এক থাপ্পড় মারল ${targetName}-কে! গালের রঙ লাল টমেটো হয়ে গেছে! 🍅🔥`,
        `ঠাস!! 👋⚡ ${senderName}-এর চড় খেয়ে ${targetName}-এর ব্রেনের সব পুরনো মেমোরি ডিলিট হয়ে গেছে! 🧠🗑️`,
        `🖐️🛸 ${senderName} এমন অ্যাঙ্গেলে থাপ্পড় মারল যে ${targetName} লাটিমের মতো ৩ পাক ঘুরে মাটিতে পড়ল! 🌀😂`,
        `👋🥊 হেভিওয়েট চ্যাম্পিয়ন ${senderName}-এর এক থাপ্পড়েই ${targetName} নক-আউট! রেফারি ১০ গুনছে! 🔟😵`,
        `চটাস!! 👋🧊 ${senderName}-এর থাপ্পড় খেয়ে ${targetName}-এর সব রাগ এক সেকেন্ডে বরফ হয়ে গলে গেল! ❄️😌`,
        `👋📢 ঠাস!! ${senderName}-এর থাপ্পড়ের শব্দ এত জোরে হয়েছে যে পাশের গ্রুপের মেম্বাররাও ভয় পেয়ে গেছে! 😱💥`
      ];

      const randomText = funnyReplies[Math.floor(Math.random() * funnyReplies.length)];

      return message.reply({
        body: `╔════════════════════╗\n   👋 𝐒𝐋𝐀𝐏 𝐀𝐓𝐓𝐀𝐂𝐊 💥\n╚════════════════════╝\n\n${randomText}`,
        mentions: [
          { tag: senderName, id: senderID },
          { tag: targetName, id: targetID }
        ]
      });

    } catch (err) {
      console.error("[SLAP ERROR]", err);
      return message.reply("❌ থাপ্পড় মারতে গিয়ে হাত ফসকে গেছে!");
    }
  }
};
