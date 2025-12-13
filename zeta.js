const Ai4Chat = require("./scrape/Ai4Chat");

const cooldownNama = new Map();
module.exports = async (zeta, m) => {
  const msg = m.messages[0];
  if (!msg.message) return;

  const body =
    msg.message.conversation || msg.message.extendedTextMessage?.text || "";
  const sender = msg.key.remoteJid;
  const pushname = msg.pushName || "Zeta";

  const chalk = require("chalk");
  const listcolor = [
    "red",
    "green",
    "yellow",
    "blue",
    "magenta",
    "cyan",
    "white",
  ];
  const randomcolor = listcolor[Math.floor(Math.random() * listcolor.length)];
  console.log(
    chalk.yellow.bold("Credit : Zeta"),
    chalk.green.bold("[ WhatsApp ] "),
    chalk[randomcolor](pushname),
    chalk[randomcolor](" : "),
    chalk.white(body)
  );

  if (!body.startsWith("!")) {
    const text = body.toLowerCase();
    const polaNama = /\b(feb|feby|peb|peby|febi|febyta|febby)\b/;

    if (polaNama.test(text)) {
      const cooldownMS = 60 * 60 * 1000;
      const lastTime = cooldownNama.get(sender);

      if (!lastTime || Date.now() - lastTime > cooldownMS) {
        await zeta.sendMessage(sender, {
          text: "mohon ditunggu yaa, akan segera dibalas oleh feby :) (*_ini adalah balasan otomatis bot feby_*)",
        });

        cooldownNama.set(sender, Date.now());

        return;
      }
    }

    return;
  }

  let args = body.slice(1).trim().split(" ");
  let command = args.shift().toLowerCase();

  try {
    switch (command) {
      case "halo":
        await zeta.sendMessage(sender, { text: `hai ${pushname} 👋` });
        break;

      case "hai":
        await zeta.sendMessage(sender, { text: `halo ${pushname} 👋` });
        break;

      case "ping":
        await zeta.sendMessage(sender, { text: "pong!" });
        break;

      case "menu":
        await zeta.sendMessage(sender, {
          text: `📌 *Menu Bot*\n\n!halo\n!hai\n!ping\n!ai <pertanyaan>`,
        });
        break;

      case "ai":
        if (args.length === 0) {
          await zeta.sendMessage(sender, {
            text: "Tanyakin apa ke AI? Contoh: !ai siapa presiden indonesia",
          });
          return;
        }

        const prompt = args.join(" ");
        const response = await Ai4Chat(prompt);

        let resultText = "";
        if (typeof response === "string") resultText = response;
        else if (typeof response === "object" && response.result)
          resultText = response.result;
        else resultText = "Maaf, AI tidak bisa memahami pertanyaanmu 😅";

        await zeta.sendMessage(sender, { text: resultText });
        break;

      default:
        await zeta.sendMessage(sender, {
          text: `Perintah *${command}* tidak ditemukan 😅\nCoba: !menu`,
        });
    }
  } catch (error) {
    console.error("Kesalahan AI:", error);
    await zeta.sendMessage(sender, {
      text: `Maaf, terjadi kesalahan: ${error.message}`,
    });
  }
};
