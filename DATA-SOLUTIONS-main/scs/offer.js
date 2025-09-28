const { adams } = require('../Ibrahim/adams');

adams(
  {
    nomCom: "offer",
    reaction: "📌",
    categorie: "User"
  },
  async (dest, zk, commandeOptions) => {
    const { repondre, msg } = commandeOptions;

    try {
      // Delay simulation (typing effect)
      await zk.sendPresenceUpdate('composing', dest);
      await new Promise(r => setTimeout(r, 1300));
      await zk.sendPresenceUpdate('paused', dest);
      await new Promise(r => setTimeout(r, 400));
      await zk.sendPresenceUpdate('composing', dest);
      await new Promise(r => setTimeout(r, 1000));

      const offerText = `🌐🔥 **
;

      await zk.sendMessage(dest, {
        text: offerText,
        quoted: msg // ✅ Ensures it shows as a swipe reply
      });

    } catch (err) {
      console.error("⚠️ Offer command error:", err);
      await repondre("⚠️ Kuna tatizo kutuma offer message.");
    }
  }
);
