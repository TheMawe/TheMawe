<p align="center">
  <img src="assets/header.svg" width="100%" alt="homelab · self-hosted · automation">
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=16&duration=2600&pause=3200&color=7AA9FF&center=true&vCenter=true&width=600&lines=a+homelab+that+runs+like+production;a+smart+home+that+mostly+runs+itself;monitored+%C2%B7+backed+up+%C2%B7+documented" alt="a homelab that runs like production · a smart home that mostly runs itself · monitored, backed up, documented">
</p>

### 👋 Hi there

I build and run my own little data center at home: a **Proxmox** node with ~15 containers, a **Raspberry Pi** that keeps an eye on it, and a **Home Assistant** setup for lights, sensors and wall panels.

I like things that are **self-hosted, open source and boring in the best way**: monitored, backed up, documented, with a way back for every change. A lot of the building happens together with AI agents, more on that below.

### 🏠 The homelab

```mermaid
flowchart LR
    internet((🌍 Internet)) --> npm[🔐 Nginx Proxy Manager]
    npm --> apps[☁️ Nextcloud · 📷 Immich<br/>🦊 Forgejo · 🏠 Home Assistant]
    subgraph node[🖥️ Proxmox node]
        npm
        apps
        dns1[🛡️ AdGuard Home]
        agent[🤖 Hermes agent]
    end
    subgraph pi[🍓 Raspberry Pi]
        dns2[🛡️ AdGuard Home]
        gatus[📈 Gatus]
    end
    dns1 <-. sync .-> dns2
    gatus -- checks --> apps
    gatus -- alerts --> tg[📱 Telegram]
    node -- nightly --> usb[(💾 Backup disk)] -- on demand --> off[(📦 Offsite)]
```

| | |
|---|---|
| 🖥️ **Compute** | Proxmox VE on a low-power thin client, ~15 LXC containers and a Home Assistant VM |
| 🛡️ **DNS & DHCP** | Two AdGuard Home instances on separate hardware, synced, split DHCP pools. Either one can go down and the network keeps working |
| 📈 **Monitoring** | Gatus lives on the Pi, not on the server it watches. Telegram alert when something breaks, and again when it's back. Own status page, see [homelab-status](https://github.com/TheMawe/homelab-status) |
| 💾 **Backups** | Nightly vzdump backups of the containers and the HA VM, restic for photos and files, offsite copy, mail on failure, weekly report on Sundays |
| 🔐 **Access** | TLS via Nginx Proxy Manager, admin panels LAN-only, Tailscale for the way home |
| 💡 **Smart home** | Home Assistant with Zigbee, dashboards generated from code, ESPHome wall panels, an LED pixel clock that turns red when a service is down |
| 📖 **Docs** | Illustrated handbook with network map, runbooks and changelog, deployed straight from Git |

**🔜 Next up:** KVM-over-IP for when the server won't boot, new access point and switch, and a cleaner address plan to go with them.

### 🧩 Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>📊 <a href="https://github.com/TheMawe/homelab-status">homelab-status</a></h4>
      The status page of my homelab. Live checks from Gatus, temperatures, disks and backups of both hosts, response-time charts. Plain JavaScript, no framework, no build step.
    </td>
    <td width="50%" valign="top">
      <h4>🎯 <a href="https://github.com/TheMawe/autodarts-kiosk">autodarts-kiosk</a></h4>
      An old thin client turned into a dart machine. Three cameras score every throw, a touch screen boots straight into the game, and 241 LEDs go wild on every 180.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>📟 <a href="https://github.com/TheMawe/esphome-desk-panels">esphome-desk-panels</a></h4>
      Two cheap ESP32 touchscreens (5″ and 2.8″) as Home Assistant desk panels. Rooms, lights and sensors defined once in Python, the generator writes the ESPHome + LVGL firmware for both.
    </td>
    <td width="50%" valign="top">
      <h4>⚡ <a href="https://github.com/TheMawe/ha-energy-flow-widget">ha-energy-flow-widget</a></h4>
      iPhone home screen widget for a balcony solar plant with battery: live power flow between solar, battery, grid, house and rooms, in three sizes.
    </td>
  </tr>
</table>

### 🤖 How I build

Most of my code, configs and docs are written together with AI. I run my own agent ([Hermes](https://github.com/NousResearch/hermes-agent)) in a container on the homelab, powered by Claude and Codex. I decide what gets built and how it should behave, the agent does the typing and I review the result.

To keep that safe on a system my household depends on, the agent follows a few house rules:

- 👀 Look first. Changes only after I say go
- 🛟 Backup or snapshot before anything risky
- 📝 Every change gets a changelog entry with a way back
- 🔑 No secrets in repos, docs or chat

### 🧰 What I work with

| | |
|---|---|
| 🖥️ **Infrastructure** | ![Proxmox](https://img.shields.io/badge/Proxmox-0d1626?style=flat-square&logo=proxmox&logoColor=E57000) ![Debian](https://img.shields.io/badge/Debian-0d1626?style=flat-square&logo=debian&logoColor=D70A53) ![Docker](https://img.shields.io/badge/Docker-0d1626?style=flat-square&logo=docker&logoColor=2496ED) ![Raspberry Pi](https://img.shields.io/badge/Raspberry_Pi-0d1626?style=flat-square&logo=raspberrypi&logoColor=C51A4A) |
| 🌐 **Network** | ![Nginx Proxy Manager](https://img.shields.io/badge/Nginx_Proxy_Manager-0d1626?style=flat-square&logo=nginxproxymanager&logoColor=F15833) ![AdGuard Home](https://img.shields.io/badge/AdGuard_Home-0d1626?style=flat-square&logo=adguard&logoColor=68BC71) ![Tailscale](https://img.shields.io/badge/Tailscale-0d1626?style=flat-square&logo=tailscale&logoColor=white) |
| 💡 **Smart home** | ![Home Assistant](https://img.shields.io/badge/Home_Assistant-0d1626?style=flat-square&logo=homeassistant&logoColor=18BCF2) ![Zigbee](https://img.shields.io/badge/Zigbee-0d1626?style=flat-square&logo=zigbee&logoColor=EB0443) ![ESPHome](https://img.shields.io/badge/ESPHome-0d1626?style=flat-square&logo=esphome&logoColor=white) |
| ✍️ **Code** | ![Python](https://img.shields.io/badge/Python-0d1626?style=flat-square&logo=python&logoColor=3776AB) ![Bash](https://img.shields.io/badge/Bash-0d1626?style=flat-square&logo=gnubash&logoColor=4EAA25) ![JavaScript](https://img.shields.io/badge/JavaScript-0d1626?style=flat-square&logo=javascript&logoColor=F7DF1E) ![YAML](https://img.shields.io/badge/YAML-0d1626?style=flat-square&logo=yaml&logoColor=CB171E) |
| 🤖 **AI** | ![Claude](https://img.shields.io/badge/Claude-0d1626?style=flat-square&logo=claude&logoColor=D97757) ![Codex](https://img.shields.io/badge/Codex-0d1626?style=flat-square&logo=openai&logoColor=white) |
| 💻 **Desktop** | ![CachyOS](https://img.shields.io/badge/CachyOS-0d1626?style=flat-square&logo=archlinux&logoColor=1793D1) ![Forgejo](https://img.shields.io/badge/Forgejo-0d1626?style=flat-square&logo=forgejo&logoColor=FB923C) |

<sub>🎯 Off duty: darts. Yes, the dart board is automated too. · Most of my repos live on my self-hosted Forgejo, selected ones are mirrored here.</sub>

<p align="center"><img src="assets/footer.svg" width="100%" alt=""></p>
