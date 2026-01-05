// utils/notification.js

export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    alert("This browser does not support notifications.");
    return false;
  } else if (Notification.permission === "granted") {
    return true;
  } else if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }
  return false;
};

export const showNotification = (title, body) => {
  if (Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: "/icons/reminder.png", // optional
    });

    // Optional: play sound
    const audio = new Audio("/assets/alert.mp3");
    audio.play();

    // Optional: vibration (for mobile devices)
    if ("vibrate" in navigator) {
      navigator.vibrate(1000); // vibrate for 1 second
    }
  }
};

export const scheduleReminder = (reminder) => {
  const reminderTime = new Date(reminder.date + " " + reminder.time).getTime();
  const currentTime = Date.now();
  const delay = reminderTime - currentTime;

  if (delay > 0) {
    setTimeout(() => {
      showNotification(reminder.title, `It's time for: ${reminder.title}`);
    }, delay);
  }
};
