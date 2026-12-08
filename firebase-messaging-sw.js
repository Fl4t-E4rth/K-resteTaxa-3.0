importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCYeMU17BdDCddpw-wbSQTNDkArnLVThdw",
  authDomain: "kaerestetaxa.firebaseapp.com",
  projectId: "kaerestetaxa",
  storageBucket: "kaerestetaxa.firebasestorage.app",
  messagingSenderId: "462962893848",
  appId: "1:462962893848:web:00d51e731fb85dd141cf6d"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "KæresteTaxa";
  const body = payload.notification?.body || "Din kæreste har tilkaldt dig!";
  self.registration.showNotification(title, {
    body,
    icon: "https://fl4t-e4rth.github.io/K-resteTaxa-3.0/"
  });
});
