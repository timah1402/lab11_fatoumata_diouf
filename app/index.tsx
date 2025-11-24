import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { registerForPushNotificationsAsync, schedulePushNotification } from '../utils/notifications';

export default function HomeScreen() {
  const handleSchedule = async () => {
    // Request permissions first
    await registerForPushNotificationsAsync();
    // Then schedule
    await schedulePushNotification();
    Alert.alert('Scheduled', 'You will be reminded to drink water in 3 minutes!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Water Reminder 💧</Text>

      <Text style={styles.description}>
        Tap the button below to schedule a notification for 3 minutes from now.
      </Text>

      <Button title="Schedule Reminder" onPress={handleSchedule} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  description: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
});
