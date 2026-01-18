export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { ip, userAgent, screen, referrer } = req.body;
    
    // Your Discord webhook URL
    const webhookURL = 'https://discord.com/api/webhooks/1462530440618315828/KSnp5eXhI5BvLO2G-FEEVwn0wAwI40N29KI0M9u6gG32FE_Hv6XbSEhZTf0rjQLFoOHJ';
    
    // Format Discord message
    const payload = {
      content: `📡 **New Visitor Detected**`,
      username: 'Poetry Tracker',
      avatar_url: 'https://cdn-icons-png.flaticon.com/512/6062/6062646.png',
      embeds: [{
        title: 'Visitor Information',
        color: 0x666666,
        fields: [
          {
            name: '🌐 IP Address',
            value: `\`\`\`${ip}\`\`\``,
            inline: false
          },
          {
            name: '🕒 Time',
            value: new Date().toLocaleString('en-US', { 
              timeZone: 'UTC',
              dateStyle: 'full',
              timeStyle: 'long' 
            }),
            inline: true
          },
          {
            name: '💻 User Agent',
            value: `\`\`\`${userAgent.substring(0, 100)}...\`\`\``,
            inline: false
          },
          {
            name: '📱 Screen',
            value: screen,
            inline: true
          },
          {
            name: '🔗 Referrer',
            value: referrer,
            inline: true
          },
          {
            name: '🌍 Host',
            value: req.headers.host || 'Unknown',
            inline: true
          }
        ],
        timestamp: new Date().toISOString(),
        footer: {
          text: 'Poetry Website Tracker'
        }
      }]
    };

    // Send to Discord
    const discordResponse = await fetch(webhookURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload)
    });

    if (!discordResponse.ok) {
      throw new Error(`Discord webhook failed: ${discordResponse.status}`);
    }

    res.status(200).json({ success: true, message: 'IP logged successfully' });
    
  } catch (error) {
    console.error('Error in track API:', error);
    res.status(500).json({ 
      error: 'Failed to log IP', 
      details: error.message 
    });
  }
}