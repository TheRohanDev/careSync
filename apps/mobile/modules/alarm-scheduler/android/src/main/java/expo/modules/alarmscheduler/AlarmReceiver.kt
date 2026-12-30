package expo.modules.alarmscheduler

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.media.AudioAttributes
import android.media.RingtoneManager
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import androidx.core.app.NotificationCompat

private const val CHANNEL_ID = "caresync_alarm_channel"

class AlarmReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent) {
    val medId = intent.getStringExtra("medId") ?: return
    val medName = intent.getStringExtra("medName") ?: "Medicine Reminder"
    val medDosage = intent.getStringExtra("medDosage") ?: ""
    val ringtoneUriString = intent.getStringExtra("ringtoneUri")

    val pm = context.getSystemService(Context.POWER_SERVICE) as PowerManager
    val wakeLock = pm.newWakeLock(
      PowerManager.PARTIAL_WAKE_LOCK or PowerManager.ACQUIRE_CAUSES_WAKEUP,
      "caresync:alarm_wakelock"
    )
    wakeLock.acquire(10_000L)

    val soundUri = if (!ringtoneUriString.isNullOrEmpty()) {
      Uri.parse(ringtoneUriString)
    } else {
      RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM)
        ?: RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE)
    }

    val notificationManager =
      context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
      val audioAttrs = AudioAttributes.Builder()
        .setUsage(AudioAttributes.USAGE_ALARM)
        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
        .build()
      val channel = NotificationChannel(
        CHANNEL_ID,
        "Medication Alarms",
        NotificationManager.IMPORTANCE_HIGH
      ).apply {
        description = "High-priority full-screen medication alarms"
        enableVibration(true)
        vibrationPattern = longArrayOf(0, 500, 250, 500, 250, 500)
        setSound(soundUri, audioAttrs)
        lockscreenVisibility = NotificationCompat.VISIBILITY_PUBLIC
      }
      notificationManager.createNotificationChannel(channel)
    }

    val launchIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)?.apply {
      flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
      putExtra("medId", medId)
    }

    val fullScreenPendingIntent = PendingIntent.getActivity(
      context,
      medId.hashCode(),
      launchIntent,
      PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )

    val takenIntent = Intent(context, AlarmActionReceiver::class.java).apply {
      action = "ACTION_TAKEN"
      putExtra("medId", medId)
    }
    val takenPendingIntent = PendingIntent.getBroadcast(
      context,
      medId.hashCode() + 100,
      takenIntent,
      PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )

    val snoozeIntent = Intent(context, AlarmActionReceiver::class.java).apply {
      action = "ACTION_SNOOZE"
      putExtra("medId", medId)
      putExtra("medName", medName)
      putExtra("medDosage", medDosage)
      putExtra("ringtoneUri", ringtoneUriString)
    }
    val snoozePendingIntent = PendingIntent.getBroadcast(
      context,
      medId.hashCode() + 200,
      snoozeIntent,
      PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
    )

    val notification = NotificationCompat.Builder(context, CHANNEL_ID)
      .setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
      .setContentTitle(medName)
      .setContentText(if (medDosage.isNotEmpty()) "$medDosage · Time to take your medicine" else "Time to take your medicine")
      .setPriority(NotificationCompat.PRIORITY_MAX)
      .setCategory(NotificationCompat.CATEGORY_ALARM)
      .setSound(soundUri)
      .setVibrate(longArrayOf(0, 500, 250, 500, 250, 500))
      .setAutoCancel(true)
      .setOngoing(true)
      .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
      .setFullScreenIntent(fullScreenPendingIntent, true)
      .setContentIntent(fullScreenPendingIntent)
      .addAction(0, "Taken", takenPendingIntent)
      .addAction(0, "Snooze 10m", snoozePendingIntent)
      .build()

    notificationManager.notify(medId.hashCode(), notification)
  }
}
