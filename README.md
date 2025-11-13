# Euolingo: Learning Languages

Euolingo is a fun and interactive language learning app, designed to make learning a new language enjoyable and effective. Similar to Duolingo, Euolingo offers a user-friendly experience for language enthusiasts of all levels.

## Features

- **Engaging Lessons:** Learn languages through interactive and gamified lessons.
- **Progress Tracking:** Monitor your progress with intuitive statistics and milestones.
- **Rewards and Achievements:** Earn rewards and achievements to stay motivated.
- **Multi-language Support:** Learn a variety of languages.
- **Community:** Connect with fellow learners in our community.

## Tech Stack

- React Native
- Expo
- Firebase

## Getting Started

Follow these steps to get Euolingo up and running on your local machine:

1. **Clone the Repository:**

   ```
   git clone https://github.com/ikyawthetpaing/euolingo.git
   cd euolingo
   ```

2. **Install Dependencies:**

   ```
   npm install
   ```

3. **Set Up Firebase:**

   - Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/).
   - Add your Firebase configuration in `lib/firebase.ts`:

     ```ts
     // lib/firebase.ts
     import { getApp, getApps, initializeApp } from "firebase/app";
     import { getAuth } from "firebase/auth";
     import { getFirestore } from "firebase/firestore";

     const firebaseConfig = {
       apiKey: "<your-api-key>",
       authDomain: "<your-auth-domain>",
       projectId: "<your-project-id>",
       storageBucket: "<your-storage-bucket>",
       messagingSenderId: "<your-messaging-sender-id>",
       appId: "<your-app-id>",
       measurementId: "<your-measurement-id>",
     };

     const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
     export const auth = getAuth(app);
     export const db = getFirestore(app);
     export default app;
     ```

4. **Start the App:**

   ```
   expo start
   ```

5. **Connect a Device or Emulator:**
   - Install the Expo Go app on your mobile device.
   - Use Expo CLI to run the app on an emulator.

## Contributing

We welcome contributions from the community! If you'd like to improve Euolingo, please check out our [Contribution Guidelines](CONTRIBUTING.md).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For questions or support, please contact [ikyawthetpaing@gmail.com](mailto:ikyawthetpaing@gmail.com).

Happy Learning with Euolingo! 🌍📚🗣️
