package expo.modules.alarmscheduler

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class AlarmSchedulerModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("AlarmScheduler")

    Function("scheduleAlarm") { medId: String, medName: String, medDosage: String, triggerAtMs: Double, ringtoneUri: String? ->
      val context = appContext.reactContext ?: return@Function false
      val alarmManager = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager

      val intent = Intent(context, AlarmReceiver::class.java).apply {
        putExtra("medId", medId)
        putExtra("medName", medName)
        putExtra("medDosage", medDosage)
        putExtra("ringtoneUri", ringtoneUri)
      }

      val pendingIntent = PendingIntent.getBroadcast(
        context,
        medId.hashCode(),
        intent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )

      val showIntent = context.packageManager.getLaunchIntentForPackage(context.packageName)
      val showPendingIntent = PendingIntent.getActivity(
        context,
        medId.hashCode() + 1,
        showIntent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )

      val alarmTime = triggerAtMs.toLong()
      val info = AlarmManager.AlarmClockInfo(alarmTime, showPendingIntent)
      alarmManager.setAlarmClock(info, pendingIntent)
      true
    }

    Function("cancelAlarm") { medId: String ->
      val context = appContext.reactContext ?: return@Function null
      val alarmManager = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
      val intent = Intent(context, AlarmReceiver::class.java)
      val pendingIntent = PendingIntent.getBroadcast(
        context,
        medId.hashCode(),
        intent,
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
      )
      alarmManager.cancel(pendingIntent)
      null
    }

    Function("requestIgnoreBatteryOptimizations") {
      val context = appContext.reactContext ?: return@Function null
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
        val pm = context.getSystemService(Context.POWER_SERVICE) as PowerManager
        if (!pm.isIgnoringBatteryOptimizations(context.packageName)) {
          val intent = Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS).apply {
            data = Uri.parse("package:${context.packageName}")
            flags = Intent.FLAG_ACTIVITY_NEW_TASK
          }
          context.startActivity(intent)
        }
      }
      null
    }
  }
}
