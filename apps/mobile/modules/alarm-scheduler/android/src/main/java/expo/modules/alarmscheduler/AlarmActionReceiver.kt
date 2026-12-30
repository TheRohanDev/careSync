package expo.modules.alarmscheduler

import android.app.AlarmManager
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class AlarmActionReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    val medId = intent.getStringExtra("medId") ?: return
    val notificationManager =
      context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
    notificationManager.cancel(medId.hashCode())

    if (intent.action == "ACTION_SNOOZE") {
      val alarmManager = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
      val medName = intent.getStringExtra("medName") ?: "Medicine Reminder"
      val medDosage = intent.getStringExtra("medDosage") ?: ""
      val ringtoneUri = intent.getStringExtra("ringtoneUri")

      val nextIntent = Intent(context, AlarmReceiver::class.java).apply {
        putExtra("medId", medId)
        putExtra("medName", medName)
        putExtra("medDosage", medDosage)
        putExtra("ringtoneUri", ringtoneUri)
      }
      val pendingIntent = PendingIntent.getBroadcast(
        context,
        medId.hashCode(),
        nextIntent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )
      val snoozeAt = System.currentTimeMillis() + 10 * 60 * 1000L
      val showIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)
      val showPendingIntent = PendingIntent.getActivity(
        context,
        medId.hashCode() + 1,
        showIntent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )
      alarmManager.setAlarmClock(
        AlarmManager.AlarmClockInfo(snoozeAt, showPendingIntent),
        pendingIntent
      )
    }
  }
}
