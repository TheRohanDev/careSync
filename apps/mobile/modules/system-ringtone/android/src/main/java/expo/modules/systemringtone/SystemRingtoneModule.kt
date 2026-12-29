package expo.modules.systemringtone

import android.app.Activity
import android.content.Intent
import android.media.Ringtone
import android.media.RingtoneManager
import android.net.Uri
import android.os.Build
import expo.modules.kotlin.Promise
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

private const val REQUEST_CODE_RINGTONE = 9042

class SystemRingtoneModule : Module() {
  private var pendingPromise: Promise? = null
  private var activeRingtone: Ringtone? = null

  override fun definition() = ModuleDefinition {
    Name("SystemRingtone")

    AsyncFunction("pickRingtone") { currentUri: String?, promise: Promise ->
      val activity = appContext.currentActivity
      if (activity == null) {
        promise.reject("NO_ACTIVITY", "Current activity is null", null)
        return@AsyncFunction
      }
      pendingPromise = promise
      val intent = Intent(RingtoneManager.ACTION_RINGTONE_PICKER).apply {
        putExtra(RingtoneManager.EXTRA_RINGTONE_TYPE, RingtoneManager.TYPE_ALARM or RingtoneManager.TYPE_RINGTONE)
        putExtra(RingtoneManager.EXTRA_RINGTONE_TITLE, "Select alarm ringtone")
        putExtra(RingtoneManager.EXTRA_RINGTONE_SHOW_DEFAULT, true)
        putExtra(RingtoneManager.EXTRA_RINGTONE_SHOW_SILENT, false)
        if (!currentUri.isNullOrEmpty()) {
          putExtra(RingtoneManager.EXTRA_RINGTONE_EXISTING_URI, Uri.parse(currentUri))
        }
      }
      activity.startActivityForResult(intent, REQUEST_CODE_RINGTONE)
    }

    Function("playRingtone") { uriString: String? ->
      stopCurrent()
      val context = appContext.reactContext ?: return@Function
      val uri = if (!uriString.isNullOrEmpty()) {
        Uri.parse(uriString)
      } else {
        RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM)
          ?: RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE)
      }
      val ringtone = RingtoneManager.getRingtone(context, uri) ?: return@Function
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
        ringtone.isLooping = true
      }
      ringtone.play()
      activeRingtone = ringtone
    }

    Function("stopRingtone") {
      stopCurrent()
    }

    OnActivityResult { _, payload ->
      if (payload.requestCode != REQUEST_CODE_RINGTONE) return@OnActivityResult
      val promise = pendingPromise ?: return@OnActivityResult
      pendingPromise = null
      if (payload.resultCode == Activity.RESULT_OK) {
        val uri: Uri? = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
          payload.data?.getParcelableExtra(RingtoneManager.EXTRA_RINGTONE_PICKED_URI, Uri::class.java)
        } else {
          @Suppress("DEPRECATION")
          payload.data?.getParcelableExtra(RingtoneManager.EXTRA_RINGTONE_PICKED_URI)
        }
        val context = appContext.reactContext
        val title = if (uri != null && context != null) {
          RingtoneManager.getRingtone(context, uri)?.getTitle(context) ?: "System ringtone"
        } else {
          "System default"
        }
        promise.resolve(mapOf("uri" to uri?.toString(), "title" to title))
      } else {
        promise.resolve(null)
      }
    }
  }

  private fun stopCurrent() {
    try {
      activeRingtone?.stop()
    } catch (_: Exception) {
    }
    activeRingtone = null
  }
}
