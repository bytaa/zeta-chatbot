const {
  default: makeWaSocket,
  fetchLatestBaileysVersion,
  useMultiFileAuthState,
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const chalk = require("chalk");
const readline = require("readline");
const qrcode = require("qrcode-terminal");
const { resolve } = require("path");
const { version } = require("os");

const usePairingCode = false;

async function question(promt) {
  process.stdout.write(promt);
  const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) =>
    r1.question("", (ans) => {
      resolve(ans);
    })
  );
}

async function connectToWhatsApp() {
  console.log(chalk.blue("🎁 Memulai Koneksi WhatsApp"));

  const { state, saveCreds } = await useMultiFileAuthState("./ZetaSesi");
  const { version } = await fetchLatestBaileysVersion();

  const zeta = makeWaSocket({
    logger: pino({ level: "silent" }),
    auth: state,
    browser: ["Ubuntu", "Safari", "Chrome", "120.0.0.0"],
    version,
  });

  if (usePairingCode) {
    console.log(chalk.green("🍀 Masukkan Nomor Dengan Awal 62"));
    const phoneNumber = await question("> ");
    const code = await zeta.requestPairingCode(phoneNumber.trim());
    console.log(chalk.cyan(`🎁 Pairing Code : ${code}`));
  }

  zeta.ev.on("creds.update", saveCreds);

  zeta.ev.on("connection.update", (update) => {
    const { connection, lastDisconnect, qr } = update;

    if (qr) {
      console.log(chalk.green("🔐 Scan QR Code Berikut Untuk Login:"));
      qrcode.generate(qr, { small: true });
    }

    if (connection === "close") {
      console.log(chalk.red("❌ Koneksi Terputus, bot berhenti"));
    } else if (connection === "open") {
      console.log(chalk.green("✅ Bot Berhasil Terhubung Ke WhatsApp"));
    }
  });

  zeta.ev.on("messages.upsert", async (m) => {
    const msg = m.messages[0];

    if (!msg.message) return;

    const body =
      msg.message.conversation || msg.message.extendedTextMessage?.text || "";
    const sender = msg.key.remoteJid;
    const pushname = msg.pushName || "Zeta";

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

    require("./zeta")(zeta, m);
  });
}

connectToWhatsApp();
