require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');

const app = express();
app.use(express.json());

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once('ready', () => {
  console.log(`Bot connecté en tant que ${client.user.tag}`);
});

/* -------------------------------------------
   🔵 EVENT : Quand un membre rejoint le serveur
-------------------------------------------- */
client.on("guildMemberAdd", async (member) => {
    // ⚠️ Ici tu mets la logique pour générer NOM + PRENOM
    // Exemple temporaire :
    const nouveauPseudo = "NOM PRENOM RP";

    try {
        await member.setNickname(nouveauPseudo);
        console.log(`Pseudo changé pour ${member.user.tag}`);
    } catch (err) {
        console.error("Impossible de changer le pseudo :", err);
    }
});

/* -------------------------------------------
   🔵 API EXPRESS POUR TON INTRANET
-------------------------------------------- */
app.get('/roles/:userId', async (req, res) => {
  const userId = req.params.userId;
  const guild = client.guilds.cache.get(process.env.GUILD_ID);

  if (!guild) return res.status(500).json({ error: "Guild introuvable" });

  try {
    const member = await guild.members.fetch(userId);
    res.json({
      id: member.id,
      username: member.user.username,
      roles: member.roles.cache.map(r => r.id)
    });
  } catch (err) {
    res.status(404).json({ error: "Utilisateur introuvable" });
  }
});

app.listen(3000, () => {
  console.log("API en ligne sur le port 3000");
});

client.login(process.env.DISCORD_TOKEN);
