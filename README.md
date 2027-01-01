<div align="center">

# 🩺 syscheck

**Системная проверка Android прямо из Termux**

![Termux](https://img.shields.io/badge/Termux-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)
![Shell](https://img.shields.io/badge/Shell-bash-4EAA25?style=for-the-badge&logo=gnubash&logoColor=white)
![Checks](https://img.shields.io/badge/проверок-41-22c55e?style=for-the-badge)
![Version](https://img.shields.io/badge/версия-v6-6366f1?style=for-the-badge)

[**Termux на F-Droid**](https://f-droid.org/packages/com.termux/)

</div>

---

## ✨ О проекте

`syscheck` — пакет для Termux, который проверяет телефон по 41 пункту: от процессора и памяти до сети, датчиков и безопасности.

---

## 📦 Установка

> ⚠️ Ставьте **Termux с F-Droid**, а не из Google Play. Версия из Play Store давно не обновляется.
> Ссылка: https://f-droid.org/packages/com.termux/

```bash
pkg install syscheck -y
```

## ▶️ Запуск

```bash
syscheck
```

## 🔄 Обновление

```bash
pkg update && pkg upgrade syscheck -y
```

`pkg update` обновляет список пакетов, `pkg upgrade syscheck` обновляет только этот пакет.

## 🗑️ Удаление

```bash
pkg uninstall syscheck -y
```

---

## 🧭 Что внутри

| Группа | Что проверяется |
|:--|:--|
| **Железо** | Процессор, память, GPU, накопитель, нагрузка CPU, swap и ZRAM, файловые системы |
| **Система** | Android и сборка, root, ядро, uptime, процессы, SELinux, журнал ошибок logcat |
| **Сеть** | IP и ping, DNS и интерфейсы, трафик, порты, маршруты и TCP, HTTP-заголовки |
| **Датчики и экран** | FPS, экран, батарея, температура, датчики, камеры, USB, NFC, аудио, SIM |

В меню 41 пункт. Также доступны:

| Клавиша | Действие |
|:--:|:--|
| `1`–`41` | Запустить один пункт |
| `A` | Запустить все проверки сразу |
| `S` | Сохранить отчёт в файл |

---

## 🗂️ Полезные команды

Из меню `41` открываются 24 раздела: базовые пакеты, медиа и кодеки, FFmpeg, PDF и OCR, Python, разработка, сеть, архивы, termux-api, ADB, APK и реверс, Git, X11, шифрование и другие.

---

## 📝 Полезные команды Termux

```bash
pkg search syscheck        # поиск пакета
pkg list-installed         # список установленных пакетов
pkg show syscheck          # сведения о пакете
termux-setup-storage       # доступ к папкам телефона
```

---

## 🌐 Публикация

Страница сайта лежит в файле `index.html`. GitHub Pages откроет её по адресу:

```
https://<имя-пользователя>.github.io/syscheck-site/
```

---

<div align="center">

Сделано для Termux · Пакеты устанавливаются через `pkg`

</div>
